import type { CourseSource } from '../lib/types';

export const stafford: CourseSource = {
  id: 'stafford',
  name: 'Stafford Gambit',
  side: 'b',
  role: 'attack',
  eco: 'C42 · Petrov, Stafford Gambit',
  tagline: 'Turn the Petrov into a trap factory: give a pawn on move three and aim every piece at f2.',
  bulletValue: 5,
  soundness: 'dubious',
  verdict:
    'Unsound: with calm moves (5.d3, Be2, c3, d4) White keeps an extra pawn and the engine gives +2 or more (about +3.7 at the end of the main line). But the traps are some of the deadliest in bullet. Bg5, e5 and an early O-O all run into mate or a lost queen, and they are exactly the moves White wants to play.',
  why: [
    'Your pieces fly out: ...Bc5, ...Ng4, ...Qh4 and ...h5 all aim at f2 and h2.',
    'White’s most natural developing moves (Bg5, e5, Nc3 with Bc4, O-O) each have a trap behind them.',
    'Most players have only seen it in short videos. They know it is “bad” but not why.',
  ],
  ideas: [
    '...Bc5 and ...Ng4 hit f2. ...Qh4, ...Qd6 and ...h5 add h2 and the h-file.',
    'If White pins your knight with Bg5, ignore it: ...Nxe4! and ...Bxf2+.',
    'If White kicks the knight with e5, go to e4 and answer d3 with ...Bc5!.',
    'If White castles early, ...Ng4 and ...Qh4 or ...Qd6 hit h2 at once.',
  ],
  watchOut: [
    'Against 5.d3 Bc5 6.Be2 h5 7.c3 there is no trap: White keeps the pawn. Keep developing and hope for a slip.',
    'Don’t take on e4 with your knight unless it wins something concrete. Otherwise you are just two pawns down.',
  ],
  related: ['beat-stafford', 'traxler'],
  lines: [
    {
      id: 'bg5-mate',
      name: 'Trap: 5.d3 Bc5 6.Bg5? Nxe4! and mate',
      kind: 'trap',
      summary: 'The pin is fake. Give the queen, then mate with two bishops and a knight.',
      moves: `1.e4 e5 2.Nf3 Nf6 3.Nxe5
        3...Nc6!? {The Stafford: offer the e-pawn.}
        4.Nxc6 dxc6 {Open lines for the queen and the c8 bishop.}
        5.d3 Bc5 {Aim at f2.}
        6.Bg5? {Pins the knight. Natural, and a disaster.}
        6...Nxe4! {The pin is fake.}
        7.Bxd8 Bxf2+ 8.Ke2 Bg4# {Mate with two bishops and a knight.}`,
    },
    {
      id: 'e5-trap',
      name: 'Trap: 5.e5?! Ne4 6.d3? Bc5! 7.dxe4?? Bxf2+',
      kind: 'trap',
      summary: 'The knight on e4 looks trapped. Ignore it, hit f2, and win the queen.',
      moves: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6 4.Nxc6 dxc6
        5.e5?! {Kicks the knight, but it loosens White's position. 5.d3 is better.}
        5...Ne4!? {Sets the trap. 5...Nd5 is objectively better, but this is the Stafford.}
        6.d3? {Hits the knight, which looks trapped. Already a big mistake: 6.d4! keeps White clearly better.}
        6...Bc5! {Ignore the knight and hit f2. White is now lost.}
        7.dxe4?? Bxf2+ 8.Ke2 Bg4+! {Deflects the king.}
        9.Kxf2 Qxd1 {The queen falls. Engine: about −8.}`,
    },
    {
      id: 'nc3-bc4',
      name: 'Trap: 5.Nc3 Bc5 6.Bc4? Ng4! 7.O-O?? Qh4!',
      kind: 'trap',
      summary: 'Castling into the attack. ...Qh4 and ...Nxf2 win material at once.',
      moves: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6 4.Nxc6 dxc6
        5.Nc3 Bc5 6.Bc4? {Natural, but it leaves f2 too weak. 6.h3, stopping ...Ng4, was needed.}
        6...Ng4! {f2 is attacked twice. Black is already slightly better.}
        7.O-O?? {Castling into the attack. 7.Qf3 was the only good defence.}
        7...Qh4! {Threatens ...Qxh2#.}
        8.h3 Nxf2 {Now ...Nxh3+ with double check, or ...Nxd1+, wins. Engine: about −5.5.}`,
    },
    {
      id: 'h3-qd6',
      name: 'Trap: 6.Be2 h5 7.O-O? Ng4 8.h3? Qd6! 9.hxg4??',
      kind: 'trap',
      summary: 'Kicking the knight opens the h-file. ...Qd6 and ...Qh2# follow.',
      moves: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6 4.Nxc6 dxc6 5.d3 Bc5
        6.Be2 h5!? {The Stafford's main idea: ...Ng4 next, and if the knight is taken the h-file opens. Risky, but it sets the trap.}
        7.O-O? {Castling into it. 7.c3! was the safe move.}
        7...Ng4 8.h3? Qd6! {Threatens ...Qh2#.}
        9.hxg4?? {Taking the knight opens the h-file. Only 9.e5! holds.}
        9...hxg4 {The rook joins on the h-file. ...Qh2# is still coming.}
        10.g3 Qxg3# {The f2 pawn is pinned by the c5 bishop, so it cannot take.}`,
    },
    {
      id: 'be2-c3',
      name: 'Main line: 6.Be2 h5 7.c3 Ng4 8.d4 Bd6',
      kind: 'main',
      summary: 'White plays the safest set-up. Keep pieces on and aim at the kingside.',
      moves: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6 4.Nxc6 dxc6 5.d3 Bc5 6.Be2 h5
        7.c3 {The safest plan: d4 next, hitting the bishop.}
        7...Ng4 8.d4 Bd6 {Keep the bishop aimed at h2. Objectively White is close to winning (engine about +3.7). Your chance is that every black piece points at the king, and one careless white move is enough.}`,
    },
    {
      id: 'nf3-retreat',
      name: '4.Nf3 Nxe4 5.Qe2 Qe7',
      kind: 'main',
      summary: 'If White retreats the knight, win the pawn back and reach a level game.',
      moves: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6
        4.Nf3? {Retreating gives the pawn straight back.}
        4...Nxe4 {Win the pawn back.}
        5.Qe2 Qe7 {Defends the pinned knight.}
        6.d3 Nf6 7.Qxe7+ Bxe7 {Queens are off and material is level. A normal, equal game.}`,
    },
  ],
};
