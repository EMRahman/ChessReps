import { useRef, useState } from 'react';
import stockfishLicense from 'stockfish/Copying.txt?url&no-inline';
import { Kbd } from '../components/ui';
import { href } from '../lib/router';
import { getProgress, parseProgressExport, progressActions, type Progress } from '../lib/storage';

const PRINCIPLES: { title: string; body: string }[] = [
  {
    title: 'Same moves, every game',
    body: 'In a 1+0 game you have about a second per move. A narrow repertoire you can play without thinking beats a broad one you half-know. Pick one line per opponent reply and drill it until it is automatic.',
  },
  {
    title: 'Ask questions early',
    body: 'Gambits and direct threats force your opponent to find only-moves with no time. Most bullet games are decided by the first serious mistake, so make the opponent solve problems from move 4.',
  },
  {
    title: 'Know the one trap per line',
    body: 'Each line here has a natural-looking mistake for the opponent. You will see it a lot. Recognise it instantly and cash in, without double-checking.',
  },
  {
    title: 'Never premove into a tactic',
    body: 'Premoves win time but lose games when the opponent deviates. Premove recaptures only when no other reply makes sense, and never premove in the lines marked as traps.',
  },
  {
    title: 'Castle, then attack',
    body: 'A king in the middle is the fastest way to lose in bullet. In most of these lines the attacker castles before the fireworks; the defender wins by getting castled first.',
  },
  {
    title: 'An extra pawn is enough',
    body: 'When you refute a gambit, do not look for more. Develop, castle and trade pieces. A healthy extra pawn plus a clock edge wins most bullet games.',
  },
  {
    title: 'Play the clock, not the board',
    body: 'Once the opening is over, a quick safe move beats a slow best move. Lines in this app end in positions with a simple plan so you can keep moving fast.',
  },
];

export function GuidePage() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  function exportProgress() {
    const blob = new Blob([JSON.stringify(getProgress(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chessreps-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function importProgress(file: File) {
    let data: Progress;
    try {
      data = parseProgressExport(JSON.parse(await file.text()));
    } catch {
      setMessage('That file is not a ChessReps progress file. Your progress has not been changed.');
      return;
    }
    progressActions.replaceAll(data);
    setMessage(`Imported progress for ${Object.keys(data.cards).length} lines.`);
  }

  return (
    <div className="page narrow guide">
      <h1>How ChessReps works</h1>
      <p className="lede">
        Each course is one fight from one side of the board: an attack you launch, or an attack you meet. Every line
        is a short sequence you should be able to play in a few seconds, with the reason behind each key move.
      </p>

      <h2>The three ways to study a line</h2>
      <dl className="modes">
        <div>
          <dt>Watch</dt>
          <dd>Step through the moves and the notes like a book. Good for a first look and for the study lines.</dd>
        </div>
        <div>
          <dt>Learn</dt>
          <dd>Play the line yourself with arrows showing your moves. The opponent replies automatically.</dd>
        </div>
        <div>
          <dt>Drill</dt>
          <dd>
            No arrows. Find every move from memory. A wrong move, a hint or (in speed mode) a slow move counts as a
            slip. The line is then rescheduled: clean runs come back in days, slips bring it back in minutes.
          </dd>
        </div>
      </dl>

      <h2>Optimal Opening Reps</h2>
      <p>
        Play one to three opening moves as White or Black. Choose the opponent’s moves to practise a particular reply,
        or let Stockfish play them. Each suggestion includes an idea and a sample line. The percentages estimate results
        in Stockfish self-play, where draws are common.
      </p>

      <h2>Spaced repetition</h2>
      <p>
        Every learned line has its own schedule. A clean drill pushes the next review out (1 day, then 3, then
        growing); one slip shortens the gap; two or more slips bring the line back in five minutes. The{' '}
        <a href={href({ name: 'review' })}>Review</a> page drills everything that is due, most overdue first.
      </p>
      <p>
        <strong>Speed mode</strong> (in the trainer settings) gives you a time limit per move, from 1.5 to 8 seconds.
        It is the closest thing to the pressure of a real 1-minute game: the goal is not just to know the line, but to
        play it without thinking.
      </p>

      <h2>Reading a course</h2>
      <ul>
        <li>
          <strong>Bullet value</strong> is how much the course will win you in 1-minute games: how often the line
          comes up and how often opponents go wrong.
        </li>
        <li>
          <strong>Sound / Playable / Dubious</strong> is the objective verdict with perfect play, checked with
          Stockfish. Dubious gambits are included on purpose. They are great at 1+0 and bad at classical, and each
          course says so plainly.
        </li>
        <li>
          <strong>Main line</strong> lines are what you want to reach. <strong>Trap</strong> lines show the
          natural mistake and how to punish it. <strong>Study</strong> lines show what goes wrong for your own side and
          are never drilled.
        </li>
      </ul>

      <h2>Bullet opening principles</h2>
      <ol className="principles">
        {PRINCIPLES.map((p) => (
          <li key={p.title}>
            <strong>{p.title}.</strong> {p.body}
          </li>
        ))}
      </ol>

      <h2>Keyboard</h2>
      <ul className="keys">
        <li>
          <Kbd>H</Kbd> hint (first the piece, then the arrow)
        </li>
        <li>
          <Kbd>R</Kbd> restart the line
        </li>
        <li>
          <Kbd>N</Kbd> or <Kbd>Enter</Kbd> next line when one is finished
        </li>
        <li>
          <Kbd>←</Kbd> <Kbd>→</Kbd> <Kbd>Space</Kbd> step and play in Watch mode
        </li>
      </ul>

      <h2>Your progress</h2>
      <p>
        Progress is saved in this browser only. Export it to move to another device, or as a backup.
      </p>
      <div className="button-row">
        <button type="button" className="button" onClick={exportProgress}>
          Export progress
        </button>
        <button type="button" className="button" onClick={() => fileRef.current?.click()}>
          Import progress
        </button>
        <button
          type="button"
          className="button danger"
          onClick={() => {
            if (!confirmReset) {
              setConfirmReset(true);
              return;
            }
            progressActions.resetAll();
            setConfirmReset(false);
            setMessage('All progress cleared.');
          }}
          onBlur={() => setConfirmReset(false)}
        >
          {confirmReset ? 'Click again to clear everything' : 'Reset all progress'}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void importProgress(f);
            e.target.value = '';
          }}
        />
      </div>
      {message && (
        <p className="notice" role="status">
          {message}
        </p>
      )}

      <h2>Credits</h2>
      <ul className="credits">
        <li>
          Chess pieces by Colin M.L. Burnett (
          <a href="https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces" target="_blank" rel="noreferrer">
            Wikimedia Commons
          </a>
          ), used under the BSD licence (also available under GPL and GFDL).
        </li>
        <li>
          Move rules by{' '}
          <a href="https://github.com/jhlywa/chess.js" target="_blank" rel="noreferrer">
            chess.js
          </a>{' '}
          (BSD-2-Clause).
        </li>
        <li>
          Lines and evaluations checked with{' '}
          <a href="https://stockfishchess.org" target="_blank" rel="noreferrer">
            Stockfish
          </a>
          . Analysis links open the free Lichess analysis board.
        </li>
        <li>
          Optimal Opening Reps uses the single-threaded Stockfish.js 19 Lite engine in your browser.{' '}
          <a href="https://github.com/nmrugg/stockfish.js/releases/tag/v19.0.1" target="_blank" rel="noreferrer">Source and build files</a>{' · '}
          <a href={stockfishLicense} target="_blank" rel="noreferrer">GPL-3.0 licence</a>
        </li>
      </ul>
    </div>
  );
}
