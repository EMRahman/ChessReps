import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess, type Square } from 'chess.js';
import { Board } from '../components/Board';
import { MoveList } from '../components/MoveList';
import { checkedKing, legalDests, resolveMove } from '../lib/chessUtil';
import { searchOpening } from '../lib/openingEngine';
import {
  DEFAULT_OPENING_MOVES,
  MAX_OPENING_MOVES,
  OPENING_MOVE_LIMITS,
  openingOptions,
  type OpeningOption,
} from '../lib/openingReps';
import { playSound } from '../lib/sound';
import { useProgress } from '../lib/storage';
import { START_FEN, type Ply, type Side } from '../lib/types';

const SIDE_NAME = { w: 'White', b: 'Black' } as const;

export function OpeningRepsPage() {
  const [side, setSide] = useState<Side>('w');
  const [moveLimit, setMoveLimit] = useState(DEFAULT_OPENING_MOVES);
  const [autoReply, setAutoReply] = useState(true);
  const [plies, setPlies] = useState<Ply[]>([]);
  const [animationKey, setAnimationKey] = useState(0);
  const [analysis, setAnalysis] = useState<{ fen: string; options: OpeningOption[] } | null>(null);
  const [retry, setRetry] = useState(0);
  const cache = useRef(new Map<string, OpeningOption[]>());
  const { settings } = useProgress();

  const lastMove = plies.at(-1);
  const fen = lastMove?.fenAfter ?? START_FEN;
  const chess = useMemo(() => new Chess(fen), [fen]);
  const turn = chess.turn();
  const ourTurn = turn === side;
  const ownMoves = plies.filter((ply) => ply.color === side).length;
  const gameOver = chess.isGameOver();
  const finished = ownMoves >= moveLimit || gameOver;
  const computerTurn = autoReply && !ourTurn && !finished;
  const canUndo = lastMove && (!autoReply || lastMove.color === side || plies.length > 1);
  const dests = useMemo(() => (finished || computerTurn ? undefined : legalDests(fen, turn)), [finished, computerTurn, fen, turn]);
  const currentAnalysis = analysis?.fen === fen ? analysis : null;
  const top = currentAnalysis?.options[0]?.move;

  useEffect(() => {
    if (finished) return;
    const cached = cache.current.get(fen);
    if (cached) {
      setAnalysis({ fen, options: cached });
      return;
    }

    const controller = new AbortController();
    const count = Math.min(3, chess.moves().length);
    void searchOpening(fen, count, controller.signal)
      .then((variations) => {
        if (controller.signal.aborted) return;
        const options = openingOptions(fen, variations);
        cache.current.set(fen, options);
        setAnalysis({ fen, options });
      })
      .catch(() => {
        if (!controller.signal.aborted) setAnalysis({ fen, options: [] });
      });
    return () => controller.abort();
  }, [chess, fen, finished, retry]);

  const play = useCallback((from: Square, to: Square, promotion?: string) => {
    if (finished) return;
    const move = resolveMove(fen, from, to, promotion);
    if (!move) return;
    const index = plies.length;
    const ply: Ply = {
      index,
      san: move.san,
      uci: move.uci,
      from,
      to: move.uci.slice(2, 4) as Square,
      color: turn,
      moveNumber: chess.moveNumber(),
      fenBefore: fen,
      fenAfter: move.fenAfter,
    };
    setPlies((previous) => previous === plies ? [...previous, ply] : previous);
    setAnimationKey((key) => key + 1);
    playSound(move.captured ? 'capture' : 'move', settings.sound);
  }, [chess, fen, finished, plies, settings.sound, turn]);

  useEffect(() => {
    if (!computerTurn || !top) return;
    const timer = window.setTimeout(() => play(top.from, top.to, top.promotion), 220);
    return () => window.clearTimeout(timer);
  }, [computerTurn, play, top]);

  function restart() {
    setPlies([]);
  }

  function selectSide(next: Side) {
    if (next === side) return;
    setSide(next);
    restart();
  }

  function undo() {
    if (!canUndo) return;
    const count = autoReply && lastMove.color !== side ? 2 : 1;
    setPlies(plies.slice(0, -count));
  }

  function retryAnalysis() {
    setAnalysis(null);
    setRetry((attempt) => attempt + 1);
  }

  let heading = `Your move ${ownMoves + 1} of ${moveLimit}`;
  if (finished) heading = gameOver ? (chess.isCheckmate() ? 'Checkmate' : 'Draw') : 'Rep complete';
  else if (computerTurn) heading = `${SIDE_NAME[turn]} is replying`;
  else if (!ourTurn) heading = `Choose ${SIDE_NAME[turn]}’s move`;

  return (
    <div className="page trainer opening-reps">
      <header className="opening-header">
        <div>
          <h1>Optimal Opening Reps</h1>
          <p className="muted">Play up to {MAX_OPENING_MOVES} opening moves and see which options Stockfish favours and why.</p>
        </div>
        <div className="opening-setup">
          <div className="opening-side" role="group" aria-label="Play as">
            <button type="button" className={`button${side === 'w' ? ' primary' : ''}`} aria-pressed={side === 'w'} onClick={() => selectSide('w')}>
              White
            </button>
            <button type="button" className={`button${side === 'b' ? ' primary' : ''}`} aria-pressed={side === 'b'} onClick={() => selectSide('b')}>
              Black
            </button>
          </div>
          <div className="opening-field">
            <label htmlFor="opening-length">Your moves</label>
            <select id="opening-length" value={moveLimit} onChange={(event) => { setMoveLimit(Number(event.target.value)); restart(); }}>
              {OPENING_MOVE_LIMITS.map((limit) => (
                <option key={limit} value={limit}>{limit}</option>
              ))}
            </select>
          </div>
          <div className="opening-field">
            <label htmlFor="opening-opponent">Opponent</label>
            <select id="opening-opponent" value={autoReply ? 'auto' : 'manual'} onChange={(event) => setAutoReply(event.target.value === 'auto')}>
              <option value="auto">Auto reply</option>
              <option value="manual">Choose replies</option>
            </select>
          </div>
        </div>
      </header>

      <div className="trainer-board opening-board">
        <Board
          fen={fen}
          orientation={side}
          dests={dests}
          lastMove={lastMove && [lastMove.from, lastMove.to]}
          check={checkedKing(fen)}
          arrows={!finished && !computerTurn && top ? [{ from: top.from, to: top.to, tone: 'good' }] : []}
          coordinates={settings.coordinates}
          animationKey={animationKey}
          onMove={play}
          label={`Chess board, ${SIDE_NAME[side]} at the bottom. ${finished ? heading : `${SIDE_NAME[turn]} to move`}.`}
        />
        <div className="button-row small">
          <button type="button" className="button" disabled={!canUndo} onClick={undo}>Undo</button>
          <button type="button" className={`button${finished ? ' primary' : ''}`} disabled={plies.length === 0} onClick={restart}>
            {finished ? 'New rep' : 'Restart'}
          </button>
        </div>
      </div>

      <div className="trainer-panel">
        <section className={finished ? 'finish' : 'opening-coach'} aria-labelledby="opening-turn">
          <h2 id="opening-turn" aria-live="polite">{heading}</h2>
          {finished ? (
            <p>You played {ownMoves} {ownMoves === 1 ? 'move' : 'moves'} as {SIDE_NAME[side]}.</p>
          ) : currentAnalysis?.options.length === 0 ? (
            <>
              <p role="status">Stockfish analysis is unavailable. {computerTurn ? 'Choose a reply to keep playing.' : 'You can still play on the board.'}</p>
              <div className="button-row small">
                <button type="button" className="button" onClick={retryAnalysis}>Retry analysis</button>
                {computerTurn && <button type="button" className="button" onClick={() => setAutoReply(false)}>Choose reply</button>}
              </div>
            </>
          ) : computerTurn ? (
            <p className="muted small" role="status">Stockfish is picking a move for {SIDE_NAME[turn]}.</p>
          ) : (
            <>
              <p className="muted small">Play on the board or pick a move below.</p>
              {currentAnalysis ? (
                <>
                  <ol className="opening-options">
                    {currentAnalysis.options.map(({ move, win, draw, idea, line }, index) => (
                      <li key={move.lan}>
                        <button
                          type="button"
                          className="opening-option"
                          aria-label={`Play ${move.san}${index === 0 ? ', top pick' : ''}`}
                          aria-describedby={`odds-${move.lan} idea-${move.lan} line-${move.lan}`}
                          onClick={() => play(move.from, move.to, move.promotion)}
                        >
                          <span className="opening-option-head">
                            <strong className="opening-san">{move.san}</strong>
                            {index === 0 && <span className="opening-best">Top pick</span>}
                            <span id={`odds-${move.lan}`} className="opening-odds">{win / 10}% win · {draw / 10}% draw</span>
                          </span>
                          <span id={`idea-${move.lan}`}>{idea}</span>
                          <span id={`line-${move.lan}`} className="opening-line"><span>Sample line</span> {line}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                  <p className="opening-model muted small">Ranked by Stockfish’s estimated chance of winning as {SIDE_NAME[turn]} in engine self-play.</p>
                </>
              ) : <p className="opening-loading muted small" role="status">Finding opening moves…</p>}
            </>
          )}
        </section>
        {plies.length > 0 && <MoveList plies={plies} current={plies.length - 1} />}
      </div>
    </div>
  );
}
