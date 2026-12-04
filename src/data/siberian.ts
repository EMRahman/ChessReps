import type { CourseSource } from '../lib/types';

export const siberian: CourseSource = {
  id: 'siberian',
  name: 'Siberian Trap vs the Smith-Morra',
  side: 'b',
  role: 'defence',
  eco: 'B21 · Smith-Morra Accepted, Siberian Variation',
  tagline: 'Take the Morra pawn, set up ...e6, ...Qc7 and ...Nf6, and wait for the most famous queen trap in the Sicilian.',
  bulletValue: 4,
  soundness: 'playable',
  verdict:
    'A pawn up, solid and easy to play. It doesn’t refute the Morra: 8.Re1! gives White about +0.5, and the engine prefers ...a6 move orders. But the most natural White plan (Qe2, then h3 to kick the g4 knight) loses the queen or gets mated, and many Morra players fall for it.',
  why: [
    'You keep the extra pawn and a compact position. There is little to calculate.',
    'Queen on c7 plus knight on g4 aims straight at h2, the weak spot after White castles.',
    'The trap (...Nd4! after h3) costs White the queen or the game.',
  ],
  ideas: [
    'Set-up: ...Nc6, ...e6, ...Qc7, ...Nf6. Then ...Ng4 once the white queen is on e2.',
    'If White plays h3 with the queen on e2, answer ...Nd4!: the queen is attacked and ...Qh2# is threatened.',
    'Against Nb5 hitting your queen, go to b8. From there it still eyes h2.',
  ],
  watchOut: [
    'Against 8.Re1 or 8.Nb5 there is no trap. Develop with ...Ng4 or ...a6 and accept a slightly worse but solid game.',
    'Don’t move the queen off the b8-h2 diagonal while ...Qh2 is your main idea.',
  ],
  related: ['smith-morra'],
  lines: [
    {
      id: 'h3-mate',
      name: 'Trap: 8.Qe2 Ng4 9.h3?? Nd4! 10.Nxd4?? Qh2#',
      kind: 'trap',
      summary: 'The famous Siberian trap: the knight hits the queen, and taking it allows mate on h2.',
      moves: `1.e4 c5 2.d4 cxd4
        3.c3 dxc3 {Take the pawn: the Morra isn't sound enough to scare you.}
        4.Nxc3 Nc6 5.Nf3 e6 6.Bc4 Qc7!? {The Siberian set-up: the queen covers the c-file and eyes h2. 6...a6 is a touch more accurate, but ...Qc7 is what sets the trap.}
        7.O-O Nf6 8.Qe2 Ng4! {Now ...Qh2# is a threat.}
        9.h3?? Nd4! {Hits the queen. If it moves, ...Qh2# follows.}
        10.Nxd4?? Qh2# {Mate on h2.}`,
    },
    {
      id: 'h3-hxg4',
      name: 'Trap: 9.h3?? Nd4! 10.hxg4 Nxe2+',
      kind: 'trap',
      summary: 'If White takes the knight instead, the queen falls.',
      moves: `1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 e6 6.Bc4 Qc7 7.O-O Nf6 8.Qe2 Ng4
        9.h3?? Nd4! {Hits the queen.}
        10.hxg4 Nxe2+ {The queen is gone. You are a queen for a knight up. Engine: −5.}`,
    },
    {
      id: 'nb5',
      name: 'Best defence: 9.Nb5 Qb8 10.h3 h5!',
      kind: 'main',
      summary: 'White hits the queen first. Go to b8 and leave the knight on g4.',
      moves: `1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 e6 6.Bc4 Qc7 7.O-O Nf6 8.Qe2 Ng4
        9.Nb5! {The right answer: hits the queen and eyes d6.}
        9...Qb8 {Still on the b8-h2 diagonal.}
        10.h3 h5! {Leave the knight. If White takes it, the h-file opens for your rook. Engine: level.}`,
    },
    {
      id: 're1',
      name: '8.Re1! Ng4 9.Nd5 Qd8',
      kind: 'main',
      summary: 'White’s best: no Qe2, so no trap. Keep developing and accept a slightly worse game.',
      moves: `1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 e6 6.Bc4 Qc7 7.O-O Nf6
        8.Re1 {White's best: it guards e4 and prepares e5.}
        8...Ng4 {Still the most active move.}
        9.Nd5 Qd8 10.Bf4 d6 {Shut out the f4 bishop. White has some pressure (engine about +0.4), but you are a pawn up and solid.}`,
    },
    {
      id: 'nb5-e5',
      name: '8.Nb5 Qb8 9.e5 Ng4',
      kind: 'main',
      summary: 'White kicks the queen and pushes e5. The knight jumps to g4 and hits e5.',
      moves: `1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 e6 6.Bc4 Qc7 7.O-O Nf6
        8.Nb5 Qb8 {Stay on the b8-h2 diagonal.}
        9.e5 Ng4 {The knight hits e5 and eyes h2. Next ...a6 to chase the b5 knight. Engine: about +0.4.}`,
    },
    {
      id: 'early-nb5',
      name: '7.Nb5 Qb8',
      kind: 'main',
      summary: 'An early knight jump. Step aside and the knight has nothing to hit.',
      moves: `1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 e6 6.Bc4 Qc7
        7.Nb5 {Hits the queen and eyes d6 and c7.}
        7...Qb8 {The knight has no follow-up and ...a6 will kick it. Engine: slightly better for you.}`,
    },
  ],
};
