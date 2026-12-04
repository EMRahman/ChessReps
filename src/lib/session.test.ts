import { describe, expect, it } from 'vitest';
import { firstRunPerLine, nextStep } from './session';

describe('nextStep', () => {
  it('goes to the next line while there is one', () => {
    expect(nextStep(0, 3)).toBe('line');
    expect(nextStep(1, 3)).toBe('line');
  });

  it('goes to the summary after the last line of a session', () => {
    expect(nextStep(2, 3)).toBe('summary');
    expect(nextStep(1, 2)).toBe('summary');
  });

  it('just ends a single-line session', () => {
    expect(nextStep(0, 1)).toBeNull();
  });
});

describe('firstRunPerLine', () => {
  it('counts each line once, by its first run', () => {
    const runs = [
      { line: { key: 'a' }, slips: 2 },
      { line: { key: 'b' }, slips: 0 },
      { line: { key: 'a' }, slips: 0 },
      { line: { key: 'c' }, slips: 1 },
      { line: { key: 'c' }, slips: 0 },
    ];
    expect(firstRunPerLine(runs).map((r) => [r.line.key, r.slips])).toEqual([
      ['a', 2],
      ['b', 0],
      ['c', 1],
    ]);
  });
});
