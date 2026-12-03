import type { CourseSource } from '../lib/types';

export const kingsIndian: CourseSource = {
  id: 'kings-indian',
  name: 'King’s Indian Set-up vs 1.d4',
  side: 'b',
  role: 'defence',
  eco: 'E60–E99 · King’s Indian Defence',
  tagline: 'One set-up against everything: ...Nf6, ...g6, ...Bg7, ...O-O, ...d6, ...e5. Play the first moves in two seconds and attack the king.',
  bulletValue: 4,
  soundness: 'sound',
  verdict:
    'A main-line defence played by world champions (Fischer, Kasparov). The engine gives White a small edge, which is normal for any sound defence. Its real value in bullet: the same moves work against the London, the Colle and the fianchetto, so you never get surprised.',
  why: [
    'The first five moves are the same against almost anything White does, so you save clock.',
    'The plan is simple and aggressive: ...e5, then ...f5 and a kingside pawn storm.',
    'Positions get blocked, and in a blocked position the player with the plan wins the time battle.',
  ],
  ideas: [
    'Set-up first: ...Nf6, ...g6, ...Bg7, ...O-O, ...d6, then ...e5.',
    'If White closes the centre with d5, your knight goes back (...Ne7, ...Nd7 or ...Nh5) and the f-pawn goes forward.',
    'If White trades on e5 and d8, the endgame is level: ...Re8 and ...Nbd7 cover everything.',
  ],
  watchOut: [
    'Don’t push ...e5 when d4xe5 wins a pawn. Prepare it with ...Nbd7 or ...Nc6 first.',
    'Against an early Bg5 or h4-h5 attack, keep the king safe before you push the kingside pawns.',
  ],
  related: ['wayward-queen', 'two-knights-defence'],
  lines: [
    {
      id: 'classical',
      name: 'Classical: 7.O-O Nc6 8.d5 Ne7',
      kind: 'main',
      summary: 'The main line. White closes the centre; you reroute the knights and prepare ...f5.',
      moves: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2
        6...e5 {Strike at the centre.}
        7.O-O Nc6 {Hit d4 again.}
        8.d5 Ne7 {The knight heads for the kingside.}
        9.Ne1 Nd7 {Clears the f-pawn: ...f5 and a kingside attack follow. The classic King's Indian plan.}`,
    },
    {
      id: 'exchange',
      name: 'Exchange: 7.dxe5 dxe5 8.Qxd8 Rxd8',
      kind: 'main',
      summary: 'White trades queens early. The endgame is level; unpin and develop.',
      moves: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5
        7.dxe5 dxe5 8.Qxd8 Rxd8 9.Bg5 {Pins the f6 knight against the rook.}
        9...Re8 {Unpin. ...Nbd7 and ...c6 follow, and the position is level.}`,
    },
    {
      id: 'samisch',
      name: 'Sämisch: 5.f3 O-O 6.Be3 e5 7.d5 Nh5',
      kind: 'main',
      summary: 'White builds a wall with f3. Strike with ...e5 and get the knight to h5, ready for ...f5.',
      moves: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6
        5.f3 {The Sämisch: a pawn wall on e4 and f3.}
        5...O-O 6.Be3 e5 {Strike at the centre anyway.}
        7.d5 Nh5 {Eyes f4 and prepares ...f5.}`,
    },
    {
      id: 'london',
      name: 'Against the London: 2.Bf4 g6',
      kind: 'main',
      summary: 'Same set-up, then ...e5 with the knight on d7 supporting it.',
      moves: `1.d4 Nf6
        2.Bf4 g6 {Same set-up against the London.}
        3.e3 Bg7 4.Nf3 d6 5.Be2 O-O 6.O-O Nbd7 {Prepares ...e5.}
        7.h3 e5 {Hits d4 and the f4 bishop. White keeps a small edge (engine about +0.5), but you have a clear plan.}`,
    },
    {
      id: 'fianchetto',
      name: 'Against the fianchetto: ...Nc6 and ...a6',
      kind: 'main',
      summary: 'White plays g3 and Bg2. Use the Panno plan: ...Nc6, ...a6 and ...Rb8 for queenside play.',
      moves: `1.d4 Nf6
        2.Nf3 g6 3.g3 Bg7 4.Bg2 O-O 5.O-O d6 {The usual set-up. Nothing changes.}
        6.c4 Nc6 7.Nc3 a6 {The Panno plan: ...Rb8 and ...b5 next.}`,
    },
  ],
};
