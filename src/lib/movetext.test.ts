import { describe, expect, it } from 'vitest';
import { formatMoves, parseMovetext, positionKey } from './movetext';

describe('parseMovetext', () => {
  it('parses moves, glyphs, comments and an intro', () => {
    const { intro, plies } = parseMovetext('{Start} 1.e4 e5 2.Nf3! {Develop} Nc6 3.Bc4 {Italian} 3...Nf6?!');
    expect(intro).toBe('Start');
    expect(plies.map((p) => p.san)).toEqual(['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6']);
    expect(plies[2]).toMatchObject({ glyph: '!', comment: 'Develop', color: 'w', moveNumber: 2, uci: 'g1f3' });
    expect(plies[4].comment).toBe('Italian');
    expect(plies[5]).toMatchObject({ glyph: '?!', color: 'b', moveNumber: 3 });
  });

  it('records the position before and after every move', () => {
    const { plies } = parseMovetext('1.e4 e5');
    expect(plies[0].fenBefore).toBe('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
    expect(plies[0].fenAfter).toBe(plies[1].fenBefore);
  });

  it('accepts moves without numbers and glued numbers', () => {
    expect(parseMovetext('e4 e5 Nf3').plies).toHaveLength(3);
    expect(parseMovetext('1.e4 1...e5 2.Nf3').plies).toHaveLength(3);
  });

  it('rejects illegal moves', () => {
    expect(() => parseMovetext('1.e4 e5 2.Ke3')).toThrow(/Illegal move "Ke3"/);
  });

  it('rejects a missing or wrong check sign', () => {
    // 3.Bxf7 is check.
    expect(() => parseMovetext('1.e4 e5 2.Bc4 d6 3.Bxf7')).toThrow(/should be written "Bxf7\+"/);
    expect(() => parseMovetext('1.e4 e5#')).toThrow(/should be written "e5"/);
  });

  it('rejects needless disambiguation', () => {
    // The d5 knight is pinned, so only the c6 knight can reach b4.
    const line = '1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Nxd5 6.Nxf7 Kxf7 7.Qf3+ Ke6 8.Nc3';
    expect(parseMovetext(`${line} Nb4`).plies).toHaveLength(16);
    expect(() => parseMovetext(`${line} Ncb4`)).toThrow();
  });

  it('rejects move numbers that do not match', () => {
    expect(() => parseMovetext('1.e4 e5 3.Nf3')).toThrow(/Move number mismatch/);
    expect(() => parseMovetext('1.e4 1.e5')).toThrow(/Move number mismatch/);
  });

  it('rejects unclosed comments', () => {
    expect(() => parseMovetext('1.e4 {oops')).toThrow(/Unclosed comment/);
  });

  it('handles castling and mate', () => {
    const { plies } = parseMovetext('1.e4 e5 2.Qh5 Nc6 3.Bc4 Nf6 4.Qxf7#');
    expect(plies[plies.length - 1].san).toBe('Qxf7#');
    const castle = parseMovetext('1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.O-O');
    expect(castle.plies[6].uci).toBe('e1g1');
  });
});

describe('formatMoves', () => {
  it('numbers white moves and keeps glyphs', () => {
    const { plies } = parseMovetext('1.e4 e5 2.Nf3! Nc6');
    expect(formatMoves(plies)).toBe('1.e4 e5 2.Nf3! Nc6');
    expect(formatMoves(plies.slice(1))).toBe('1...e5 2.Nf3! Nc6');
  });
});

describe('positionKey', () => {
  it('ignores the move counters', () => {
    expect(positionKey('8/8/8/8/8/8/8/K6k w - - 12 40')).toBe('8/8/8/8/8/8/8/K6k w - -');
  });
});
