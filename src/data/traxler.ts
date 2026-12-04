import type { CourseSource } from '../lib/types';

export const traxler: CourseSource = {
  id: 'traxler',
  name: 'Traxler Counter-Attack',
  side: 'b',
  role: 'attack',
  eco: 'C57 · Two Knights, Traxler (Wilkes-Barre)',
  tagline: 'Ignore the Fried Liver, sacrifice on f2 and hunt the white king. The sharpest answer to 4.Ng5.',
  bulletValue: 5,
  soundness: 'dubious',
  verdict:
    'Objectively dubious: 5.Bxf7+! Ke7 6.Bd5 leaves White about a pawn better (+1). But the natural 5.Nxf7 is a fair fight (0.0 with perfect play), and after 6...Nxe4+ most white king moves lose quickly. Only 7.Kg1 (or 7.Ke3 followed by the precise 10.Kf3) holds. In a one-minute game that is a huge practical weapon.',
  why: [
    'White players expecting a Fried Liver get a king hunt instead, on their side of the board.',
    'Every black move is a check or a direct threat, so White never gets time to consolidate.',
    'The only safe paths for White are narrow and hard to find with seconds on the clock.',
  ],
  ideas: [
    '...Bxf2+ and ...Nxe4+ drag the king into the open.',
    '...Qh4 threatens ...Qf2#; ...Nxg3 and ...Qd4+ keep the checks coming.',
    'After ...Rf8 the f7 knight is pinned against the king, and Black wins it back.',
  ],
  watchOut: [
    'Against 5.Bxf7+! there is no attack: play ...Ke7, ...d6 and ...Rf8, and accept a slightly worse game.',
    'Don’t play the Traxler against 4.d3 or 4.Nc3: it only works after 4.Ng5.',
  ],
  related: ['fried-liver', 'two-knights-defence'],
  lines: [
    {
      id: 'kg1',
      name: 'Main line: 7.Kg1 Qh4 8.g3 Nxg3',
      kind: 'main',
      summary: 'White’s best defence. Keep sacrificing and the game ends level, often with a perpetual.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5
        4...Bc5!? {The Traxler: leave f7 hanging and hit f2 instead.}
        5.Nxf7 {Forks queen and rook.}
        5...Bxf2+! {Drag the king out first.}
        6.Kxf2 Nxe4+ {Check, and the knight joins the attack.}
        7.Kg1 {The safest square.}
        7...Qh4! {Threatens ...Qf2#.}
        8.g3 Nxg3! {Another sacrifice: the h-pawn has to take it.}
        9.hxg3 Qxg3+ 10.Kf1 Rf8! {The f7 knight is pinned to the king. Engine: level. White must find only-moves to hold.}`,
    },
    {
      id: 'ke3',
      name: 'Trap: 7.Ke3 Qh4 8.g3 Nxg3 9.hxg3 Qd4+ 10.Ke2?',
      kind: 'trap',
      summary: 'The engine’s 7.Ke3 needs the only move 10.Kf3. The natural 10.Ke2 drops the bishop and the game.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 Bc5 5.Nxf7 Bxf2+ 6.Kxf2 Nxe4+
        7.Ke3 {The engine's choice, but very hard to play.}
        7...Qh4! 8.g3 Nxg3! 9.hxg3 Qd4+! {Check from the centre.}
        10.Ke2? {Natural, and losing. Only 10.Kf3! holds.}
        10...Qxc4+ {The bishop falls with check, and the f7 knight is next. Engine: about −6.6.}`,
    },
    {
      id: 'ke2',
      name: 'Trap: 7.Ke2? Nd4+ 8.Kd3 Nf2+',
      kind: 'trap',
      summary: 'The king walks into knight forks. Two checks later the queen is gone.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 Bc5 5.Nxf7 Bxf2+ 6.Kxf2 Nxe4+
        7.Ke2? {Looks safe, and loses.}
        7...Nd4+ {The other knight jumps in with check.}
        8.Kd3 Nf2+! {A fork: king and queen.}
        9.Kc3 Nxd1+ {The queen is gone. Engine: about −8.}`,
    },
    {
      id: 'kf1',
      name: '6.Kf1 Qe7 7.Nxh8 d5',
      kind: 'main',
      summary: 'White declines the bishop. Save the queen, give the rook and open lines with ...d5.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 Bc5 5.Nxf7 Bxf2+
        6.Kf1 {Declines the bishop. White threatens Nxd8 and Nxh8.}
        6...Qe7! {Saves the queen and lines up on the e-file.}
        7.Nxh8 d5! {Give the rook: the knight on h8 is trapped, and the c8 bishop and queen join in.}
        8.exd5 Nd4 {Threatens ...Bg4 and ...Nxd5. Engine: level, and much easier for Black to play.}`,
    },
    {
      id: 'qf1',
      name: 'Trap: 7.Kg1 Qh4 8.Qf1? Rf8!',
      kind: 'trap',
      summary: 'Covering f2 with the queen blocks the king. Pin the f7 knight and win it.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 Bc5 5.Nxf7 Bxf2+ 6.Kxf2 Nxe4+ 7.Kg1 Qh4
        8.Qf1? {Covers f2, but the queen blocks the king's escape and the f-file.}
        8...Rf8! {The f7 knight is pinned against the queen and will fall. Engine: −1.9.}`,
    },
    {
      id: 'bxf7',
      name: 'The refutation: 5.Bxf7+! Ke7 6.Bd5',
      kind: 'main',
      summary: 'White takes with the bishop and keeps a pawn. Develop and accept a slightly worse game.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 Bc5
        5.Bxf7+ {The best answer: White keeps a pawn with check, so there is no ...Bxf2+.}
        5...Ke7 6.Bd5 d6 {Free the c8 bishop.}
        7.c3 Rf8 {The rook takes the open f-file, aiming at f2. White is about +1, but Black has open lines.}`,
    },
  ],
};
