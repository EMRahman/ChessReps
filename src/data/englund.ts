import type { CourseSource } from '../lib/types';

export const englund: CourseSource = {
  id: 'englund',
  name: 'Englund Gambit',
  side: 'b',
  role: 'attack',
  eco: 'A40 · Englund Gambit (1.d4 e5)',
  tagline: 'Answer 1.d4 with 1...e5!? and set a queen trap that ends in mate on c1.',
  bulletValue: 3,
  soundness: 'dubious',
  verdict:
    'Objectively bad: White can keep the pawn and the engine gives a clear plus. It is here because the 4.Bf4 Qb4+ trap catches so many 1.d4 players, and because a 1.d4 player at bullet rarely expects 1...e5. Use it as a surprise, not as your main defence.',
  why: [
    'It turns a slow 1.d4 game into a tactical one on move one.',
    'The most natural way to defend e5 (4.Bf4) walks into ...Qb4+ and a famous mate on c1.',
    'Even when White plays well, Black gets quick development and open lines for the pawn.',
  ],
  ideas: [
    '...Nc6 and ...Qe7 pile up on e5 and set the ...Qb4+ fork.',
    'After ...Qxb2, ...Bb4 pins the c3 piece and the queen threatens ...Qc1#.',
    'If White plays 4.Qd5, hit back with ...f6 and open the f-file.',
  ],
  watchOut: [
    'After 6.Nc3! the queen on b2 is in danger. Play ...Bb4 and get it out via a3 and a5.',
    'Don’t play the Englund in longer games: a prepared opponent is simply better.',
  ],
  related: ['beat-englund', 'stafford'],
  lines: [
    {
      id: 'qc1-mate',
      name: 'Trap: 4.Bf4 Qb4+ 5.Bd2 Qxb2 6.Bc3? Bb4! and Qc1#',
      kind: 'trap',
      summary: 'Grab b2, then pin the bishop and mate on c1.',
      moves: `1.d4 e5!? {The Englund Gambit.}
        2.dxe5 Nc6 3.Nf3 Qe7! {Attack e5 and set the trap.}
        4.Bf4 {Defends e5. Natural, and exactly what you want.}
        4...Qb4+! {Fork: check, and the b2 pawn hangs.}
        5.Bd2 Qxb2 6.Bc3? {Attacks the queen. It looks strong and it loses.}
        6...Bb4! {Pin: the bishop on c3 cannot take the queen.}
        7.Qd2 Bxc3 8.Qxc3 Qc1# {The queen left the back rank, and c1 is unguarded.}`,
    },
    {
      id: 'nc3',
      name: '6.Nc3! Bb4 7.Rb1 Qa3 8.Rb3 Qa5',
      kind: 'main',
      summary: 'The right defence for White. Get the queen out of the trap and keep developing.',
      moves: `1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7 4.Bf4 Qb4+ 5.Bd2 Qxb2
        6.Nc3! {Develops and prepares Rb1 to trap the queen.}
        6...Bb4 {Pin the knight first.}
        7.Rb1 Qa3 8.Rb3 Qa5 {The queen escapes to a5 and keeps the pin. Objectively White is much better (engine about +2.5), but your queen is out of the trap and the position stays tricky.}`,
    },
    {
      id: 'qd5',
      name: '4.Qd5 f6! 5.exf6 Nxf6',
      kind: 'main',
      summary: 'White defends e5 with the queen. Strike at it with ...f6 and develop with tempo.',
      moves: `1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7
        4.Qd5 {Defends e5 and keeps the pawn.}
        4...f6! {Strike at e5 and open the f-file.}
        5.exf6 Nxf6 {Develops with tempo on the queen.}
        6.Qb3 d5 {Big centre and fast development for the pawn.}`,
    },
    {
      id: 'nc3-4',
      name: '4.Nc3 Nxe5 5.Nd5 Nxf3+! 6.gxf3 Qd8',
      kind: 'main',
      summary: 'White gives the pawn back for development. Trade knights with check first, then retreat the queen.',
      moves: `1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7
        4.Nc3 Nxe5 {Material is level again.}
        5.Nd5 {Hits your queen and c7.}
        5...Nxf3+! {Trade first, with check. Retreating at once with 5...Qd8?? drops the e5 knight to Nxe5.}
        6.gxf3 Qd8 {Now the queen can step back safely.}
        7.e4 c6 {Kick the d5 knight. White has the centre and the bishops (engine about +1), but material is level.}`,
    },
  ],
};
