import type { CourseSource } from '../lib/types';

export const waywardQueen: CourseSource = {
  id: 'wayward-queen',
  name: 'Beat the Early Queen (Scholar’s Mate)',
  side: 'b',
  role: 'defence',
  eco: 'C20 · 2.Qh5 and Scholar’s set-ups',
  tagline: 'Stop the four-move mate, then chase the queen with tempo. Never lose to Qxf7# again.',
  bulletValue: 5,
  soundness: 'sound',
  verdict:
    'Easy: after 2.Qh5 Nc6 3.Bc4 g6! 4.Qf3 Nf6 Black is already fine, and several natural white moves (5.g4?, 5.Qb3??) lose material to ...Nd4!. The early queen is a bad idea; you only need to know the moves that stop the mate.',
  why: [
    'Bullet players love 2.Qh5 and Qf3 set-ups because the mate on f7 works so often.',
    'Each defensive move also develops: ...Nc6 guards e5, ...g6 kicks the queen, ...Nf6 blocks the f-file.',
    'Then ...Nd4 hits the queen and c2 at once, and White loses time or material.',
  ],
  ideas: [
    'Defend e5 with ...Nc6, then kick the queen with ...g6.',
    'When the queen goes to f3, block f7 with ...Nf6.',
    '...Nd4! hits the queen and c2. With ...b5 or ...d5 you can win material.',
  ],
  watchOut: [
    'Never play ...Nf6 while the queen is on h5 and the bishop is on c4: Qxf7# is mate.',
    'After ...g6, watch the long diagonal: ...Bg7 shuts it before White’s queen can use it.',
    'Before you move the f6 knight, check what it guards. With your bishop on g4 and the queen on g3, ...Nh5?? drops the bishop.',
  ],
  related: ['two-knights-defence', 'kings-indian'],
  lines: [
    {
      id: 'g4',
      name: 'Trap: 4.Qf3 Nf6 5.g4? Nd4!',
      kind: 'trap',
      summary: 'White tries to kick the knight. ...Nd4 hits the queen and c2.',
      moves: `1.e4 e5
        2.Qh5 {Attacks e5 and f7.}
        2...Nc6 {Defends e5. f7 is still safe.}
        3.Bc4 {Threatens Qxf7#.}
        3...g6! {Kick the queen.}
        4.Qf3 {Threatens Qxf7# again.}
        4...Nf6! {Blocks the f-file and develops.}
        5.g4? {Trying to kick the knight.}
        5...Nd4! {Hits the queen and threatens ...Nxc2+. White loses time and material.}`,
    },
    {
      id: 'qb3',
      name: 'Trap: 5.Qb3?? Nd4! 6.Bxf7+ Ke7 7.Qc4 b5!',
      kind: 'trap',
      summary: 'White grabs f7. The king guards the bishop, the knight hits the queen, and ...b5 wins a piece.',
      moves: `1.e4 e5 2.Qh5 Nc6 3.Bc4 g6 4.Qf3 Nf6
        5.Qb3?? {Hits f7 from the other side, but it walks into ...Nd4 with tempo.}
        5...Nd4! {Hits the queen and c2.}
        6.Bxf7+ Ke7 {The king attacks the bishop.}
        7.Qc4 b5! {The queen can't guard the bishop any more, and ...Kxf7 or ...Nxc2+ follows.}`,
    },
    {
      id: 'ne2',
      name: '5.Ne2 Bg7 6.Nbc3 d6 7.d3 Bg4 8.Qg3 Be6',
      kind: 'main',
      summary: 'White develops sensibly. Develop too, kick the queen, then offer to trade the c4 bishop.',
      moves: `1.e4 e5 2.Qh5 Nc6 3.Bc4 g6 4.Qf3 Nf6
        5.Ne2 Bg7 {Develops and covers the long diagonal.}
        6.Nbc3 d6 7.d3 Bg4 {Hit the queen with tempo.}
        8.Qg3 Be6 {Offer to trade White's best attacking piece. Not 8...Nh5?? 9.Qxg4: the f6 knight was the bishop's only guard. Engine: about −0.2.}`,
    },
    {
      id: 'nc3',
      name: '5.Nc3 Nd4 6.Qd1 c6!',
      kind: 'main',
      summary: 'The knight jumps to d4 anyway. White’s queen has to go home, and ...c6 and ...d5 take over the centre.',
      moves: `1.e4 e5 2.Qh5 Nc6 3.Bc4 g6 4.Qf3 Nf6
        5.Nc3 Nd4 {Hits the queen and c2.}
        6.Qd1 {The best retreat, but the queen has spent four moves to get back home.}
        6...c6! {Prepares ...d5 to kick the c4 bishop and take the centre.}
        7.Nf3 Bg7 8.O-O O-O {Castled, with ...d5 still to come. Engine: about −1, so you are already better.}`,
    },
    {
      id: 'nc3-qd3',
      name: 'Trap: 5.Nc3 Nd4 6.Qd3? c6!',
      kind: 'trap',
      summary: 'The queen on d3 stands where ...d5 and ...b5 will hit it. Both come with tempo.',
      moves: `1.e4 e5 2.Qh5 Nc6 3.Bc4 g6 4.Qf3 Nf6 5.Nc3 Nd4
        6.Qd3? {Looks active, but the queen blocks White's d-pawn and stands in the way of ...d5.}
        6...c6! {...d5 and ...b5 are coming, with tempo on the queen and the c4 bishop. Engine: about −2.5.}`,
    },
    {
      id: 'bc4-qf3',
      name: 'Bishop first: 2.Bc4 Nf6 3.Qf3 Nc6',
      kind: 'main',
      summary: 'The Scholar’s set-up with the queen on f3. The knight on f6 blocks the attack.',
      moves: `1.e4 e5
        2.Bc4 Nf6 {Develops and blocks the f-file in advance.}
        3.Qf3 Nc6 {f7 is safe: the f6 knight stands in the way.}
        4.Ne2 Bc5 5.c3 O-O! {Castle first. ...d5 is coming, and White's queen on f3 is in the way.}
        6.d3 d5! {Open the centre while White's king is still in the middle. Engine: about −1.}`,
    },
    {
      id: 'scholar-watch',
      name: 'What not to do: 3...Nf6?? 4.Qxf7#',
      kind: 'watch',
      summary: 'Scholar’s mate. Watch it once so you never allow it.',
      moves: `1.e4 e5 2.Qh5 Nc6 3.Bc4
        3...Nf6?? {Attacks the queen, but forgets f7.}
        4.Qxf7# {Scholar's mate: f7 was only defended by the king.}`,
    },
  ],
};
