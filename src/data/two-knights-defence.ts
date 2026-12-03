import type { CourseSource } from '../lib/types';

export const twoKnightsDefence: CourseSource = {
  id: 'two-knights-defence',
  name: 'Two Knights: Beat the Fried Liver',
  side: 'b',
  role: 'defence',
  eco: 'C58–C59 · Two Knights, 4.Ng5 d5 5.exd5 Na5',
  tagline: 'The Fried Liver only works if you recapture with the knight. Play 5...Na5! and the attacker is the one in trouble.',
  bulletValue: 5,
  soundness: 'sound',
  verdict:
    '5...Na5! is the main line for a reason. Black gives a pawn but gets a lead in development, a strong e4 pawn, and often the bishop pair after ...Nxc4. White’s knight on g5 has to go back. The engine gives about 0.0. Compare 5...Nxd5? 6.Nxf7!, where Black has to defend for their life.',
  why: [
    'It avoids the Fried Liver completely: no Nxf7, no king walk.',
    'Every black move comes with tempo: ...Na5 hits c4, ...h6 hits g5, ...e4 hits f3.',
    'White’s extra pawn gets traded off or left weak, and Black’s pieces are faster.',
  ],
  ideas: [
    '...Na5 first, then ...c6 to open lines, ...h6 to kick the knight and ...e4 to gain space.',
    'Your bishops go to d6 and c5, aimed at White’s king. Castle quickly.',
    'If White keeps the bishop with Be2, the e4 pawn cramps White’s kingside.',
  ],
  watchOut: [
    'Never recapture 5...Nxd5 against 4.Ng5: 6.Nxf7! (the Fried Liver) is terrible to face at one minute.',
    'After 6.Bb5+ block with 6...c6, not 6...Bd7. You want the c-pawn to open lines.',
  ],
  related: ['fried-liver', 'traxler'],
  lines: [
    {
      id: 'be2',
      name: 'Main line: 6.Bb5+ c6 7.dxc6 bxc6 8.Be2 h6',
      kind: 'main',
      summary: 'The most common line. Kick the knight, push ...e4 and develop with tempo.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6
        4.Ng5 {Attacks f7 twice.}
        4...d5 {Block the bishop.}
        5.exd5 Na5! {Hit the bishop. Don't take back on d5.}
        6.Bb5+ c6 {Gain time: the pawn on d5 will be swapped off.}
        7.dxc6 bxc6 {Open lines for your pieces.}
        8.Be2 h6 {Kick the knight.}
        9.Nf3 e4 {Space and tempo.}
        10.Ne5 Bd6 11.d4 exd3 12.Nxd3 O-O {Castle. You are a pawn down with excellent development. Engine: about level.}`,
    },
    {
      id: 'qf3',
      name: '8.Qf3 Rb8!',
      kind: 'main',
      summary: 'White pins the c6 pawn against the rook. Step the rook aside and the bishop on b5 is in trouble.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Na5 6.Bb5+ c6 7.dxc6 bxc6
        8.Qf3 {Pins c6 against the a8 rook.}
        8...Rb8! {Unpins: now ...cxb5 is a real threat.}
        9.Be2 Be7 {Develop and castle. ...h6 can wait.}
        10.Nc3 O-O {Castled, with every piece ready, for one pawn. Engine: level.}`,
    },
    {
      id: 'd3',
      name: 'Morphy’s 6.d3 h6 7.Nf3 e4',
      kind: 'main',
      summary: 'White keeps the d5 pawn with d3. Kick the knight, push ...e4 and take the bishop.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Na5
        6.d3 {Protects the bishop and keeps the d5 pawn.}
        6...h6 7.Nf3 e4 {Kick the knight again.}
        8.Qe2 Nxc4 9.dxc4 Bc5 {You have the bishop pair and fast development for the pawn.}`,
    },
    {
      id: 'bd3',
      name: '8.Bd3 Nd5',
      kind: 'main',
      summary: 'The bishop retreats to d3. Centralise the knight and aim for ...Nf4.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Na5 6.Bb5+ c6 7.dxc6 bxc6
        8.Bd3 {Keeps an eye on e4.}
        8...Nd5 {The knight heads for f4, hitting the d3 bishop and g2. ...h6 and ...Be7 follow.}`,
    },
    {
      id: 'why-not-nxd5',
      name: 'Why not 5...Nxd5? The Fried Liver',
      kind: 'watch',
      summary: 'Watch what happens after the natural recapture. This is why you play 5...Na5.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5
        5...Nxd5? {The natural recapture. The knight will be pinned.}
        6.Nxf7! Kxf7 7.Qf3+ {Check, and the queen hits d5.}
        7...Ke6 8.Nc3 {Black is a piece up, but the king is on e6 and the d5 knight is pinned. Very hard to defend at one minute.}`,
    },
  ],
};
