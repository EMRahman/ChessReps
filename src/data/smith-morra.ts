import type { CourseSource } from '../lib/types';

export const smithMorra: CourseSource = {
  id: 'smith-morra',
  name: 'Smith-Morra Gambit',
  side: 'w',
  role: 'attack',
  eco: 'B21 · Sicilian, Smith-Morra Gambit',
  tagline: 'Turn every Sicilian into your opening: one pawn for open files, fast development and early tricks on f7 and d6.',
  bulletValue: 5,
  soundness: 'sound',
  verdict:
    'Close to sound: after 3...dxc3 4.Nxc3 the engine gives Black only a tiny edge (about −0.1) for the pawn. White gets the c- and d-files, quick development and a set plan. The reflex ...Nf6 runs into e5!, which catches a lot of Sicilian players.',
  why: [
    'Sicilian players have a favourite line. The Morra takes them out of it on move two.',
    'Your set-up barely changes: Nc3, Nf3, Bc4, O-O, Qe2, Rd1. You can play it on autopilot.',
    'With the d-file open, the knee-jerk ...Nf6 allows e5!, with Bxf7+ and Qxd8 tricks.',
  ],
  ideas: [
    'Bc4 hits f7; Qe2 and Rd1 line up on the d-file against d6 and Black’s queen.',
    'When Black’s knight is on f6 and the d-file is open, e5! is the move.',
    'After e5 dxe5 Qxd8+, Nb5! hits c7 and the endgame is good for you.',
    'If Black declines with 3...Nf6 or 3...d5, take on d4 with the c-pawn and you get a free centre.',
  ],
  watchOut: [
    'Against the Siberian set-up (...e6, ...Qc7, ...Nf6), play 8.Re1, not Qe2. With the queen on e2, ...Ng4 and ...Nd4 lead to ...Qh2#.',
    'e5 only works when it hits something. If Black can answer with ...Nd7 or ...Ng4, develop first.',
  ],
  related: ['siberian', 'caro-kann-attack'],
  lines: [
    {
      id: 'classical',
      name: 'Classical set-up: Qe2, Rd1, h3, Be3',
      kind: 'main',
      summary: 'The plan against a solid ...d6/...e6 set-up. Pieces out, pressure on the d-file.',
      moves: `1.e4 c5 2.d4 cxd4
        3.c3 {The Smith-Morra: offer the c-pawn for fast development.}
        3...dxc3 4.Nxc3 Nc6 5.Nf3 d6 6.Bc4 e6 {Solid: the e6 pawn shuts the bishop out of f7.}
        7.O-O Nf6 8.Qe2 {The standard plan: queen to e2, rook to d1, pressure on d6.}
        8...Be7 9.Rd1 e5 {Black blocks the d-file.}
        10.h3 {Stops ...Bg4.}
        10...O-O 11.Be3 {Everything is developed, d6 is weak and d5 is yours. Engine: level.}`,
    },
    {
      id: 'e5-bxf7',
      name: 'Trap: 6...Nf6 7.e5 Nxe5? 8.Nxe5 dxe5?? 9.Bxf7+',
      kind: 'trap',
      summary: 'The d-file opens onto Black’s queen. Sacrifice on f7 and take it.',
      moves: `1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 d6 6.Bc4
        6...Nf6?! {The reflex move, and inaccurate here.}
        7.e5! {Hits the knight. If Black opens the d-file, your queen stares at d8.}
        7...Nxe5? 8.Nxe5 dxe5?? {The natural recapture loses the queen.}
        9.Bxf7+! Kxf7 10.Qxd8 {The bishop cleared the way: the queen on d8 falls. +8.}`,
    },
    {
      id: 'e5-nb5',
      name: '7.e5 dxe5 8.Qxd8+ Nxd8 9.Nb5!',
      kind: 'main',
      summary: 'Trade queens, then hit c7 with the knight. You win the pawn back with a better endgame.',
      moves: `1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 d6 6.Bc4 Nf6 7.e5
        7...dxe5 {Opens the d-file.}
        8.Qxd8+ {Trade queens. The endgame is where Black's problems show.}
        8...Nxd8 9.Nb5! {Threatens Nc7+, forking king and rook.}
        9...Rb8 10.Nxe5 {Pawn back, with Nxf7 and Bxf7+ ideas. Engine: about +1.2.}`,
    },
    {
      id: 'e5-ng4',
      name: 'Best defence: 7.e5 Ng4 8.exd6',
      kind: 'main',
      summary: 'Black’s best answer to e5. Open the centre and keep developing.',
      moves: `1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 d6 6.Bc4 Nf6 7.e5
        7...Ng4 {The best defence: the knight hits e5 and stays active.}
        8.exd6 {Open the position while you are ahead in development. Engine: level, and your pieces are quicker.}`,
    },
    {
      id: 'd6-trap',
      name: 'Trap: 4...d6 5.Bc4 Nf6 6.e5 dxe5?? 7.Bxf7+',
      kind: 'trap',
      summary: 'Same idea without ...Nc6: the d-file opens and Bxf7+ wins the queen.',
      moves: `1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3
        4...d6 5.Bc4 {Aim at f7 at once.}
        5...Nf6?! 6.e5! {Hits the knight.}
        6...dxe5?? {Opens the d-file with the queen on d8 unguarded.}
        7.Bxf7+! {Not 7.Qxd8+? Kxd8, which gives everything back. The bishop deflects the king first.}
        7...Kxf7 8.Qxd8 {The queen falls. +8.}`,
    },
    {
      id: 'siberian-re1',
      name: 'Against the Siberian: 8.Re1!',
      kind: 'main',
      summary: 'Don’t put the queen on e2 where ...Ng4 and ...Nd4 hit it. Re1 prepares e5 instead.',
      moves: `1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3
        5...e6 6.Bc4 Qc7 {The Siberian set-up: the queen covers the c-file and eyes h2.}
        7.O-O Nf6 8.Re1! {Guards e4 and prepares e5. With your queen still on d1, the Siberian trap never works.}
        8...Ng4 9.Nd5! {Hits the queen with tempo.}
        9...Qd8 10.Bf4 {Every piece is active and Black is tied up. Engine: about +0.5.}`,
    },
    {
      id: 'declined-nf6',
      name: 'Declined: 3...Nf6 4.e5 Nd5 5.cxd4',
      kind: 'main',
      summary: 'Black won’t take. Kick the knight and take the full centre for free.',
      moves: `1.e4 c5 2.d4 cxd4 3.c3
        3...Nf6 {Declining: Black attacks e4.}
        4.e5 Nd5 5.cxd4 {Now it is an Alapin Sicilian with your pawns on d4 and e5.}
        5...d6 6.Nf3 Nc6 7.Bc4 Nb6 8.Bb5 {Pin the knight and keep the centre. Engine: about +0.25.}`,
    },
    {
      id: 'declined-d5',
      name: 'Declined: 3...d5 4.exd5 Qxd5 5.cxd4',
      kind: 'main',
      summary: 'Black brings the queen out early. Develop with tempo and keep your d-pawn.',
      moves: `1.e4 c5 2.d4 cxd4 3.c3
        3...d5 4.exd5 Qxd5 5.cxd4 {You have a free d-pawn and Black's queen will be chased.}
        5...Nc6 6.Nf3 Bg4 7.Nc3 {Kick the queen with tempo.}
        7...Bxf3 8.gxf3 {Recapture with the pawn so the queen still guards d4. If 8...Qxd4, the queen trade and Nb5 hit c7. Engine: about +0.5.}`,
    },
  ],
};
