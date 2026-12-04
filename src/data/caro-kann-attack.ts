import type { CourseSource } from '../lib/types';

export const caroKannAttack: CourseSource = {
  id: 'caro-kann-attack',
  name: 'Caro-Kann Main Line with the 5.Qe2 Trap',
  side: 'w',
  role: 'attack',
  eco: 'B10–B19 · Caro-Kann, 3.Nc3 dxe4 4.Nxe4',
  tagline: 'One quiet queen move sets up a smothered mate that catches Caro-Kann players every day.',
  bulletValue: 4,
  soundness: 'sound',
  verdict:
    '3.Nc3 dxe4 4.Nxe4 is the main line and fully sound. Against 4...Nd7, 5.Qe2 is a little less ambitious than 5.Bd3 or 5.Ng5 (the engine gives about +0.3 instead of +0.5), but it sets the most famous trap in the Caro-Kann: 5...Ngf6?? 6.Nd6#.',
  why: [
    'The Caro-Kann is one of the most popular defences at every level, so you will face it a lot.',
    '5.Qe2 costs almost nothing, and the most natural move (5...Ngf6) gets mated at once.',
    'Against the other main moves you get simple positions with more space and a better pawn structure.',
  ],
  ideas: [
    'After ...Nd7, Qe2 pins the e7 pawn to the king, so the d6 square is no longer covered.',
    'Against 4...Bf5, chase the bishop with Ng3, h4 and h5, then trade it with Bd3.',
    'Against 4...Nf6, trade on f6. Both ...exf6 and ...gxf6 damage Black’s pawns. Castle and use your healthy majority.',
  ],
  watchOut: [
    'Qe2 is only for the ...Nd7 line. Against 4...Bf5 or 4...Nf6 it just blocks your bishop.',
    'After 5...Ndf6 the trap is gone: develop normally (6.Nf3) and accept a level game.',
  ],
  related: ['smith-morra', 'fried-liver'],
  lines: [
    {
      id: 'smothered',
      name: 'Trap: 5.Qe2 Ngf6?? 6.Nd6#',
      kind: 'trap',
      summary: 'With the e7 pawn pinned, the knight jumps to d6 and it’s mate.',
      moves: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4
        4...Nd7 {Black prepares ...Ngf6 to trade knights.}
        5.Qe2! {The trap is set: the e7 pawn is now pinned to the king.}
        5...Ngf6?? {The usual move in this line, and it loses at once.}
        6.Nd6# {Smothered mate. The pinned e7 pawn cannot take, and Black's own pieces block every escape square.}`,
    },
    {
      id: 'ndf6',
      name: 'Safe reply: 5...Ndf6 6.Nf3',
      kind: 'main',
      summary: 'The right knight goes to f6. Just develop.',
      moves: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Qe2
        5...Ndf6 {The correct knight. The king can now step to d7, so Nd6+ is no longer mate, and your e4 knight is attacked.}
        6.Nf3 {Just develop. If 6...Nxe4 7.Qxe4 your queen is active; otherwise Nxf6+ and Bd3 or g3 and Bg2. Engine: about +0.3.}`,
    },
    {
      id: 'bf5',
      name: 'Classical: 4...Bf5 5.Ng3 Bg6 6.h4',
      kind: 'main',
      summary: 'Chase the bishop with your h-pawn and trade it off. Easy space.',
      moves: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4
        4...Bf5 {The Classical Caro-Kann.}
        5.Ng3 {Hit the bishop with tempo.}
        5...Bg6 6.h4 {Threatens h5, trapping the bishop.}
        6...h6 7.Nf3 Nd7 8.h5 {Fixes the bishop on h7, where it will be traded.}
        8...Bh7 9.Bd3 Bxd3 10.Qxd3 {More space and better development. Engine: about +0.3.}`,
    },
    {
      id: 'nf6-exf6',
      name: '4...Nf6 5.Nxf6+ exf6',
      kind: 'main',
      summary: 'Black recaptures towards the centre. Play c3, Bd3, Qc2 and aim at h7.',
      moves: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4
        4...Nf6 5.Nxf6+ {Trade, and Black's pawns get damaged.}
        5...exf6 {Quick development, but a crippled kingside majority.}
        6.c3 Bd6 7.Bd3 O-O 8.Qc2 {Queen and bishop aim at h7. Next Ne2 and Be3. Engine: about +0.4.}`,
    },
    {
      id: 'nf6-gxf6',
      name: '4...Nf6 5.Nxf6+ gxf6',
      kind: 'main',
      summary: 'Black opens the g-file. Develop calmly: Black’s king has no safe home.',
      moves: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Nxf6+
        5...gxf6 {The pawns are wrecked but the g-file opens for Black's rook.}
        6.c3 Bf5 7.Nf3 {Calm development. Black's king has no safe home. Engine: about +0.8.}`,
    },
  ],
};
