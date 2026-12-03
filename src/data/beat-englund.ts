import type { CourseSource } from '../lib/types';

export const beatEnglund: CourseSource = {
  id: 'beat-englund',
  name: 'Beat the Englund Gambit',
  side: 'w',
  role: 'defence',
  eco: 'A40 · Englund Gambit',
  tagline: 'Keep the pawn, dodge the ...Qb4+ trick, and Black is a pawn down for nothing.',
  bulletValue: 4,
  soundness: 'sound',
  verdict:
    'The Englund is objectively bad, but only if you know the one dangerous moment: after 4.Bf4 Qb4+ 5.Bd2 Qxb2, play 6.Nc3!, never 6.Bc3??. Then Black’s queen is the one in danger and you keep an extra pawn.',
  why: [
    'You keep a healthy extra pawn with simple development.',
    'Black’s early queen becomes a target for Nc3, Rb1 and Rb3.',
    'Knowing the trap means the line that wins most Englund games now loses for them.',
  ],
  ideas: [
    'Take on e5, defend it with Nf3 and Bf4, and develop with tempo on the queen.',
    'After ...Qxb2, Nc3 and Rb1 chase the queen into the corner.',
    'If Black gambits more pawns with ...d6, take and develop: Nf3, Nc3, e3.',
  ],
  watchOut: [
    'After 5...Qxb2, 6.Bc3?? loses to 6...Bb4! and ...Qc1#. Play 6.Nc3!.',
    'Keep an eye on b2 and c2 while Black’s queen is active.',
  ],
  related: ['englund', 'beat-stafford'],
  lines: [
    {
      id: 'nc3',
      name: 'Main line: 4.Bf4 Qb4+ 5.Bd2 Qxb2 6.Nc3!',
      kind: 'main',
      summary: 'The only dangerous moment. Develop the knight and hunt the queen.',
      moves: `1.d4 e5
        2.dxe5 {Take it.}
        2...Nc6 3.Nf3 {Defends e5.}
        3...Qe7 4.Bf4 {Defends e5 again.}
        4...Qb4+ 5.Bd2 Qxb2
        6.Nc3! {Not 6.Bc3?? Bb4! with ...Qc1#. The knight develops and prepares Rb1.}
        6...Bb4 7.Rb1 Qa3 8.Rb3 Qa5 9.a3 {Chase the bishop and the queen. You are a pawn up and on top.}`,
    },
    {
      id: 'd6-twice',
      name: '3...d6 4.exd6 Bxd6 5.Nc3',
      kind: 'main',
      summary: 'Black gives a second pawn to open lines. Take it and develop.',
      moves: `1.d4 e5 2.dxe5 Nc6 3.Nf3
        3...d6 {Offers another pawn for development.}
        4.exd6 Bxd6 5.Nc3 {Develop and castle. You're a pawn up with a safe position.}`,
    },
    {
      id: 'd6-early',
      name: '2...d6 3.exd6 Bxd6 4.Nf3',
      kind: 'main',
      summary: 'The early ...d6 version. Same answer: take and develop.',
      moves: `1.d4 e5 2.dxe5
        2...d6 {Black offers a second pawn.}
        3.exd6 Bxd6 4.Nf3 {Develop. Black has no attack for the pawn.}`,
    },
    {
      id: 'bc3-watch',
      name: 'What not to do: 6.Bc3?? Bb4! and ...Qc1#',
      kind: 'watch',
      summary: 'The famous Englund trap. Watch it so you never fall for it.',
      moves: `1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7 4.Bf4 Qb4+ 5.Bd2 Qxb2
        6.Bc3?? {Attacks the queen, and loses.}
        6...Bb4! {Pins the bishop to your king.}
        7.Qd2 Bxc3 8.Qxc3 Qc1# {Mate on the back rank.}`,
    },
  ],
};
