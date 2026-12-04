import type { CourseSource } from '../lib/types';

export const danishGambit: CourseSource = {
  id: 'danish-gambit',
  name: 'Danish Gambit',
  side: 'w',
  role: 'attack',
  eco: 'C21 · Centre Game, Danish Gambit',
  tagline: 'Two pawns for two raking bishops. At one minute a side most opponents never survive the first ten moves.',
  bulletValue: 5,
  soundness: 'dubious',
  verdict:
    'Objectively dubious: after 3.c3 dxc3 4.Bc4 cxb2 5.Bxb2 the engine gives Black about half a pawn (−0.5). The classical antidote, 5...d5!, gives one pawn back, and the main line ends in a level endgame. Every other natural move walks into a fast attack, and the traps are short, forcing and easy to learn.',
  why: [
    'Your bishops on c4 and b2 point straight at f7 and g7, the two squares Black’s king relies on.',
    'Black’s natural moves (...Bb4+, ...Nf6, ...Nxe4) all have tactical holes.',
    'The refutation, 5...d5!, is rare in bullet, and even then you reach a level endgame.',
  ],
  ideas: [
    'Develop first: Nc3, Nf3 or Ne2, O-O, then Qb3, Qg4 or e5 at the king.',
    'If Black grabs e4 with a knight, castle and open the e-file towards the king.',
    'If Black plays ...d5 while the queen sits on d8, Bxd5 and Bxf7+ open the d-file and can win the queen.',
  ],
  watchOut: [
    'Against 5...d5!, take with the bishop and steer for the endgame (6.Bxd5 Nf6 7.Bxf7+). Do not play for mate there: equality is all you have.',
    'Two pawns down is a lot. If the attack fizzles, the endgame is lost. Keep pieces on and keep making threats.',
  ],
  related: ['beat-danish', 'evans-gambit'],
  lines: [
    {
      id: 'schlechter',
      name: 'The refutation: 5...d5! and the safe endgame',
      kind: 'main',
      summary: 'Black gives a pawn back. Use Bxf7+ and Qxd8 to reach a level endgame instead of a worse middlegame.',
      moves: `1.e4 e5 2.d4 exd4
        3.c3 {The Danish: offer a pawn for development.}
        3...dxc3 4.Bc4 {Offer a second one.}
        4...cxb2 5.Bxb2 {Two pawns down, two bishops aimed at f7 and g7.}
        5...d5! {The best defence: Black returns a pawn to open lines.}
        6.Bxd5 {Take with the bishop, so it hits f7.}
        6...Nf6 7.Bxf7+! {Clears the d-file: after the king takes, your queen takes Black's.}
        7...Kxf7 8.Qxd8 Bb4+ {The point of 5...d5: a check that wins the queen back.}
        9.Qd2 Bxd2+ 10.Nxd2 {Queens off, material level, engine 0.0. Black's king is a little exposed; develop with Ngf3 and O-O-O.}`,
    },
    {
      id: 'nxe4-trap',
      name: 'Trap: 5...Bb4+ 6.Nc3 Nf6 7.Ne2 Nxe4?',
      kind: 'trap',
      summary: 'The greedy knight capture lets you castle into a mating attack on g7.',
      moves: `1.e4 e5 2.d4 exd4 3.c3 dxc3 4.Bc4 cxb2 5.Bxb2
        5...Bb4+ {Natural, and you block with development.}
        6.Nc3 Nf6 7.Ne2 {Protects the pinned c3 knight and gets ready to castle.}
        7...Nxe4? {Greedy. The e-file and the long diagonal open towards Black's own king.}
        8.O-O! {Ignore the knight: your rook and bishops join in.}
        8...Nxc3 9.Nxc3 Bxc3 10.Bxc3 {Both bishops rake the board. g7 is the target.}
        10...O-O 11.Qg4! {Threatens Qxg7#. Engine: forced mate.}`,
    },
    {
      id: 'early-d5',
      name: 'Trap: 4...d5 5.Bxd5 Nf6?? 6.Bxf7+',
      kind: 'trap',
      summary: 'With the d-file open, Bxf7+ wins at least a pawn, and the queen if the king takes. Black’s own pawn on c3 blocks the saving check.',
      moves: `1.e4 e5 2.d4 exd4 3.c3 dxc3 4.Bc4
        4...d5 {A sensible move: Black returns a pawn early and the game is level.}
        5.Bxd5 {Take with the bishop, aiming at f7.}
        5...Nf6?? {Natural and losing. 5...cxb2 keeps it level.}
        6.Bxf7+! {Deflects the king from the queen's defence.}
        6...Kxf7? {Taking loses the queen. 6...Ke7 was the only try, and White is still clearly better (+2.9).}
        7.Qxd8 {The queen falls. There is no ...Bb4+ to win it back: Black's pawn on c3 is in the way. Engine: about +7.5.}`,
    },
    {
      id: 'nf6-e5',
      name: '5...Nf6 6.e5 Bb4+ 7.Nc3 Qe7? 8.Qe2!',
      kind: 'main',
      summary: 'Kick the knight, block the check with a piece, and meet ...Qe7 with Qe2. Know that 7...d5! is Black’s best.',
      moves: `1.e4 e5 2.d4 exd4 3.c3 dxc3 4.Bc4 cxb2 5.Bxb2
        5...Nf6 {Develops and hits e4.}
        6.e5 {Kick the knight.}
        6...Bb4+ 7.Nc3 {Keep the b2 bishop. The engine slightly prefers 7.Bc3.}
        7...Qe7? {Natural, but a real mistake. 7...d5! is Black's best, and then White is fighting for equality (about −0.9).}
        8.Qe2! {Protects e5 and the c3 knight. Next O-O-O and Nf3 with a lasting initiative. Engine: about +0.5.}`,
    },
    {
      id: 'nc6',
      name: '5...Nc6 6.Nf3 Bb4+ 7.Nc3',
      kind: 'main',
      summary: 'Calm development from Black. Develop with tempo, castle, then hit f7.',
      moves: `1.e4 e5 2.d4 exd4 3.c3 dxc3 4.Bc4 cxb2 5.Bxb2
        5...Nc6 {Development without a plan.}
        6.Nf3 {Develop, guard e5 and get ready to castle.}
        6...Bb4+ 7.Nc3 {Next O-O, then Qb3 or e5. Level, with all the easy moves on your side.}`,
    },
  ],
};
