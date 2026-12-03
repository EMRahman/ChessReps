import { gradeRun, type Grade } from './srs';
import type { Line, Ply, Side } from './types';

/**
 * learn – arrows show your moves; nothing is graded.
 * drill – find every move yourself; slips are counted and the line is rescheduled.
 */
export type TrainMode = 'learn' | 'drill';

export type Feedback = 'none' | 'correct' | 'wrong' | 'hint' | 'timeout';

export interface DrillState {
  mode: TrainMode;
  side: Side;
  plies: Ply[];
  /** Index of the next ply to be played. */
  ply: number;
  status: 'opponent' | 'yours' | 'done';
  feedback: Feedback;
  /** The last wrong attempt, so the board can flash it. */
  wrong?: { from: string; to: string };
  /** 0 nothing, 1 highlight the piece to move, 2 show the full arrow. */
  hint: 0 | 1 | 2;
  /** Whether the current move already cost a slip (each move costs at most one). */
  slipped: boolean;
  slips: number;
  wrongMoves: number;
  hintsUsed: number;
  timeouts: number;
  turnStartedAt: number;
  /** Milliseconds you took for each of your moves. */
  moveTimes: number[];
}

export type DrillAction =
  | { type: 'opponentMove'; now: number }
  | { type: 'userMove'; uci: string; now: number }
  | { type: 'hint' }
  | { type: 'timeout' }
  | { type: 'restart'; now: number };

function statusFor(plies: Ply[], ply: number, side: Side): DrillState['status'] {
  if (ply >= plies.length) return 'done';
  return plies[ply].color === side ? 'yours' : 'opponent';
}

export function startDrill(line: Pick<Line, 'plies' | 'side'>, mode: TrainMode, now: number): DrillState {
  return {
    mode,
    side: line.side,
    plies: line.plies,
    ply: 0,
    status: statusFor(line.plies, 0, line.side),
    feedback: 'none',
    hint: mode === 'learn' ? 2 : 0,
    slipped: false,
    slips: 0,
    wrongMoves: 0,
    hintsUsed: 0,
    timeouts: 0,
    turnStartedAt: now,
    moveTimes: [],
  };
}

function slip(s: DrillState): Pick<DrillState, 'slips' | 'slipped'> {
  if (s.mode !== 'drill' || s.slipped) return { slips: s.slips, slipped: s.slipped };
  return { slips: s.slips + 1, slipped: true };
}

function advance(s: DrillState, now: number): DrillState {
  const ply = s.ply + 1;
  const status = statusFor(s.plies, ply, s.side);
  return {
    ...s,
    ply,
    status,
    wrong: undefined,
    hint: status === 'yours' && s.mode === 'learn' ? 2 : 0,
    slipped: false,
    turnStartedAt: now,
  };
}

export function drillReducer(s: DrillState, a: DrillAction): DrillState {
  switch (a.type) {
    case 'restart':
      return startDrill({ plies: s.plies, side: s.side }, s.mode, a.now);

    case 'opponentMove':
      if (s.status !== 'opponent') return s;
      return advance(s, a.now);

    case 'userMove': {
      if (s.status !== 'yours') return s;
      const expected = s.plies[s.ply];
      if (sameMove(a.uci, expected.uci)) {
        const next = advance(s, a.now);
        return {
          ...next,
          feedback: 'correct',
          moveTimes: [...s.moveTimes, a.now - s.turnStartedAt],
        };
      }
      return {
        ...s,
        ...slip(s),
        feedback: 'wrong',
        wrong: { from: a.uci.slice(0, 2), to: a.uci.slice(2, 4) },
        wrongMoves: s.wrongMoves + 1,
        hint: 2,
      };
    }

    case 'hint': {
      if (s.status !== 'yours' || s.hint === 2) return s;
      return {
        ...s,
        ...slip(s),
        hint: (s.hint + 1) as 1 | 2,
        hintsUsed: s.mode === 'drill' ? s.hintsUsed + 1 : s.hintsUsed,
        feedback: 'hint',
      };
    }

    case 'timeout': {
      if (s.status !== 'yours' || s.mode !== 'drill' || s.slipped) return s;
      return { ...s, ...slip(s), timeouts: s.timeouts + 1, hint: 2, feedback: 'timeout' };
    }
  }
}

function sameMove(played: string, expected: string): boolean {
  // A promotion typed without a piece letter is compared on squares only.
  if (played.length === 4 && expected.length === 5) return played === expected.slice(0, 4);
  return played === expected;
}

export function expectedPly(s: DrillState): Ply | undefined {
  return s.status === 'yours' ? s.plies[s.ply] : undefined;
}

export interface DrillResult {
  slips: number;
  moves: number;
  avgSeconds: number;
  grade: Grade;
}

export function drillResult(s: DrillState): DrillResult {
  const moves = s.moveTimes.length;
  const avgSeconds = moves ? s.moveTimes.reduce((a, b) => a + b, 0) / moves / 1000 : 0;
  return { slips: s.slips, moves, avgSeconds, grade: gradeRun(s.slips, avgSeconds) };
}
