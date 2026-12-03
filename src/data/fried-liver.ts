import type { CourseSource } from '../lib/types';

export const friedLiver: CourseSource = {
  id: 'fried-liver',
  name: 'Fried Liver Attack',
  side: 'w',
  role: 'attack',
  eco: 'C57 · Italian, Two Knights 4.Ng5',
  tagline: 'Hit f7 on move four. Most bullet opponents recapture the wrong way and their king never gets out.',
  bulletValue: 5,
  soundness: 'sound',
  verdict:
    '4.Ng5 is a fully sound way to meet the Two Knights. Against the correct 5...Na5 Black gets roughly equal play for a pawn; against the natural 5...Nxd5? White gets a winning-looking attack in practice (+0.9 with perfect defence, much more in a real bullet game). The Traxler 4...Bc5 is met by 5.Bxf7+!, keeping an extra pawn.',
  why: [
    'The threat on f7 is immediate and easy to understand, and the most natural recapture (5...Nxd5) is the mistake.',
    'After 6.Nxf7 Kxf7 7.Qf3+ the black king is dragged to e6, where every white move comes with a threat. Defending that at one second a move is close to impossible.',
    'All of White’s moves are developing moves with a threat: Nc3, O-O, d4, Re1. You never have to calculate deeply.',
    'Even the best defence (5...Na5) leaves you a pawn up in a position where Black must play precisely to prove compensation.',
  ],
  ideas: [
    'After 5...Nxd5?: 6.Nxf7! Kxf7 7.Qf3+ Ke6 8.Nc3, then castle and play d4 to open the centre on the king.',
    'The knight on d5 is pinned to the king on e6 by your bishop. Pile up on it (Nc3, Qf3) before you take it.',
    'Against 5...Na5 check with 6.Bb5+, take on c6, and retreat 8.Be2. Keep the pawn, castle, and trade pieces.',
    'Against the Traxler (4...Bc5) take with the bishop: 5.Bxf7+! Ke7 6.Bd5 keeps a safe extra pawn.',
  ],
  watchOut: [
    'Only sacrifice on f7 after 5...Nxd5, when the d5 knight is pinned. Against 5...Na5 there is no sacrifice: keep the pawn instead.',
    'After 7...Ke6, keep the queen on f3 hitting d5. If you trade it off, the attack is over and you are a piece down.',
    'Against 4...Bc5, 5.Nxf7 is also good for the engine, but after 5...Bxf2+ your king gets hunted and one slip loses. 5.Bxf7+ is the safe choice at bullet speed.',
  ],
  related: ['two-knights-defence', 'traxler'],
  lines: [
    {
      id: 'fried-liver',
      name: 'Fried Liver: 5...Nxd5? 6.Nxf7!',
      kind: 'trap',
      summary: 'The natural recapture loses. Sacrifice on f7, drag the king to e6, and open the centre.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6
        4.Ng5! {Knight and bishop both hit f7, which only the king defends.}
        4...d5 {The only good way to block the bishop.}
        5.exd5 Nxd5? {Natural, and a mistake: the knight on d5 will be pinned and the f7 sacrifice works. 5...Na5! is correct.}
        6.Nxf7! {The Fried Liver. You give a knight to pull the king into the open.}
        6...Kxf7 7.Qf3+ {Check, and the queen joins the attack on d5.}
        7...Ke6 {The only move that keeps the extra piece. 7...Ke7 8.Bxd5 and 7...Kg8?? 8.Bxd5+ are much worse.}
        8.Nc3 {Three pieces now attack the pinned knight on d5.}
        8...Nb4 {Black's best: defends d5 again and threatens ...Nxc2+.}
        9.O-O {Castle: your king leaves the ...Nxc2+ fork and is safe. Black's is still on e6.}
        9...c6 {Shores up d5.}
        10.d4! {Open lines towards the king: dxe5, Re1 and Bg5 follow. Black has an extra piece and no safe place for the king.}`,
    },
    {
      id: 'kg8-mate',
      name: 'Fried Liver: 7...Kg8?? and mate',
      kind: 'trap',
      summary: 'Running back to g8 looks safe and loses at once to a bishop check on d5.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Nxd5 6.Nxf7 Kxf7 7.Qf3+
        7...Kg8?? {It looks safe, but the king steps onto your bishop's diagonal and only the pinned d5 knight is in the way.}
        8.Bxd5+ {Check. 8...Be6 9.Bxe6 is also mate.}
        8...Qxd5 9.Qxd5+ {The queen comes back with check, and Black has only one block.}
        9...Be6 10.Qxe6# {Mate in ten moves. In bullet this happens more than you would think.}`,
    },
    {
      id: 'main-na5',
      name: 'Main line: 5...Na5! 6.Bb5+',
      kind: 'main',
      summary: 'Against the correct defence, take the pawn, retreat in time and keep it.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5
        5...Na5! {Correct: the knight attacks the bishop and Black gives a pawn for quick development.}
        6.Bb5+ {The best square: it drags the c-pawn forward.}
        6...c6 7.dxc6 bxc6
        8.Be2 {Retreat. 8.Bd3 is also fine. 8.Qf3 sets a trap, but 8...cxb5! 9.Qxa8 Qc7 is fine for Black.}
        8...h6 9.Nf3 {The knight has to go back, but it comes to e5 next.}
        9...e4 10.Ne5 Bd6 {The usual set-up: pieces aimed at your king and a pawn on e4 cramping you.}
        11.d4 {Challenge the e4 pawn at once.}
        11...exd3 12.Nxd3 {Material: you are a pawn up. Plan: O-O, b3 or Nc3, Bb2. Trade pieces whenever you can. Engine: equal, but Black has to keep proving it.}`,
    },
    {
      id: 'nxe4',
      name: 'Trap: 4...Nxe4?! 5.Bxf7+! Ke7 6.d4',
      kind: 'trap',
      summary: 'Black grabs e4 instead of blocking. Check on f7 first, then open the centre.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5
        4...Nxe4?! {A counter-attack that doesn't work: f7 falls with check.}
        5.Bxf7+! Ke7 {The king has to step forward.}
        6.d4! {Open the centre while the king is stuck on e7. Engine: about +3.}
        6...Nxg5? {Natural, and it loses the queen.}
        7.Bxg5+ Kxf7 8.Bxd8 {Two bishops for the queen. Engine: +7.5.}`,
    },
    {
      id: 'traxler',
      name: 'Traxler 4...Bc5: 5.Bxf7+!',
      kind: 'main',
      summary: 'Black ignores the threat to f7. Take with the bishop and keep a clean extra pawn.',
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5
        4...Bc5 {The Traxler (Wilkes-Barre): Black lets you take on f7 and counterattacks f2.}
        5.Bxf7+! {With check, so Black has no time for ...Bxf2+. 5.Nxf7 Bxf2+! is the king hunt Black wants.}
        5...Ke7 {5...Kf8 is no better: White keeps the pawn and Black cannot castle.}
        6.Bd5 {The bishop is safe and strong in the centre and blocks the d-pawn's advance.}
        6...d6 7.c3 {Prepare d4 to open the centre while Black's king is stuck on e7. You are a pawn up with an easy game.}`,
    },
  ],
};
