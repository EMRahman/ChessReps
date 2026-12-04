import { describe, expect, it } from 'vitest';
import { COURSE_SOURCES, COURSES, SECTIONS } from './index';
import { compileCourse, courseProblems, isDrillable } from '../lib/course';

describe('course content', () => {
  it('compiles every line (all moves legal, SAN and move numbers exact)', () => {
    for (const source of COURSE_SOURCES) {
      expect(() => compileCourse(source), source.id).not.toThrow();
    }
  });

  it('has unique course ids', () => {
    const ids = COURSES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(COURSES.map((c) => [c.id, c] as const))('%s has no drill problems', (_id, course) => {
    expect(courseProblems(course)).toEqual([]);
  });

  it.each(COURSES.map((c) => [c.id, c] as const))('%s is fully written up', (_id, course) => {
    expect(course.name.length).toBeGreaterThan(3);
    expect(course.tagline.length).toBeGreaterThan(20);
    expect(course.verdict.length).toBeGreaterThan(40);
    expect(course.why.length).toBeGreaterThanOrEqual(3);
    expect(course.ideas.length).toBeGreaterThanOrEqual(3);
    expect(course.watchOut.length).toBeGreaterThanOrEqual(2);
    expect(course.lines.filter(isDrillable).length).toBeGreaterThanOrEqual(3);
    for (const line of course.lines) {
      expect(line.summary.length, line.key).toBeGreaterThan(15);
      // Every line explains itself somewhere.
      expect(line.plies.filter((p) => p.comment).length, line.key).toBeGreaterThanOrEqual(2);
    }
  });

  it('links only to courses that exist, and never to itself', () => {
    const ids = new Set(COURSES.map((c) => c.id));
    for (const c of COURSES) {
      for (const r of c.related) {
        expect(ids.has(r), `${c.id} -> ${r}`).toBe(true);
        expect(r).not.toBe(c.id);
      }
    }
  });

  it('puts every course in a home-page section', () => {
    for (const c of COURSES) {
      expect(SECTIONS.some((s) => s.side === c.side && s.role === c.role), c.id).toBe(true);
    }
  });

});
