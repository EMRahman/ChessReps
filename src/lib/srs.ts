/**
 * A small SM-2 style scheduler, one card per line.
 * A clean run pushes the line further out; a slip brings it back soon.
 */

export type Grade = 'again' | 'hard' | 'good' | 'easy';

export interface Card {
  /** Epoch ms when the line is next due. */
  due: number;
  /** Current interval in days (0 while relearning). */
  interval: number;
  ease: number;
  /** Clean reviews in a row. */
  reps: number;
  lapses: number;
  lastReviewed: number;
  lastGrade?: Grade;
}

export const MINUTE = 60_000;
export const DAY = 24 * 60 * MINUTE;
const START_EASE = 2.5;
const MIN_EASE = 1.3;
const MAX_INTERVAL_DAYS = 180;
/** A failed line comes back after this long. */
export const RELEARN_DELAY = 5 * MINUTE;

/** A freshly learned line is due straight away so it can be drilled. */
export function newCard(now: number): Card {
  return { due: now, interval: 0, ease: START_EASE, reps: 0, lapses: 0, lastReviewed: now };
}

export function schedule(card: Card | undefined, grade: Grade, now: number): Card {
  const c = card ?? newCard(now);
  if (grade === 'again') {
    return {
      ...c,
      due: now + RELEARN_DELAY,
      interval: 0,
      ease: Math.max(MIN_EASE, c.ease - 0.2),
      reps: 0,
      lapses: c.lapses + 1,
      lastReviewed: now,
      lastGrade: grade,
    };
  }

  let interval: number;
  if (c.reps === 0) {
    interval = grade === 'hard' ? 0.5 : grade === 'easy' ? 2 : 1;
  } else if (c.reps === 1) {
    interval = grade === 'hard' ? 1.5 : grade === 'easy' ? 5 : 3;
  } else {
    const factor = grade === 'hard' ? 1.2 : grade === 'easy' ? c.ease * 1.3 : c.ease;
    interval = Math.max(c.interval + 1, c.interval * factor);
  }
  interval = Math.min(MAX_INTERVAL_DAYS, Math.round(interval * 10) / 10);

  const easeDelta = grade === 'hard' ? -0.15 : grade === 'easy' ? 0.1 : 0;
  return {
    ...c,
    due: now + interval * DAY,
    interval,
    ease: Math.max(MIN_EASE, c.ease + easeDelta),
    reps: c.reps + 1,
    lastReviewed: now,
    lastGrade: grade,
  };
}

export function isDue(card: Card | undefined, now: number): boolean {
  return card !== undefined && card.due <= now;
}

/**
 * Turn a drill result into a grade.
 * slips = wrong moves + hints + timeouts (each counted at most once per move).
 */
export function gradeRun(slips: number, avgSeconds: number, fastSeconds = 2): Grade {
  if (slips >= 2) return 'again';
  if (slips === 1) return 'hard';
  return avgSeconds <= fastSeconds ? 'easy' : 'good';
}

export function describeDue(due: number, now: number): string {
  const diff = due - now;
  if (diff <= 0) return 'due now';
  if (diff < 60 * MINUTE) return `in ${Math.max(1, Math.round(diff / MINUTE))} min`;
  if (diff < DAY) return `in ${Math.round(diff / (60 * MINUTE))} h`;
  const days = Math.round(diff / DAY);
  return days === 1 ? 'tomorrow' : `in ${days} days`;
}
