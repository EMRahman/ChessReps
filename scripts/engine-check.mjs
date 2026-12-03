// Engine check for course content: runs Stockfish over every move of every line and flags
//   USER-LOSS       a move the trainee is taught that loses ≥ 0.7 pawns,
//   OPP-UNMARKED    an opponent move that loses ≥ 1.5 pawns but has no ?/?!/?? mark,
//   GLYPH-UNEARNED  an opponent move marked ? or ?? that loses < 0.4 pawns.
// Moves played when the game is already decided (3+ pawns either way, before and after) are not flagged.
// In courses marked playable or dubious, a taught move marked !? or ?! is a deliberate gambit or trap-setting
// move: it is listed as a note instead of a flag, so the cost stays visible.
//
// Stockfish is GPL-licensed and large, so it is not a dependency of the site. Install it on demand:
//   npm install --no-save stockfish
//   node scripts/engine-check.mjs [depth=16] [courseId,courseId...]
//
// A full run (all courses, depth 16) takes about 10 minutes on a 10-core laptop.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { availableParallelism } from 'node:os';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(`${root}/package.json`);
const depth = Number(process.argv[2]) || 16;
const only = process.argv[3] ? new Set(process.argv[3].split(',')) : null;
const MAX_MS_PER_POSITION = 20_000;

let stockfishPath;
try {
  stockfishPath = require('stockfish').findEngine('full');
} catch {
  console.error('Stockfish not found. Run: npm install --no-save stockfish');
  process.exit(1);
}
const { Chess } = require('chess.js');
const { runnerImport } = await import('vite');
const { module } = await runnerImport(`${root}/src/data/index.ts`, { root, configFile: false, logLevel: 'error' });
const courses = module.COURSES.filter((c) => !only || only.has(c.id));

// --- minimal UCI client -------------------------------------------------------------------
const proc = spawn(process.execPath, [stockfishPath], { stdio: ['pipe', 'pipe', 'inherit'] });
let buf = '';
let listeners = [];
proc.stdout.on('data', (d) => {
  buf += d.toString();
  let i;
  while ((i = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, i).trim();
    buf = buf.slice(i + 1);
    for (const l of [...listeners]) l(line);
  }
});
const send = (cmd) => proc.stdin.write(`${cmd}\n`);
const waitFor = (pred) =>
  new Promise((res) => {
    const l = (line) => {
      if (pred(line)) {
        listeners = listeners.filter((x) => x !== l);
        res(line);
      }
    };
    listeners.push(l);
  });
send('uci');
await waitFor((l) => l === 'uciok');
send(`setoption name Threads value ${Math.max(1, availableParallelism() - 1)}`);
send('setoption name Hash value 256');
send('isready');
await waitFor((l) => l === 'readyok');

async function analyse(fen) {
  let last = null;
  const onInfo = (line) => {
    const m = line.match(/^info .*?score (cp|mate) (-?\d+).* pv (\S+)/);
    if (m) last = { kind: m[1], value: Number(m[2]), move: m[3] };
  };
  listeners.push(onInfo);
  send(`position fen ${fen}`);
  // The time cap stops rare positions (many checks and mates) from searching for minutes.
  send(`go depth ${depth} movetime ${MAX_MS_PER_POSITION}`);
  await waitFor((l) => l.startsWith('bestmove'));
  listeners = listeners.filter((x) => x !== onInfo);
  return last;
}

// --- evaluation -----------------------------------------------------------------------------
const cache = new Map();
const toCp = (s) => (s.kind === 'mate' ? (s.value > 0 ? 10000 - s.value * 10 : -10000 - s.value * 10) : s.value);
const fmt = (cp) =>
  Math.abs(cp) >= 9000 ? `#${cp > 0 ? '' : '-'}${Math.round((10000 - Math.abs(cp)) / 10)}` : (cp / 100).toFixed(2);

/** Evaluation from the side to move's point of view, plus the engine's best move in SAN. */
async function evaluate(fen) {
  const key = fen.split(' ').slice(0, 4).join(' ');
  if (cache.has(key)) return cache.get(key);
  const board = new Chess(fen);
  let result;
  if (board.isCheckmate()) result = { stm: -10000, best: '-' };
  else if (board.isDraw()) result = { stm: 0, best: '-' };
  else {
    const info = await analyse(fen);
    const uci = info.move;
    const san = board.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }).san;
    result = { stm: toCp(info), best: san };
  }
  result.white = fen.split(' ')[1] === 'w' ? result.stm : -result.stm;
  cache.set(key, result);
  return result;
}

const flags = [];
const notes = [];
const positionKey = (fen) => fen.split(' ').slice(0, 4).join(' ');
for (const course of courses) {
  console.log(`\n### ${course.id} (you play ${course.side === 'w' ? 'White' : 'Black'})`);
  // A move shared by several lines is annotated once (usually in the first line), so collect its marks
  // across the whole course and report each position once.
  const marks = new Map();
  for (const line of course.lines) {
    for (const ply of line.plies) {
      const k = `${positionKey(ply.fenBefore)}|${ply.san}`;
      if (!marks.has(k)) marks.set(k, new Set());
      if (ply.glyph) marks.get(k).add(ply.glyph);
    }
  }
  const reported = new Set();
  for (const line of course.lines) {
    for (const ply of line.plies) {
      const before = await evaluate(ply.fenBefore);
      const after = await evaluate(ply.fenAfter);
      const k = `${positionKey(ply.fenBefore)}|${ply.san}`;
      if (reported.has(`${k}|${line.kind === 'watch'}`)) continue;
      reported.add(`${k}|${line.kind === 'watch'}`);
      const loss = before.stm + after.stm; // in centipawns, from the mover's point of view
      const yours = ply.color === course.side;
      const glyphs = marks.get(k);
      const speculative = glyphs.has('!?') || glyphs.has('?!');
      const markedMistake = [...glyphs].some((g) => g.includes('?'));
      const move = `${ply.moveNumber}${ply.color === 'w' ? '.' : '...'}${ply.san}${ply.glyph ?? ''}`;
      let flag = '';
      if (yours && line.kind !== 'watch' && loss >= 70 && !(before.stm >= 300 && -after.stm >= 300)) {
        if (speculative && course.soundness !== 'sound') {
          notes.push(`${line.key} ${move}: deliberate, costs ${(loss / 100).toFixed(2)} (engine prefers ${before.best})`);
        } else flag = 'USER-LOSS';
      }
      if (!yours && markedMistake && !speculative && loss < 40) flag = 'GLYPH-UNEARNED';
      if (!yours && !markedMistake && loss >= 150 && !(before.stm <= -300 && -after.stm <= -300)) flag = 'OPP-UNMARKED';
      if (flag) flags.push(`${line.key} ${move}: ${flag} (engine prefers ${before.best}, loses ${(loss / 100).toFixed(2)})`);
    }
    const end = await evaluate(line.plies[line.plies.length - 1].fenAfter);
    console.log(`${line.key.padEnd(44)} ends at ${fmt(end.white).padStart(6)} (White's view)`);
  }
}
if (notes.length) console.log(`\nDeliberate !? moves in playable and dubious courses:\n${notes.join('\n')}`);
console.log(flags.length ? `\n${flags.length} flag(s):\n${flags.join('\n')}` : '\nNo flags.');
send('quit');
setTimeout(() => proc.kill(), 300);
