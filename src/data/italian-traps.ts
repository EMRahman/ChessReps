import type { CourseSource } from '../lib/types';

export const italianTraps: CourseSource = {
  id: 'italian-traps',
  name: 'Italian: Punish the Cheap Tricks',
  side: 'w',
  role: 'defence',
  eco: 'C50 · Italian Game sidelines',
  tagline: 'The Blackburne Shilling and the Légal trap: know which knight move wins and which one loses.',
  bulletValue: 4,
  soundness: 'sound',
  verdict:
    'These are the cheapos you meet after 2.Nf3 and 3.Bc4. Each one is bad for Black if you know the answer, and each one wins for Black if you play the obvious greedy move. Learn the right answer once and the trick turns into free points.',
  why: [
    'Bullet players love these traps because the greedy reply is so natural.',
    'The right answers are simple developing or capturing moves you can play instantly.',
    'Knowing the Légal pattern (Nxe5 with the queen “hanging”) also wins games for you.',
  ],
  ideas: [
    'Against 3...Nd4, swap knights with 4.Nxd4. Don’t grab e5.',
    'When Black pins your f3 knight with ...Bg4, Nxe5! can break the pin if Bxf7+ and Nd5# are ready.',
    'If Black takes your queen in the Légal pattern, it’s mate: Bxf7+ and Nd5#.',
  ],
  watchOut: [
    'Never play 4.Nxe5? against the Blackburne Shilling: 4...Qg5! hits the knight and g2.',
    'The Légal trick only works if Black can’t simply take your e5 knight. With a knight on c6, expect 6...Nxe5!.',
  ],
  related: ['fried-liver', 'evans-gambit'],
  lines: [
    {
      id: 'shilling',
      name: 'Blackburne Shilling: 3...Nd4 4.Nxd4!',
      kind: 'main',
      summary: 'Swap the knights and castle. Black has wasted time and has nothing.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4
        3...Nd4?! {The Blackburne Shilling: a trap, not a good move.}
        4.Nxd4! {Swap knights. Simple and good.}
        4...exd4 5.O-O {Castle, then c3 or d3. You are ahead in development.}`,
    },
    {
      id: 'shilling-watch',
      name: 'What not to do: 4.Nxe5? Qg5! and Nf3#',
      kind: 'watch',
      summary: 'The greedy capture loses to a queen raid and a smothered mate.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4
        4.Nxe5? {Greedy, and wrong.}
        4...Qg5! {Hits the knight and g2.}
        5.Nxf7 Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3# {Smothered mate: the e2 bishop is pinned and can't take.}`,
    },
    {
      id: 'legal',
      name: 'Légal trap: 4.Nc3 g6? 5.Nxe5! Bxd1?? 6.Bxf7+',
      kind: 'trap',
      summary: 'Give the queen. Bishop and knights mate the king in two moves.',
      moves: `1.e4 e5 2.Nf3 d6 3.Bc4
        3...Bg4 {Pins the knight.}
        4.Nc3 g6? {Too slow.}
        5.Nxe5! {Break the pin: the queen is offered.}
        5...Bxd1?? 6.Bxf7+ Ke7 7.Nd5# {Légal's mate.}`,
    },
    {
      id: 'legal-nc6',
      name: 'Légal with ...Nc6: 5.h3 Bh5? 6.Nxe5! Bxd1?? 7.Bxf7+',
      kind: 'trap',
      summary: 'The classic version. If Black takes the queen, it’s mate.',
      moves: `1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 4.Nc3
        4...Nc6 5.h3 {Ask the bishop.}
        5...Bh5? {Keeps the pin, and allows the trick.}
        6.Nxe5! {Offers the queen.}
        6...Bxd1?? 7.Bxf7+ Ke7 8.Nd5# {Mate.}`,
    },
    {
      id: 'legal-nc6-best',
      name: 'Légal with ...Nc6: 6...Nxe5! 7.Qxh5',
      kind: 'main',
      summary: 'Black takes the knight instead. Take the bishop on h5 and you win a pawn.',
      moves: `1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 4.Nc3 Nc6 5.h3 Bh5 6.Nxe5
        6...Nxe5! {The right reply.}
        7.Qxh5 {Takes the bishop and hits e5 and f7.}
        7...Nxc4 8.Qb5+ c6 9.Qxc4 {You've come out a clean pawn up.}`,
    },
  ],
};
