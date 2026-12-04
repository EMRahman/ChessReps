import { isDrillable } from './course';
import type { Card } from './srs';
import type { Course, Line } from './types';

export type LineStatus = 'new' | 'due' | 'learned';

export function lineStatus(card: Card | undefined, now: number): LineStatus {
  if (!card) return 'new';
  return card.due <= now ? 'due' : 'learned';
}

export interface CourseCounts {
  total: number;
  learned: number;
  due: number;
  fresh: number;
}

export function courseCounts(course: Course, cards: Record<string, Card>, now: number): CourseCounts {
  const counts: CourseCounts = { total: 0, learned: 0, due: 0, fresh: 0 };
  for (const line of course.lines) {
    if (!isDrillable(line)) continue;
    counts.total++;
    const status = lineStatus(cards[line.key], now);
    if (status === 'new') counts.fresh++;
    else counts.learned++;
    if (status === 'due') counts.due++;
  }
  return counts;
}

/** Every learned line that is due, most overdue first. */
export function dueLines(courses: Course[], cards: Record<string, Card>, now: number): Line[] {
  return courses
    .flatMap((c) => c.lines)
    .filter((l) => isDrillable(l) && cards[l.key] && cards[l.key].due <= now)
    .sort((a, b) => cards[a.key].due - cards[b.key].due);
}

/** Lines to learn first: the ones never studied, in course order (or all of them once everything is learned). */
export function learnQueue(course: Course, cards: Record<string, Card>): Line[] {
  const drillable = course.lines.filter(isDrillable);
  const fresh = drillable.filter((l) => !cards[l.key]);
  return fresh.length > 0 ? fresh : drillable;
}

/** Drill a whole course: due lines first, then new ones, then the rest by due date. */
export function drillQueue(course: Course, cards: Record<string, Card>, now: number): Line[] {
  const rank = (l: Line) => {
    const card = cards[l.key];
    if (!card) return 1;
    return card.due <= now ? 0 : 2;
  };
  return course.lines
    .filter(isDrillable)
    .map((l, i) => ({ l, i }))
    .sort((a, b) => {
      const r = rank(a.l) - rank(b.l);
      if (r !== 0) return r;
      const da = cards[a.l.key]?.due ?? 0;
      const db = cards[b.l.key]?.due ?? 0;
      return da - db || a.i - b.i;
    })
    .map(({ l }) => l);
}
