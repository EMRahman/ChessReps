import { describe, expect, it } from 'vitest';
import { drillReducer, drillResult, startDrill, type DrillState } from './drill';
import { parseMovetext } from './movetext';
import type { Side } from './types';

function line(moves: string, side: Side) {
  return { plies: parseMovetext(moves).plies, side };
}

const ITALIAN = '1.e4 e5 2.Nf3 Nc6 3.Bc4';

function play(s: DrillState, ...actions: Parameters<typeof drillReducer>[1][]) {
  return actions.reduce(drillReducer, s);
}

describe('drill as White', () => {
  it('starts on your move and walks through the line', () => {
    let s = startDrill(line(ITALIAN, 'w'), 'drill', 0);
    expect(s.status).toBe('yours');
    s = play(s, { type: 'userMove', uci: 'e2e4', now: 800 });
    expect(s).toMatchObject({ status: 'opponent', ply: 1, feedback: 'correct', moveTimes: [800] });
    s = play(s, { type: 'opponentMove', now: 1000 });
    expect(s).toMatchObject({ status: 'yours', ply: 2, turnStartedAt: 1000 });
    s = play(
      s,
      { type: 'userMove', uci: 'g1f3', now: 1500 },
      { type: 'opponentMove', now: 1600 },
      { type: 'userMove', uci: 'f1c4', now: 2600 },
    );
    expect(s.status).toBe('done');
    expect(drillResult(s)).toMatchObject({ slips: 0, moves: 3, grade: 'easy' });
  });

  it('counts at most one slip per move and shows the arrow after a mistake', () => {
    let s = startDrill(line(ITALIAN, 'w'), 'drill', 0);
    s = play(s, { type: 'userMove', uci: 'd2d4', now: 100 }, { type: 'userMove', uci: 'c2c4', now: 200 });
    expect(s).toMatchObject({ status: 'yours', ply: 0, slips: 1, wrongMoves: 2, hint: 2, feedback: 'wrong' });
    expect(s.wrong).toEqual({ from: 'c2', to: 'c4' });
    s = play(s, { type: 'userMove', uci: 'e2e4', now: 300 });
    expect(s).toMatchObject({ ply: 1, slipped: false, hint: 0, wrong: undefined });
  });

  it('turns two slips into a failed run', () => {
    let s = startDrill(line(ITALIAN, 'w'), 'drill', 0);
    s = play(
      s,
      { type: 'hint' },
      { type: 'userMove', uci: 'e2e4', now: 1 },
      { type: 'opponentMove', now: 2 },
      { type: 'timeout' },
      { type: 'userMove', uci: 'g1f3', now: 3 },
      { type: 'opponentMove', now: 4 },
      { type: 'userMove', uci: 'f1c4', now: 5 },
    );
    expect(s.status).toBe('done');
    expect(s).toMatchObject({ slips: 2, hintsUsed: 1, timeouts: 1 });
    expect(drillResult(s).grade).toBe('again');
  });

  it('steps the hint from piece to arrow', () => {
    let s = startDrill(line(ITALIAN, 'w'), 'drill', 0);
    s = play(s, { type: 'hint' });
    expect(s.hint).toBe(1);
    s = play(s, { type: 'hint' });
    expect(s.hint).toBe(2);
    expect(play(s, { type: 'hint' })).toBe(s);
    expect(s.slips).toBe(1);
  });

  it('ignores moves and timeouts when it is not your turn', () => {
    const s = play(startDrill(line(ITALIAN, 'w'), 'drill', 0), { type: 'userMove', uci: 'e2e4', now: 1 });
    expect(play(s, { type: 'userMove', uci: 'g1f3', now: 2 })).toBe(s);
    expect(play(s, { type: 'timeout' })).toBe(s);
  });

  it('restarts from the beginning', () => {
    const s = play(startDrill(line(ITALIAN, 'w'), 'drill', 0), { type: 'userMove', uci: 'd2d4', now: 1 });
    const r = play(s, { type: 'restart', now: 50 });
    expect(r).toMatchObject({ ply: 0, slips: 0, wrongMoves: 0, status: 'yours', turnStartedAt: 50 });
  });
});

describe('drill as Black', () => {
  it('waits for the opponent first', () => {
    const s = startDrill(line(ITALIAN, 'b'), 'drill', 0);
    expect(s.status).toBe('opponent');
  });
});

describe('learn mode', () => {
  it('always shows the arrow and never counts slips', () => {
    let s = startDrill(line(ITALIAN, 'w'), 'learn', 0);
    expect(s.hint).toBe(2);
    s = play(s, { type: 'userMove', uci: 'd2d4', now: 1 }, { type: 'timeout' }, { type: 'hint' });
    expect(s.slips).toBe(0);
    s = play(s, { type: 'userMove', uci: 'e2e4', now: 2 }, { type: 'opponentMove', now: 3 });
    expect(s.hint).toBe(2);
  });
});

describe('promotion', () => {
  it('accepts a promotion entered without a piece letter', () => {
    const fen = '8/P6k/8/8/8/8/8/K7 w - - 0 1';
    const plies = parseMovetext('1.a8=Q', fen).plies;
    let s = startDrill({ plies, side: 'w' }, 'drill', 0);
    s = play(s, { type: 'userMove', uci: 'a7a8', now: 1 });
    expect(s.status).toBe('done');
  });
});
