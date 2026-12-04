import { describe, expect, it } from 'vitest';
import { newCard, schedule } from './srs';
import { emptyProgress, parseProgressExport, type Progress } from './storage';

const T0 = Date.UTC(2026, 0, 1);

/** What the Export button writes: the saved progress as JSON. */
function exported(progress: Progress): unknown {
  return JSON.parse(JSON.stringify(progress));
}

describe('parseProgressExport', () => {
  it('accepts a real export and keeps its lines, stats and settings', () => {
    const progress = emptyProgress();
    progress.cards['fried-liver/fried-liver'] = schedule(newCard(T0), 'good', T0);
    progress.stats.runs = 3;
    progress.settings.speedMode = true;
    const parsed = parseProgressExport(exported(progress));
    expect(parsed.cards['fried-liver/fried-liver']).toEqual(progress.cards['fried-liver/fried-liver']);
    expect(parsed.stats.runs).toBe(3);
    expect(parsed.settings.speedMode).toBe(true);
  });

  it('accepts an export with no lines learned yet', () => {
    expect(parseProgressExport(exported(emptyProgress())).cards).toEqual({});
  });

  it.each([
    ['null', null],
    ['an empty object', {}],
    ['an array', [emptyProgress()]],
    ['a string', 'chessreps'],
    ['a number', 1],
    ['another app’s settings', { theme: 'dark', cards: {} }],
    ['an unknown version', { ...emptyProgress(), version: 2 }],
    ['an export without cards', { version: 1, stats: {}, settings: {} }],
    ['an export with cards as a list', { version: 1, cards: [], stats: {}, settings: {} }],
    ['an export without stats or settings', { version: 1, cards: {} }],
  ])('rejects %s instead of turning it into empty progress', (_, raw) => {
    expect(() => parseProgressExport(raw)).toThrow();
  });

  it('rejects an export with a damaged line', () => {
    const raw = exported(emptyProgress()) as Progress;
    (raw.cards as Record<string, unknown>)['fried-liver/fried-liver'] = { due: 'tomorrow', ease: 2.5 };
    expect(() => parseProgressExport(raw)).toThrow();
  });
});
