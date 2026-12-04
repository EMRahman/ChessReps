import { Chess, type Square } from 'chess.js';
import type { Side } from './types';

/**
 * Legal destinations for each of `color`'s pieces. Castling can also be
 * entered by dropping the king on its own rook, as on most sites.
 */
export function legalDests(fen: string, color: Side): Map<Square, Square[]> {
  const chess = new Chess(fen);
  const dests = new Map<Square, Square[]>();
  if (chess.turn() !== color) return dests;
  for (const m of chess.moves({ verbose: true })) {
    const list = dests.get(m.from) ?? [];
    const add = (sq: Square) => {
      if (!list.includes(sq)) list.push(sq);
    };
    add(m.to);
    if (m.isKingsideCastle()) add(`h${m.from[1]}` as Square);
    if (m.isQueensideCastle()) add(`a${m.from[1]}` as Square);
    dests.set(m.from, list);
  }
  return dests;
}

export interface PlayedMove {
  uci: string;
  san: string;
  fenAfter: string;
  captured: boolean;
}

/** Resolve a from→to gesture into a legal move (handles castling onto the rook and promotion). */
export function resolveMove(fen: string, from: Square, to: Square, promotion = 'q'): PlayedMove | null {
  const chess = new Chess(fen);
  const piece = chess.get(from);
  if (!piece) return null;
  let target: Square = to;
  const onTarget = chess.get(to);
  if (piece.type === 'k' && onTarget?.type === 'r' && onTarget.color === piece.color) {
    target = `${to[0] === 'h' ? 'g' : 'c'}${to[1]}` as Square;
  }
  const promoting = piece.type === 'p' && (target[1] === '8' || target[1] === '1');
  try {
    const mv = chess.move({ from, to: target, promotion: promoting ? promotion : undefined });
    return { uci: mv.lan, san: mv.san, fenAfter: mv.after, captured: Boolean(mv.captured) };
  } catch {
    return null;
  }
}

/** The square of the king that is in check, if any. */
export function checkedKing(fen: string): Square | undefined {
  const chess = new Chess(fen);
  if (!chess.inCheck()) return undefined;
  const turn = chess.turn();
  for (const row of chess.board()) {
    for (const p of row) {
      if (p && p.type === 'k' && p.color === turn) return p.square;
    }
  }
  return undefined;
}
