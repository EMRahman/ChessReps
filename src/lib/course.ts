import { parseMovetext, positionKey, movePrefix } from './movetext';
import type { Course, CourseSource, Line } from './types';

export function compileCourse(source: CourseSource): Course {
  const lines: Line[] = source.lines.map((ls) => {
    let parsed;
    try {
      parsed = parseMovetext(ls.moves);
    } catch (err) {
      throw new Error(`${source.id}/${ls.id}: ${(err as Error).message}`);
    }
    return {
      key: `${source.id}/${ls.id}`,
      id: ls.id,
      courseId: source.id,
      name: ls.name,
      kind: ls.kind,
      summary: ls.summary,
      side: source.side,
      intro: parsed.intro,
      plies: parsed.plies,
    };
  });
  return { ...source, lines };
}

export function isDrillable(line: Line): boolean {
  return line.kind !== 'watch';
}

/** Number of moves the trainee has to find in this line. */
export function userMoveCount(line: Line): number {
  return line.plies.filter((p) => p.color === line.side).length;
}

/**
 * Problems that make a course confusing or impossible to drill:
 * - a drillable line that does not end on your own move (there would be nothing to find at the end),
 * - two drillable lines that want different moves from you in the same position,
 * - duplicate line ids,
 * - a drillable line that is just the start of another one.
 */
export function courseProblems(course: Course): string[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  const chosen = new Map<string, { san: string; line: string }>();

  for (const line of course.lines) {
    if (ids.has(line.id)) problems.push(`duplicate line id "${line.id}"`);
    ids.add(line.id);
    if (line.plies.length === 0) {
      problems.push(`${line.id}: no moves`);
      continue;
    }
    if (!isDrillable(line)) continue;

    const last = line.plies[line.plies.length - 1];
    if (last.color !== course.side) {
      problems.push(`${line.id}: ends on the opponent's move ${movePrefix(last)}${last.san}`);
    }
    for (const ply of line.plies) {
      if (ply.color !== course.side) continue;
      const key = positionKey(ply.fenBefore);
      const prev = chosen.get(key);
      if (prev && prev.san !== ply.san) {
        problems.push(
          `${line.id}: plays ${movePrefix(ply)}${ply.san} where ${prev.line} plays ${prev.san} in the same position`,
        );
      } else if (!prev) {
        chosen.set(key, { san: ply.san, line: line.id });
      }
    }
  }

  const drillable = course.lines.filter(isDrillable);
  for (const a of drillable) {
    for (const b of drillable) {
      if (a === b || a.plies.length >= b.plies.length) continue;
      if (a.plies.every((p, i) => p.uci === b.plies[i].uci)) {
        problems.push(`${a.id}: is only the start of ${b.id}`);
      }
    }
  }
  return problems;
}
