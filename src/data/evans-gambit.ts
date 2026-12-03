import type { CourseSource } from '../lib/types';

export const evansGambit: CourseSource = {
  id: 'evans-gambit',
  name: 'Evans Gambit',
  side: 'w',
  role: 'attack',
  eco: 'C51–C52 · Italian, 4.b4',
  tagline: 'Give the b-pawn, gain three tempi, and aim everything at f7 before Black has castled.',
  bulletValue: 4,
  soundness: 'sound',
  verdict:
    'Engine-approved: after 4.b4 Bxb4 5.c3 the position is level (about 0.0). White gets a big centre and fast development for one pawn, and Black has to find several precise moves in a row. That is exactly what people cannot do at one minute a side.',
  why: [
    'Every move comes with tempo: c3 hits the bishop, d4 hits e5, Qb3 hits f7, Ba3 stops castling.',
    'One plan works against almost everything: c3, d4, O-O, then Qb3 or Ba3.',
    'The greedy replies (taking on d4 and c3) open lines towards Black’s own king.',
    'Most 3...Bc5 players have never faced 4.b4 and burn clock in the first five moves.',
  ],
  ideas: [
    'After 5...Ba5: d4 and O-O. Do not rush to take back on d4.',
    'Qb3 hits f7 and forces awkward defences like ...Qf6 or ...Qd7.',
    'Ba3 stops Black from castling kingside. Keep the king in the centre and open lines.',
    'If Black declines with 4...Bb6, a4 gains queenside space and you have lost nothing.',
  ],
  watchOut: [
    'After 6...exd4, castle first. 7.cxd4 allows ...Bb4+ and the trade of your best attacking bishop.',
    'You are a pawn down. If the queens come off without compensation, you are just worse. Keep pieces on and keep making threats.',
  ],
  related: ['fried-liver', 'italian-traps'],
  lines: [
    {
      id: 'ba5-nge7',
      name: 'Main line: 5...Ba5 6.d4 exd4 7.O-O Nge7',
      kind: 'main',
      summary: 'The standard set-up: castle, take back on d4, and stop Black castling with Ba3.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5
        4.b4 {The Evans Gambit. If the bishop takes, c3 and d4 come with tempo.}
        4...Bxb4 5.c3 {Hits the bishop: the first free tempo.}
        5...Ba5 {The most popular retreat.}
        6.d4 {Build the centre at once.}
        6...exd4 7.O-O {Castle before taking back. Your lead in development matters more than one pawn.}
        7...Nge7 {Solid: Black prepares ...d5 to give the pawn back.}
        8.cxd4 d5 9.exd5 Nxd5
        10.Ba3! {The bishop covers f8, so Black cannot castle. Next Qb3, Nbd2 and Re1 against the king in the middle. Engine: level, but only Black can go wrong.}`,
    },
    {
      id: 'dxc3',
      name: 'Greedy: 7...dxc3 8.Qb3!',
      kind: 'main',
      summary: 'Black grabs a second pawn. Go straight for f7 and develop with gain of time.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4 Bxb4 5.c3 Ba5 6.d4 exd4 7.O-O
        7...dxc3?! {A second pawn, and Black falls further behind in development. The engine prefers 7...Nf6 or 7...Nge7.}
        8.Qb3! {Straight at f7.}
        8...Qf6 {The only good way to hold f7.}
        9.e5! {Kick the queen away from f7.}
        9...Qg6 10.Nxc3 {Win a pawn back with development. Nd5 and Nb5 are in the air.}
        10...Nge7 11.Ba3 {Every piece is in play. 11...O-O? 12.Rad1 is already about +0.9; Black must find 11...Rb8. Two pawns down and the engine says level.}`,
    },
    {
      id: 'd6-qb3',
      name: 'Lasker idea: 6...d6 7.Qb3',
      kind: 'main',
      summary: 'Black holds e5 instead of taking. Hit f7 and b7 and keep developing.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4 Bxb4 5.c3 Ba5 6.d4
        6...d6 {The best defence: hold e5 and keep the position closed.}
        7.Qb3! {Hits f7 (and b7 behind it).}
        7...Qd7 {The best way to cover f7.}
        8.O-O {Castle and keep your options: dxe5, Nbd2, Rd1. Level, and your moves are easier to find.}`,
    },
    {
      id: 'bc5',
      name: '5...Bc5 6.d4 exd4 7.O-O',
      kind: 'main',
      summary: 'The bishop goes back to c5. Same plan: castle, retake on d4, Nc3.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4 Bxb4 5.c3
        5...Bc5 {Back to c5, where d4 will hit it again.}
        6.d4 exd4 7.O-O {Castle first, again.}
        7...d6 8.cxd4 Bb6 9.Nc3 {The ideal centre: pawns on e4 and d4, pieces ready for e5 or d5. Black is a pawn up but cramped. Engine: about +0.3.}`,
    },
    {
      id: 'be7',
      name: '5...Be7 6.d4 Na5 7.Be2',
      kind: 'main',
      summary: 'The careful retreat. Keep your bishop, push e5 and chase Black’s pieces with the queen.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4 Bxb4 5.c3
        5...Be7 {The safest retreat.}
        6.d4 Na5 {Hits your bishop: Black wants to trade it off.}
        7.Be2 {Keep it. The bishop is worth more than tempo here.}
        7...exd4 8.Qxd4 Nf6 9.e5 {Kick the knight and grab space.}
        9...Nc6 10.Qh4 Nd5 11.Qg3 {The queen eyes g7 and Black's kingside is weak.}
        11...g6 12.O-O {Kasparov beat Anand with this line in 1995. Rd1, c4 and Bh6 come next.}`,
    },
    {
      id: 'declined',
      name: 'Declined: 4...Bb6 5.a4',
      kind: 'main',
      summary: 'If Black won’t take, use the b-pawn to gain space and carry on with c3 and d4.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4
        4...Bb6 {Declining is safe and common.}
        5.a4 {Threatens a5, chasing the bishop off its diagonal.}
        5...a6 {The right answer: the bishop now has a7.}
        6.c3 {Next d4 with a big centre. Your b-pawn was never lost: it is now a space-gainer. Level.}`,
    },
  ],
};
