import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { collectOpeningVariations } from './openingEngine';
import {
  DEFAULT_OPENING_MOVES,
  MAX_OPENING_MOVES,
  OPENING_MOVE_LIMITS,
  openingOptions,
} from './openingReps';

describe('opening recommendations', () => {
  it('ranks wins from the same completed search depth', () => {
    const variations = collectOpeningVariations(2);
    variations.add('info depth 13 seldepth 18 multipv 1 score cp 25 wdl 48 945 7 nodes 1 pv d2d4');
    variations.add('info depth 13 seldepth 18 multipv 2 score cp 25 wdl 51 943 6 nodes 1 pv e2e4');
    variations.add('info depth 14 seldepth 18 multipv 1 score cp 36 wdl 71 925 4 nodes 1 pv g1f3');
    variations.add('info depth 14 seldepth 18 multipv 2 score cp 30 upperbound wdl 57 938 5 nodes 1 pv c2c4');
    expect(variations.results().map(({ moves }) => moves[0])).toEqual(['e2e4', 'd2d4']);

    variations.add('info depth 14 seldepth 18 multipv 2 score cp 30 wdl 57 938 5 nodes 1 pv c2c4');
    expect(variations.results().map(({ moves }) => moves[0])).toEqual(['g1f3', 'c2c4']);
  });

  it('uses legal SAN and Black’s move number for candidate lines', () => {
    const chess = new Chess();
    chess.move('e4');
    const [option] = openingOptions(chess.fen(), [{ win: 10, draw: 930, moves: ['c7c5', 'g1f3', 'd7d6'] }]);
    expect(option.move.san).toBe('c5');
    expect(option.line).toBe('1...c5 2.Nf3 d6');
    expect(option.idea).toContain('d4');
  });

  it('recognises a winning mate as an opening recommendation', () => {
    const chess = new Chess();
    for (const san of ['f3', 'e5', 'g4']) chess.move(san);
    const variations = collectOpeningVariations(1);
    variations.add('info depth 14 seldepth 18 multipv 1 score mate 1 wdl 1000 0 0 nodes 1 pv d8h4');
    const [option] = openingOptions(chess.fen(), variations.results());
    expect(option).toMatchObject({ line: '2...Qh4#', win: 1000, draw: 0 });
    expect(option.idea).toContain('checkmate');
  });

  it('supports opening reps up to 10 moves', () => {
    expect(DEFAULT_OPENING_MOVES).toBe(3);
    expect(MAX_OPENING_MOVES).toBe(10);
    expect(OPENING_MOVE_LIMITS).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

    const chess = new Chess();
    for (const san of [
      'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6', 'O-O', 'Be7',
      'Re1', 'b5', 'Bb3', 'd6', 'c3', 'O-O', 'h3', 'Na5',
    ]) {
      chess.move(san);
    }
    const [option] = openingOptions(chess.fen(), [{ win: 80, draw: 900, moves: ['b3c2', 'c7c5', 'd2d4'] }]);
    expect(option.move.san).toBe('Bc2');
    expect(option.line).toBe('10.Bc2 c5 11.d4');
  });
});
