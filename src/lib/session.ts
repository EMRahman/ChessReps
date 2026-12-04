/**
 * What finishing a line in a training session leads to: the next line, the session summary, or nothing.
 * A single-line session (drilling one line from its course page) has no summary: its finish card already
 * shows the result, so it just ends with Done.
 */
export type NextStep = 'line' | 'summary' | null;

export function nextStep(index: number, total: number): NextStep {
  if (index + 1 < total) return 'line';
  return total > 1 ? 'summary' : null;
}

/** Each line once, by its first run in the session: a retry is extra practice, not a second score. */
export function firstRunPerLine<T extends { line: { key: string } }>(outcomes: T[]): T[] {
  const first = new Map<string, T>();
  for (const o of outcomes) if (!first.has(o.line.key)) first.set(o.line.key, o);
  return [...first.values()];
}
