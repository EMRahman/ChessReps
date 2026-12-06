import { Chess, type Move, type PieceSymbol, type Square } from 'chess.js';
import type { OpeningVariation } from './openingEngine';
import { formatMoves } from './movetext';
import type { Ply, Side } from './types';

export const DEFAULT_OPENING_MOVES = 3;
export const MAX_OPENING_MOVES = 10;
export const OPENING_MOVE_LIMITS = Array.from({ length: MAX_OPENING_MOVES }, (_, index) => index + 1);

const PIECE: Record<PieceSymbol, string> = {
  p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king',
};

const PAWN_IDEAS: Record<Side, Partial<Record<Square, string>>> = {
  w: {
    b3: 'Makes room for Bb2, where the bishop can influence the centre along the long diagonal.',
    c4: 'Pressures d5 from the flank and gives White a flexible centre.',
    d3: 'Controls e4, opens the dark-squared bishop’s diagonal and keeps the centre compact.',
    d4: 'Claims central space and controls c5 and e5.',
    e3: 'Controls d4 and opens a diagonal for the light-squared bishop.',
    e4: 'Claims central space and controls d5 and f5.',
    g3: 'Makes room for Bg2, where the bishop can influence the centre along the long diagonal.',
  },
  b: {
    b6: 'Makes room for Bb7, where the bishop can influence the centre along the long diagonal.',
    c5: 'Pressures d4 from the flank and fights for space on the queenside.',
    c6: 'Supports a pawn on d5 and gives Black a foothold in the centre.',
    d5: 'Claims central space and controls c4 and e4.',
    d6: 'Controls e5, opens the light-squared bishop’s diagonal and keeps the centre compact.',
    e5: 'Claims central space and controls d4 and f4.',
    e6: 'Controls d5 and opens a diagonal for the dark-squared bishop.',
    g6: 'Makes room for Bg7, where the bishop can influence the centre along the long diagonal.',
  },
};

const KNIGHT_IDEAS: Partial<Record<Square, string>> = {
  c3: 'Develops the queenside knight and controls d5 and e4.',
  c6: 'Develops the queenside knight and controls d4 and e5.',
  f3: 'Develops the kingside knight, controls d4 and e5, and clears a square for castling.',
  f6: 'Develops the kingside knight, controls d5 and e4, and clears a square for castling.',
};

function openingIdea(move: Move, reply?: Move): string {
  if (move.san.endsWith('#')) return 'Delivers checkmate immediately.';
  if (move.isKingsideCastle() || move.isQueensideCastle()) return 'Tucks the king away and brings the rook toward the centre.';
  if (move.isEnPassant()) return `Captures en passant and places your pawn on ${move.to}.`;
  if (move.captured) {
    if (reply?.to === move.to && reply.captured) {
      return `Takes the ${PIECE[move.captured]} on ${move.to}. The sample reply shows how your opponent can recapture.`;
    }
    return `Takes the ${PIECE[move.captured]} on ${move.to}${move.san.endsWith('+') ? ' with check' : ''}.`;
  }
  if (move.san.endsWith('+')) return `Checks from ${move.to} and forces the opponent to respond to the threat.`;
  if (move.piece === 'p') return PAWN_IDEAS[move.color][move.to] ?? `Advances the ${move.from[0]}-pawn and gains space on that file.`;
  if (move.piece === 'n' && (move.from === 'b1' || move.from === 'g1' || move.from === 'b8' || move.from === 'g8')) {
    return KNIGHT_IDEAS[move.to] ?? `Develops the knight and gives it new squares to work with from ${move.to}.`;
  }
  if (move.piece === 'b' && move.to === (move.color === 'w' ? 'c4' : 'c5')) {
    return `Develops the bishop onto the diagonal aimed at ${move.color === 'w' ? 'f7' : 'f2'}.`;
  }
  if (move.piece === 'b' && ['b2', 'b7', 'g2', 'g7'].includes(move.to)) {
    return 'Develops the bishop on a long diagonal where it can influence the centre.';
  }
  if (move.piece === 'b') return `Brings the bishop to ${move.to}, putting it on new diagonals.`;
  return `Repositions the ${PIECE[move.piece]} to ${move.to}. The sample line shows how play can continue.`;
}

export interface OpeningOption {
  move: Move;
  win: number;
  draw: number;
  idea: string;
  line: string;
}

export function openingOptions(fen: string, variations: OpeningVariation[]): OpeningOption[] {
  return variations.map(({ win, draw, moves }) => {
    const chess = new Chess(fen);
    let moveNumber = chess.moveNumber();
    const sequence = moves.slice(0, 4).map((uci, index) => {
      const move = chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
      const ply: Ply = {
        index,
        san: move.san,
        uci,
        from: move.from,
        to: move.to,
        color: move.color,
        moveNumber,
        fenBefore: move.before,
        fenAfter: move.after,
      };
      moveNumber = chess.moveNumber();
      return { move, ply };
    });
    const [{ move }, reply] = sequence;
    return { move, win, draw, idea: openingIdea(move, reply?.move), line: formatMoves(sequence.map(({ ply }) => ply)) };
  });
}
