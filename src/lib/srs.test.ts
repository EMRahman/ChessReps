import { describe, expect, it } from 'vitest';
import { DAY, RELEARN_DELAY, describeDue, gradeRun, isDue, newCard, schedule } from './srs';

const T0 = Date.UTC(2026, 0, 1);

describe('schedule', () => {
  it('makes a new card due straight away', () => {
    expect(isDue(newCard(T0), T0)).toBe(true);
    expect(isDue(undefined, T0)).toBe(false);
  });

  it('grows the interval with clean reviews', () => {
    let card = schedule(undefined, 'good', T0);
    expect(card.interval).toBe(1);
    expect(card.due).toBe(T0 + DAY);
    card = schedule(card, 'good', card.due);
    expect(card.interval).toBe(3);
    card = schedule(card, 'good', card.due);
    expect(card.interval).toBeCloseTo(7.5, 5);
    expect(card.reps).toBe(3);
  });

  it('sends a failed line back within minutes and lowers its ease', () => {
    const good = schedule(schedule(undefined, 'good', T0), 'good', T0 + DAY);
    const failed = schedule(good, 'again', T0 + 4 * DAY);
    expect(failed.due).toBe(T0 + 4 * DAY + RELEARN_DELAY);
    expect(failed.reps).toBe(0);
    expect(failed.lapses).toBe(1);
    expect(failed.ease).toBeCloseTo(good.ease - 0.2, 5);
  });

  it('never lets ease drop below the floor', () => {
    let card = newCard(T0);
    for (let i = 0; i < 20; i++) card = schedule(card, 'again', T0);
    expect(card.ease).toBe(1.3);
  });

  it('gives hard reviews shorter gaps than good ones', () => {
    const base = schedule(schedule(undefined, 'good', T0), 'good', T0);
    const hard = schedule(base, 'hard', T0);
    const good = schedule(base, 'good', T0);
    const easy = schedule(base, 'easy', T0);
    expect(hard.interval).toBeLessThan(good.interval);
    expect(easy.interval).toBeGreaterThan(good.interval);
  });

  it('caps the interval', () => {
    let card = schedule(undefined, 'easy', T0);
    for (let i = 0; i < 30; i++) card = schedule(card, 'easy', card.due);
    expect(card.interval).toBeLessThanOrEqual(180);
  });
});

describe('gradeRun', () => {
  it('maps slips and speed to a grade', () => {
    expect(gradeRun(0, 1.2)).toBe('easy');
    expect(gradeRun(0, 3.5)).toBe('good');
    expect(gradeRun(1, 1)).toBe('hard');
    expect(gradeRun(2, 1)).toBe('again');
  });
});

describe('describeDue', () => {
  it('describes the gap in plain words', () => {
    expect(describeDue(T0 - 1, T0)).toBe('due now');
    expect(describeDue(T0 + 5 * 60_000, T0)).toBe('in 5 min');
    expect(describeDue(T0 + 3 * 3_600_000, T0)).toBe('in 3 h');
    expect(describeDue(T0 + DAY, T0)).toBe('tomorrow');
    expect(describeDue(T0 + 3 * DAY, T0)).toBe('in 3 days');
  });
});
