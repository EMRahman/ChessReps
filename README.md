# ChessReps

Opening reps for 1-minute chess. Drill sharp attacking starts, sound defences and the antidotes to the cheap tricks you meet every day, until the right move comes in under a second.

Every course explains **why** the opening works (or doesn't) at bullet speed, with an honest engine verdict, the key ideas, what to watch out for, and annotated lines you play on the board.

Live site (once GitHub Pages is enabled, see [Deploying](#deploying)): https://emrahman.github.io/ChessReps/

## Courses

16 courses, 87 lines.

**Attack with White**

| Course | Lines | Soundness | Bullet value |
| --- | --- | --- | --- |
| Fried Liver Attack | 5 | sound | ★★★★★ |
| Evans Gambit | 6 | sound | ★★★★☆ |
| Danish Gambit | 5 | dubious | ★★★★★ |
| Smith-Morra Gambit | 8 | sound | ★★★★★ |
| Caro-Kann Main Line with the 5.Qe2 Trap | 5 | sound | ★★★★☆ |

**Counter-attack with Black**

| Course | Lines | Soundness | Bullet value |
| --- | --- | --- | --- |
| Traxler Counter-Attack | 6 | dubious | ★★★★★ |
| Stafford Gambit | 6 | dubious | ★★★★★ |
| Englund Gambit | 4 | dubious | ★★★☆☆ |

**Defend with Black**

| Course | Lines | Soundness | Bullet value |
| --- | --- | --- | --- |
| Two Knights: Beat the Fried Liver | 4 + 1 to watch | sound | ★★★★★ |
| Beat the Early Queen (Scholar’s Mate) | 6 + 1 to watch | sound | ★★★★★ |
| Siberian Trap vs the Smith-Morra | 6 | playable | ★★★★☆ |
| Beat the Danish: 3...d5! | 3 + 1 to watch | sound | ★★★★☆ |
| King’s Indian Set-up vs 1.d4 | 5 | sound | ★★★★☆ |

**Defend with White**

| Course | Lines | Soundness | Bullet value |
| --- | --- | --- | --- |
| Beat the Stafford & Petrov Tricks | 6 | sound | ★★★★★ |
| Italian: Punish the Cheap Tricks | 4 + 1 to watch | sound | ★★★★☆ |
| Beat the Englund Gambit | 3 + 1 to watch | sound | ★★★★☆ |

The attacking courses link to the matching defence. For example, the Fried Liver links to the Two Knights course, and the Stafford to Beat the Stafford. That way you learn both sides of every trap.

## How training works

- **Optimal Opening Reps** lets you play your first one to three moves as White or Black. Stockfish ranks up to three options by estimated win probability in engine self-play. Each comes with a brief explanation and a sample line. Let the engine reply or enter the opponent’s moves yourself.
- **Watch**: step through a line with the notes (← → keys).
- **Learn**: play the moves yourself with an arrow showing the way. The opponent's replies are played for you.
- **Drill**: play from memory. A wrong move, a hint (H) or a timeout counts as one slip per move.
- **Spaced repetition**: each line is a card. A clean, fast run pushes it days or weeks out; two slips bring it back in 5 minutes. The Review page collects everything that's due.
- **Speed mode** (in the trainer settings): a per-move timer, 3 seconds by default, to build bullet reflexes.
- Progress lives in your browser's `localStorage`. Export and import it from the Guide page.

## How the content is checked

Opening advice is only useful if it's right, so the lines are checked three ways:

1. **Legality and notation** (unit tests): every line is replayed with [chess.js](https://github.com/jhlywa/chess.js). Each move must be legal and written in exact SAN (check signs, captures, disambiguation), and move numbers must match.
2. **Course consistency** (unit tests): one answer per position within a course, drill lines end on your move, and no line is just the start of another.
3. **Engine check**: every move of every line was run through Stockfish 19 at depth 16 (with a 20-second cap per position). The moves you are taught are the engine's choice or within 0.7 pawns of it. The exceptions are deliberate gambit and trap-setting moves in the courses marked *playable* or *dubious*. They carry a `!?`, and the script lists what each one costs. Every opponent move that loses 1.5 pawns or more is marked as a mistake, every `?` or `??` costs at least 0.4 pawns, and the evaluations quoted in the notes come from the engine. They are rounded, because depth-16 numbers move by a few tenths of a pawn from run to run.

To re-run the engine check after editing content (a full run takes about 10 minutes on a 10-core laptop):

```sh
node scripts/engine-check.mjs            # all courses, depth 16
node scripts/engine-check.mjs 18 traxler # one course, deeper
```

Course content lives in `src/data/*.ts` as annotated move text, for example `5.exd5 Nxd5? {The natural recapture...} 6.Nxf7!`. Add a course by writing a new file and listing it in `src/data/index.ts`. The tests will tell you if any move is wrong.

## Development

```sh
npm install
npm run dev      # http://localhost:5173
npm test         # unit + content tests
npm run build    # type-check and build to dist/
```

Stack: Vite, React and TypeScript, with a hand-written board component. It's a static single-page app with hash routing and no backend.

## Deploying

`.github/workflows/pages.yml` builds and deploys the site to GitHub Pages on every push to `main`. One-time setup: in the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. `.github/workflows/ci.yml` runs the tests and build on every pull request.

## Credits

- Chess pieces: [Cburnett](https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces), via Wikimedia Commons, used under the BSD licence option of their multi-licence.
- Move generation and validation: [chess.js](https://github.com/jhlywa/chess.js) (BSD-2-Clause).
- Content verification uses [Stockfish](https://stockfishchess.org/) 19. Optimal Opening Reps loads the single-threaded Lite browser build from [Stockfish.js 19.0.1](https://github.com/nmrugg/stockfish.js/releases/tag/v19.0.1) (GPL-3.0).
- "Analyse" links open the position on [Lichess](https://lichess.org/analysis).
