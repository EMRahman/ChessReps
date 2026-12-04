import type { CourseSource } from '../lib/types';

export const beatDanish: CourseSource = {
  id: 'beat-danish',
  name: 'Beat the Danish: 3...d5!',
  side: 'b',
  role: 'defence',
  eco: 'C21 · Danish Gambit Declined',
  tagline: 'Don’t take the second pawn. Strike in the centre with 3...d5 and the gambit is gone.',
  bulletValue: 4,
  soundness: 'sound',
  verdict:
    '3...d5! gives the pawn back at once and reaches a level game (engine about 0.0) where White’s bishops have nothing to aim at. Simple to learn, hard to go wrong with, and it avoids every Danish trap.',
  why: [
    'White wants open diagonals to f7 and g7. 3...d5 closes them before they exist.',
    'You develop with tempo: ...Qxd5 hits d4, ...Nc6 hits it again, ...Bb4+ and ...Bg4 pin.',
    'White ends up with an isolated d-pawn and nothing to attack: a long game you can’t lose to a trap.',
  ],
  ideas: [
    'After 4.exd5 Qxd5 5.cxd4, hit d4: ...Nc6, ...Bg4, ...Bb4+.',
    'Trade pieces: every trade makes the isolated d-pawn weaker.',
    'Your queen on d5 is safe. If White plays Nc3 before Nf3, take on d4: the pawn has only one defender left.',
  ],
  watchOut: [
    'If you accept with 3...dxc3 4.Bc4 cxb2 5.Bxb2, play 5...d5!. The natural ...Bb4+ and ...Nxe4 run into a mating attack.',
    'Count the defenders before you take on d4. Once White’s knight is on f3, ...Qxd4?? just loses the queen.',
  ],
  related: ['danish-gambit'],
  lines: [
    {
      id: 'nf3',
      name: 'Main line: 4.exd5 Qxd5 5.cxd4 Nc6 6.Nf3 Bg4',
      kind: 'main',
      summary: 'Pressure on d4, pins on f3 and c3, and a queen on c4 that stops White castling.',
      moves: `1.e4 e5 2.d4 exd4 3.c3
        3...d5! {Strike back in the centre instead of taking a second pawn.}
        4.exd5 Qxd5 {Your queen is safe in the middle: nothing can hit it with tempo yet.}
        5.cxd4 Nc6 {Hits d4.}
        6.Nf3 Bg4 {Pins the knight that defends d4.}
        7.Be2 Bb4+ 8.Nc3 Bxf3 9.Bxf3 Qc4 {Stops White castling and keeps d4 under fire. Engine: level.}`,
    },
    {
      id: 'nc3',
      name: 'Trap: 6.Nc3? Qxd4! 7.Be3 Qxd1+',
      kind: 'trap',
      summary: 'Nc3 hits your queen but leaves d4 with only one defender. Take it, trade queens and keep the extra pawn.',
      moves: `1.e4 e5 2.d4 exd4 3.c3 d5 4.exd5 Qxd5 5.cxd4 Nc6
        6.Nc3? {Hits the queen, but now d4 is defended only by White's queen.}
        6...Qxd4! {Take it. 7.Nb5? looks dangerous but fails to 7...Qxd1+ 8.Kxd1 Bg4+.}
        7.Be3 Qxd1+ 8.Rxd1 Bd7 {Develop and castle long. You are a clean pawn up in the endgame. Engine: about −1.2.}`,
    },
    {
      id: 'cxd4',
      name: '4.cxd4 dxe4',
      kind: 'main',
      summary: 'White takes back on d4 instead. Take e4 and you are simply a pawn up.',
      moves: `1.e4 e5 2.d4 exd4 3.c3 d5
        4.cxd4 dxe4 {You are a clean pawn up and the position is closed.}
        5.Nc3 Nf6 {Develop and guard e4. White's attack has nothing to hit.}`,
    },
    {
      id: 'why-not-take',
      name: 'Why not take everything? The ...Nxe4 trap',
      kind: 'watch',
      summary: 'Watch how quickly the greedy line goes wrong. This is why you play 3...d5.',
      moves: `1.e4 e5 2.d4 exd4 3.c3 dxc3 4.Bc4 cxb2 5.Bxb2 Bb4+ 6.Nc3 Nf6 7.Ne2
        7...Nxe4? {One pawn too many.}
        8.O-O Nxc3 9.Nxc3 Bxc3 10.Bxc3 O-O 11.Qg4 {Qxg7# is threatened and there is no good defence.}`,
    },
  ],
};
