import { Chess } from 'chess.js';
import type { Ply, Side } from './types';
import { START_FEN } from './types';

export interface ParsedMovetext {
  intro?: string;
  plies: Ply[];
}

const GLYPH_RE = /(\?\?|!!|\?!|!\?|!|\?)$/;
const MOVE_NUMBER_RE = /^(\d+)(\.\.\.|\.)$/;
const RESULT_RE = /^(1-0|0-1|1\/2-1\/2|\*)$/;

type Token =
  | { type: 'comment'; text: string }
  | { type: 'number'; n: number; black: boolean }
  | { type: 'san'; text: string };

function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < text.length) {
    const ch = text[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (ch === '{') {
      const end = text.indexOf('}', i);
      if (end < 0) throw new Error(`Unclosed comment at offset ${i}`);
      tokens.push({ type: 'comment', text: text.slice(i + 1, end).replace(/\s+/g, ' ').trim() });
      i = end + 1;
      continue;
    }
    if (ch === '}') throw new Error(`Stray "}" at offset ${i}`);
    let j = i;
    while (j < text.length && !/\s/.test(text[j]) && text[j] !== '{') j++;
    let word = text.slice(i, j);
    i = j;
    // Allow a move number glued to its move: "1.e4", "3...d5".
    const glued = /^(\d+)(\.\.\.|\.)(.+)$/.exec(word);
    if (glued) {
      tokens.push({ type: 'number', n: Number(glued[1]), black: glued[2] === '...' });
      word = glued[3];
    }
    const num = MOVE_NUMBER_RE.exec(word);
    if (num) {
      tokens.push({ type: 'number', n: Number(num[1]), black: num[2] === '...' });
      continue;
    }
    if (RESULT_RE.test(word)) continue;
    tokens.push({ type: 'san', text: word });
  }
  return tokens;
}

/**
 * Parse annotated movetext from the initial position into plies.
 * Every SAN token must be legal and written exactly as chess.js writes it
 * (so "+" and "#" are checked, and over-disambiguation like "Ncb4" is rejected).
 * Move numbers, when present, must match the actual move.
 */
export function parseMovetext(text: string, startFen: string = START_FEN): ParsedMovetext {
  const chess = new Chess(startFen);
  const plies: Ply[] = [];
  let intro: string | undefined;
  let expectedNumber: { n: number; black: boolean } | null = null;

  for (const token of tokenize(text)) {
    if (token.type === 'comment') {
      if (plies.length === 0) {
        intro = intro ? `${intro} ${token.text}` : token.text;
      } else {
        const last = plies[plies.length - 1];
        last.comment = last.comment ? `${last.comment} ${token.text}` : token.text;
      }
      continue;
    }
    if (token.type === 'number') {
      expectedNumber = { n: token.n, black: token.black };
      continue;
    }

    const glyphMatch = GLYPH_RE.exec(token.text);
    const glyph = glyphMatch?.[1];
    const san = glyph ? token.text.slice(0, -glyph.length) : token.text;
    const color = chess.turn() as Side;
    const moveNumber = chess.moveNumber();

    if (expectedNumber) {
      const wantBlack = color === 'b';
      if (expectedNumber.n !== moveNumber || expectedNumber.black !== wantBlack) {
        throw new Error(
          `Move number mismatch before "${token.text}": wrote ${expectedNumber.n}${expectedNumber.black ? '...' : '.'} but it is ${moveNumber}${wantBlack ? '...' : '.'}`,
        );
      }
      expectedNumber = null;
    }

    const fenBefore = chess.fen();
    let move;
    try {
      move = chess.move(san, { strict: true });
    } catch {
      throw new Error(`Illegal move "${token.text}" at ${moveNumber}${color === 'w' ? '.' : '...'} (position ${fenBefore})`);
    }
    if (move.san !== san) {
      throw new Error(`"${san}" should be written "${move.san}" at ${moveNumber}${color === 'w' ? '.' : '...'}`);
    }
    plies.push({
      index: plies.length,
      san: move.san,
      uci: move.lan,
      from: move.from,
      to: move.to,
      promotion: move.promotion,
      color,
      moveNumber,
      glyph,
      fenBefore,
      fenAfter: move.after,
    });
  }

  if (expectedNumber) throw new Error('Movetext ends with a dangling move number');
  return { intro, plies };
}

/** "5." for white, "5..." for black. */
export function movePrefix(ply: Pick<Ply, 'moveNumber' | 'color'>): string {
  return ply.color === 'w' ? `${ply.moveNumber}.` : `${ply.moveNumber}...`;
}

/** Human-readable move list, e.g. "1.e4 e5 2.Nf3". */
export function formatMoves(plies: Ply[], withGlyphs = true): string {
  return plies
    .map((p, i) => {
      const san = withGlyphs && p.glyph ? `${p.san}${p.glyph}` : p.san;
      if (p.color === 'w') return `${p.moveNumber}.${san}`;
      return i === 0 ? `${p.moveNumber}...${san}` : san;
    })
    .join(' ');
}

/** Position key that ignores move counters, for comparing positions across lines. */
export function positionKey(fen: string): string {
  return fen.split(' ').slice(0, 4).join(' ');
}
