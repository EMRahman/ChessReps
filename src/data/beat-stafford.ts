import type { CourseSource } from '../lib/types';

export const beatStafford: CourseSource = {
  id: 'beat-stafford',
  name: 'Beat the Stafford & Petrov Tricks',
  side: 'w',
  role: 'defence',
  eco: 'C42 · Petrov Defence, 3.Nxe5',
  tagline: 'Take the pawn, develop with d3 and Be2, and every Stafford trap misses.',
  bulletValue: 5,
  soundness: 'sound',
  verdict:
    'After 3...Nc6 4.Nxc6 dxc6 5.d3! Bc5 6.Be2 White keeps a healthy extra pawn (engine about +2). The Stafford only works if you play Bg5, e5 or castle too early; this course drills the calm set-up instead. It also covers the Petrov slip 3...Nxe4?! 4.Qe2!.',
  why: [
    'd3 protects e4, so ...Nxe4 tricks never work.',
    'Be2 covers g4 and the h5-d1 diagonal, the squares the Stafford needs.',
    'c3 and d4 then kick the c5 bishop away from f2 for good.',
  ],
  ideas: [
    'Set-up: Nxc6, d3, Be2, c3, d4. Castle only when f2 and h2 are safe.',
    'If Black plays ...Ng4 before ...h5, take it with Bxg4. After ...Bxg4?? you are a piece up; after ...Qh4!, Qf3 guards f2 and g4.',
    'Against the Petrov 3...Nxe4?!, 4.Qe2! hits the knight and lines up a discovered check on the e-file.',
  ],
  watchOut: [
    'Don’t play Bg5 (…Nxe4! and mate), e5 (…Ne4 and …Bc5!) or an early O-O with h3 (…Qd6! and …Qh2#).',
    'Against the real Petrov (3...d6), retreat 4.Nf3 and play a normal game. There’s no trick to find.',
  ],
  related: ['stafford', 'italian-traps'],
  lines: [
    {
      id: 'main',
      name: 'Main line: 5.d3 Bc5 6.Be2 h5 7.c3',
      kind: 'main',
      summary: 'The safe set-up. Protect e4, cover g4, then chase the bishop with c3 and d4.',
      moves: `1.e4 e5 2.Nf3 Nf6
        3.Nxe5 {Take the pawn.}
        3...Nc6? {The Stafford Gambit. Objectively a mistake, but full of traps.}
        4.Nxc6 dxc6
        5.d3! {Protect e4 first: no ...Nxe4 tricks.}
        5...Bc5 6.Be2! {Covers g4, so ...Ng4 can be met by Bxg4.}
        6...h5 7.c3 {Prepare d4 to kick the bishop off the f2 diagonal.}
        7...Ng4 8.d4 {The bishop must retreat, and your extra pawn is safe. Engine: about +4.}`,
    },
    {
      id: 'ng4',
      name: 'Trap: 6...Ng4 7.Bxg4! Bxg4?? 8.Qxg4',
      kind: 'trap',
      summary: 'Take the knight at once. The natural recapture with the bishop just loses a piece.',
      moves: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6 4.Nxc6 dxc6 5.d3 Bc5 6.Be2
        6...Ng4 {Hits f2 again. This is Black's best try, so be ready for it.}
        7.Bxg4! {Take it. This is why the bishop went to e2.}
        7...Bxg4?? {Natural, and it loses a piece.}
        8.Qxg4 {You've won a whole piece: two pieces for one.}`,
    },
    {
      id: 'ng4-qh4',
      name: '6...Ng4 7.Bxg4 Qh4! 8.Qf3',
      kind: 'main',
      summary: 'Black’s best answer: the queen hits g4 and f2 at once. Guard both with Qf3 and head for an endgame a pawn up.',
      moves: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6 4.Nxc6 dxc6 5.d3 Bc5 6.Be2 Ng4 7.Bxg4
        7...Qh4! {Hits the g4 bishop and threatens ...Qxf2#.}
        8.Qf3 {Guards f2 and the bishop at once.}
        8...Qxg4 9.Qxg4 Bxg4 10.f3 {Kick the bishop. You are a clean pawn up in the endgame. Engine: about +2.}`,
    },
    {
      id: 'petrov-nf6',
      name: 'Trap: 3...Nxe4?! 4.Qe2 Nf6?? 5.Nc6+',
      kind: 'trap',
      summary: 'Copying White’s move fails. The knight on e5 moves with discovered check and hits the queen.',
      moves: `1.e4 e5 2.Nf3 Nf6 3.Nxe5
        3...Nxe4?! {Copying is risky here: Qe2 sets up a discovered check.}
        4.Qe2! {Hits the knight and sets up a discovered check.}
        4...Nf6?? {Natural, and it loses the queen.}
        5.Nc6+ {Discovered check from the queen, and the knight hits d8.}`,
    },
    {
      id: 'petrov-qe7',
      name: '3...Nxe4?! 4.Qe2 Qe7 5.Qxe4 d6 6.d4',
      kind: 'main',
      summary: 'Black’s best answer to Qe2. Take the knight anyway, give back the e5 knight and stay a pawn up.',
      moves: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nxe4 4.Qe2
        4...Qe7 {The best defence: it blocks the e-file, and if Qxe4 then ...d6 hits the pinned e5 knight.}
        5.Qxe4 d6 {Pins your knight on e5 against your queen.}
        6.d4 dxe5 7.dxe5 {You're a pawn up, though ...Nc6 will hit e5. Engine: about +0.4, a small edge.}`,
    },
    {
      id: 'petrov-main',
      name: 'Real Petrov: 3...d6 4.Nf3 Nxe4 5.d4',
      kind: 'main',
      summary: 'Black kicks the knight first. No tricks: retreat, take the centre and develop.',
      moves: `1.e4 e5 2.Nf3 Nf6 3.Nxe5
        3...d6! {The correct move order.}
        4.Nf3 Nxe4 5.d4 d5 6.Bd3 {Classical main line: O-O, c4 and Re1 next. Small edge, no risk.}`,
    },
  ],
};
