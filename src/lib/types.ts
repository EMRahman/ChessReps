import type { Square } from 'chess.js';

export type Side = 'w' | 'b';

/** attack: you are the one setting the problems. defence: you meet someone else's attack. */
export type Role = 'attack' | 'defence';

/**
 * main  – the line you want to reach; drilled.
 * trap  – the opponent goes wrong and you cash in; drilled.
 * watch – a cautionary line (your side blunders or it is just for study); never drilled.
 */
export type LineKind = 'main' | 'trap' | 'watch';

export type Soundness = 'sound' | 'playable' | 'dubious';

export interface LineSource {
  /** Unique within its course. */
  id: string;
  name: string;
  kind: LineKind;
  /** One sentence shown in the line list. */
  summary: string;
  /**
   * Annotated movetext from the initial position, e.g.
   * `1.e4 e5 2.Nf3 {comment} Nc6 3.Bc4! Nf6`.
   * SAN must be exactly what chess.js produces (checks and mates included).
   */
  moves: string;
}

export interface CourseSource {
  id: string;
  name: string;
  /** The side you play in every line of this course. */
  side: Side;
  role: Role;
  eco: string;
  tagline: string;
  /** How useful this is in 1-minute games, 1–5. */
  bulletValue: 1 | 2 | 3 | 4 | 5;
  soundness: Soundness;
  /** Plain-language verdict on objective soundness. */
  verdict: string;
  /** Why it works (attacks) or why it is a good defence (defences). */
  why: string[];
  /** Plans and patterns to remember. */
  ideas: string[];
  /** Pitfalls for the side you play. */
  watchOut: string[];
  /** Related courses: the other side of the same fight. */
  related: string[];
  lines: LineSource[];
}

export interface Ply {
  index: number;
  san: string;
  /** Long algebraic, e.g. e2e4 or e7e8q. */
  uci: string;
  from: Square;
  to: Square;
  promotion?: string;
  color: Side;
  moveNumber: number;
  glyph?: string;
  comment?: string;
  fenBefore: string;
  fenAfter: string;
}

export interface Line {
  /** Globally unique: `${courseId}/${lineId}`. */
  key: string;
  id: string;
  courseId: string;
  name: string;
  kind: LineKind;
  summary: string;
  side: Side;
  /** Comment written before the first move, if any. */
  intro?: string;
  plies: Ply[];
}

export interface Course extends Omit<CourseSource, 'lines'> {
  lines: Line[];
}

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
