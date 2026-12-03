import { describe, expect, it } from 'vitest';
import { compileCourse, courseProblems, userMoveCount } from './course';
import type { CourseSource, LineSource } from './types';

function course(lines: LineSource[], side: 'w' | 'b' = 'w'): CourseSource {
  return {
    id: 'test',
    name: 'Test',
    side,
    role: 'attack',
    eco: 'C00',
    tagline: 'A test course',
    bulletValue: 3,
    soundness: 'sound',
    verdict: 'Fine.',
    why: [],
    ideas: [],
    watchOut: [],
    related: [],
    lines,
  };
}

const L = (id: string, moves: string, kind: LineSource['kind'] = 'main'): LineSource => ({
  id,
  name: id,
  kind,
  summary: id,
  moves,
});

describe('courseProblems', () => {
  it('accepts a consistent course', () => {
    const c = compileCourse(course([L('a', '1.e4 e5 2.Nf3'), L('b', '1.e4 c5 2.Nf3')]));
    expect(courseProblems(c)).toEqual([]);
  });

  it('flags a line that is only the start of another', () => {
    const c = compileCourse(course([L('a', '1.e4 e5 2.Nf3'), L('c', '1.e4 e5 2.Nf3 Nc6 3.Bc4')]));
    expect(courseProblems(c)).toEqual(['a: is only the start of c']);
  });

  it('flags two different answers to the same position', () => {
    const c = compileCourse(course([L('a', '1.e4 e5 2.Nf3'), L('b', '1.e4 e5 2.Bc4')]));
    expect(courseProblems(c)).toEqual(['b: plays 2.Bc4 where a plays Nf3 in the same position']);
  });

  it('flags a drillable line that ends on the opponent’s move', () => {
    const c = compileCourse(course([L('a', '1.e4 e5')]));
    expect(courseProblems(c)).toEqual(["a: ends on the opponent's move 1...e5"]);
  });

  it('ignores watch-only lines', () => {
    const c = compileCourse(course([L('a', '1.e4 e5 2.Nf3'), L('w', '1.e4 e5 2.Ke2 d5', 'watch')]));
    expect(courseProblems(c)).toEqual([]);
  });

  it('flags duplicate ids', () => {
    const c = compileCourse(course([L('a', '1.e4 e5 2.Nf3'), L('a', '1.d4 d5 2.c4')]));
    expect(courseProblems(c)).toContain('duplicate line id "a"');
  });

  it('names the broken line when a move is illegal', () => {
    expect(() => compileCourse(course([L('bad', '1.e4 e5 2.Ke3')]))).toThrow(/^test\/bad: Illegal move/);
  });
});

describe('userMoveCount', () => {
  it('counts only your moves', () => {
    const c = compileCourse(course([L('a', '1.e4 e5 2.Nf3 Nc6 3.Bc4')], 'w'));
    expect(userMoveCount(c.lines[0])).toBe(3);
  });
});
