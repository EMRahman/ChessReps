import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import type { Square } from 'chess.js';
import { COURSE_BY_ID, COURSES } from '../data';
import { Board, type Arrow, type Mark } from '../components/Board';
import { MoveList } from '../components/MoveList';
import { KindBadge, Kbd, ProgressBar } from '../components/ui';
import { checkedKing, legalDests, resolveMove } from '../lib/chessUtil';
import { isDrillable } from '../lib/course';
import { drillReducer, drillResult, startDrill, type DrillResult, type TrainMode } from '../lib/drill';
import { lichessAnalysisUrl } from '../lib/links';
import { movePrefix } from '../lib/movetext';
import { drillQueue, dueLines, learnQueue } from '../lib/queue';
import { href, type Route } from '../lib/router';
import { firstRunPerLine, nextStep, type NextStep } from '../lib/session';
import { playSound } from '../lib/sound';
import { describeDue, type Card } from '../lib/srs';
import { getProgress, progressActions, useProgress, type Settings } from '../lib/storage';
import type { Course, Line } from '../lib/types';
import { LineViewer } from './LineViewer';
import { NotFound } from './NotFound';

type TrainRoute = Extract<Route, { name: 'train' }> | Extract<Route, { name: 'review' }>;

interface Session {
  title: string;
  back: { href: string; label: string };
  mode: TrainMode | 'watch';
  lines: Line[];
}

function buildSession(route: TrainRoute): Session | null {
  const { cards } = getProgress();
  const now = Date.now();
  if (route.name === 'review') {
    return {
      title: 'Daily review',
      back: { href: href({ name: 'home' }), label: 'All courses' },
      mode: 'drill',
      lines: dueLines(COURSES, cards, now),
    };
  }
  const course = COURSE_BY_ID.get(route.courseId);
  if (!course) return null;
  const back = { href: href({ name: 'course', courseId: course.id }), label: course.name };
  if (route.lineId) {
    const line = course.lines.find((l) => l.id === route.lineId);
    if (!line) return null;
    const mode = route.mode !== 'watch' && !isDrillable(line) ? 'watch' : route.mode;
    return { title: course.name, back, mode, lines: [line] };
  }
  if (route.mode === 'watch') return null;
  const lines = route.mode === 'learn' ? learnQueue(course, cards) : drillQueue(course, cards, now);
  return { title: course.name, back, mode: route.mode, lines };
}

interface Outcome {
  line: Line;
  mode: TrainMode;
  result: DrillResult | null;
  card?: Card;
}

export function TrainerPage({ route }: { route: TrainRoute }) {
  const [session] = useState(() => buildSession(route));
  const [index, setIndex] = useState(0);
  const [modeOverride, setModeOverride] = useState<TrainMode | null>(null);
  const [run, setRun] = useState(0);
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const progress = useProgress();

  const next = useCallback(() => {
    setModeOverride(null);
    setIndex((i) => i + 1);
    setRun((r) => r + 1);
  }, []);
  const retry = useCallback((m: TrainMode) => {
    setModeOverride(m);
    setRun((r) => r + 1);
  }, []);
  const record = useCallback((o: Outcome) => setOutcomes((prev) => [...prev, o]), []);

  if (!session) return <NotFound what="line" />;

  if (session.lines.length === 0) {
    return (
      <div className="page narrow">
        <h1>Nothing due right now</h1>
        <p>
          Every line you have learned is scheduled for later. Learn something new, or drill a course anyway, since
          extra reps never hurt.
        </p>
        <p>
          <a className="button primary" href={href({ name: 'home' })}>
            Pick a course
          </a>
        </p>
      </div>
    );
  }

  if (index >= session.lines.length) {
    return <SessionSummary session={session} outcomes={outcomes} />;
  }

  const line = session.lines[index];
  const course = COURSE_BY_ID.get(line.courseId)!;
  const mode = modeOverride ?? session.mode;
  const position = session.lines.length > 1 ? `Line ${index + 1} of ${session.lines.length}` : undefined;

  if (mode === 'watch') {
    return (
      <LineViewer
        line={line}
        course={course}
        back={session.back}
        coordinates={progress.settings.coordinates}
        sound={progress.settings.sound}
      />
    );
  }

  return (
    <LineTrainer
      key={`${line.key}:${run}`}
      line={line}
      course={course}
      mode={mode}
      settings={progress.settings}
      sessionTitle={session.title}
      back={session.back}
      position={position}
      sessionProgress={{ done: index, total: session.lines.length }}
      next={nextStep(index, session.lines.length)}
      onFinished={record}
      onNext={next}
      onRetry={retry}
    />
  );
}

interface LineTrainerProps {
  line: Line;
  course: Course;
  mode: TrainMode;
  settings: Settings;
  sessionTitle: string;
  back: { href: string; label: string };
  position?: string;
  sessionProgress: { done: number; total: number };
  /** Where Next (N) goes once the line is done; null ends a single-line session with Done. */
  next: NextStep;
  onFinished: (outcome: Outcome) => void;
  onNext: () => void;
  onRetry: (mode: TrainMode) => void;
}

function LineTrainer({
  line,
  course,
  mode,
  settings,
  sessionTitle,
  back,
  position,
  sessionProgress,
  next,
  onFinished,
  onNext,
  onRetry,
}: LineTrainerProps) {
  const [state, dispatch] = useReducer(drillReducer, undefined, () => startDrill(line, mode, Date.now()));
  const [flash, setFlash] = useState<{ fen: string; from: Square; to: Square } | null>(null);
  const [finish, setFinish] = useState<{ result: DrillResult | null; card?: Card } | null>(null);
  const finished = useRef(false);

  const plies = line.plies;
  const fen = state.ply === 0 ? plies[0].fenBefore : plies[state.ply - 1].fenAfter;
  const lastPly = state.ply > 0 ? plies[state.ply - 1] : undefined;
  const expected = state.status === 'yours' ? plies[state.ply] : undefined;
  const speedOn = mode === 'drill' && settings.speedMode;
  const shownFen = flash?.fen ?? fen;

  // The opponent replies on its own after a short pause.
  useEffect(() => {
    if (state.status !== 'opponent') return;
    const delay = state.ply === 0 ? 600 : mode === 'learn' ? 700 : 400;
    const t = window.setTimeout(() => {
      const ply = plies[state.ply];
      playSound(ply.san.includes('x') ? 'capture' : 'move', settings.sound);
      dispatch({ type: 'opponentMove', now: Date.now() });
    }, delay);
    return () => window.clearTimeout(t);
  }, [state.status, state.ply, mode, plies, settings.sound]);

  // Speed mode: taking too long counts as a slip, like flagging in a real game.
  useEffect(() => {
    if (!speedOn || state.status !== 'yours' || state.slipped) return;
    const remaining = settings.moveSeconds * 1000 - (Date.now() - state.turnStartedAt);
    const t = window.setTimeout(() => {
      playSound('wrong', settings.sound);
      dispatch({ type: 'timeout' });
    }, Math.max(0, remaining));
    return () => window.clearTimeout(t);
  }, [speedOn, state.status, state.ply, state.slipped, state.turnStartedAt, settings.moveSeconds, settings.sound]);

  // Show a wrong move for a moment, then put the piece back.
  useEffect(() => {
    if (!flash) return;
    const t = window.setTimeout(() => setFlash(null), 650);
    return () => window.clearTimeout(t);
  }, [flash]);

  // Record the run once the line is complete.
  useEffect(() => {
    if (state.status !== 'done' || finished.current) return;
    finished.current = true;
    playSound('done', settings.sound);
    if (mode === 'drill') {
      const result = drillResult(state);
      const card = progressActions.recordRun(line.key, {
        grade: result.grade,
        slips: result.slips,
        moveTimes: state.moveTimes,
      });
      setFinish({ result, card });
      onFinished({ line, mode, result, card });
    } else {
      progressActions.learned(line.key);
      setFinish({ result: null });
      onFinished({ line, mode, result: null });
    }
  }, [state, mode, line, onFinished, settings.sound]);

  // Clean drills can roll straight on to the next line, or to the summary after the last one.
  useEffect(() => {
    if (!finish || !settings.autoNext || !next || mode !== 'drill' || finish.result?.slips !== 0) return;
    const t = window.setTimeout(onNext, 900);
    return () => window.clearTimeout(t);
  }, [finish, settings.autoNext, next, mode, onNext]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'h') dispatch({ type: 'hint' });
      else if (k === 'r') onRetry(mode);
      else if ((k === 'n' || k === 'enter') && finish && next) onNext();
      else return;
      e.preventDefault();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finish, next, mode, onNext, onRetry]);

  const dests = useMemo(
    () => (state.status === 'yours' && !flash ? legalDests(fen, line.side) : new Map<Square, Square[]>()),
    [state.status, flash, fen, line.side],
  );

  function handleMove(from: Square, to: Square) {
    if (state.status !== 'yours' || flash || !expected) return;
    const promotion = expected.from === from && expected.to === to ? expected.promotion : undefined;
    const mv = resolveMove(fen, from, to, promotion);
    if (!mv) return;
    if (mv.uci === expected.uci) {
      playSound(mv.captured ? 'capture' : 'move', settings.sound);
    } else {
      playSound('wrong', settings.sound);
      setFlash({ fen: mv.fenAfter, from: mv.uci.slice(0, 2) as Square, to: mv.uci.slice(2, 4) as Square });
    }
    dispatch({ type: 'userMove', uci: mv.uci, now: Date.now() });
  }

  const arrows: Arrow[] = [];
  const marks: Mark[] = [];
  if (flash) {
    marks.push({ square: flash.from, tone: 'bad' }, { square: flash.to, tone: 'bad' });
  } else if (expected) {
    if (state.hint === 2) arrows.push({ from: expected.from, to: expected.to, tone: 'good' });
    else if (state.hint === 1) marks.push({ square: expected.from, tone: 'piece' });
  }

  const sideName = line.side === 'w' ? 'White' : 'Black';
  // Notes revealed so far. In a drill, the note on the opponent's last move can give the answer away,
  // so it stays hidden until you have replied.
  const visible = plies.slice(0, state.ply).filter((p, i) => {
    if (mode === 'drill' && state.status === 'yours' && i === state.ply - 1) return false;
    return Boolean(p.comment);
  });
  const recentNotes = visible.slice(-2).reverse();

  let headline: string;
  let tone: 'neutral' | 'good' | 'bad' | 'info' = 'neutral';
  if (state.status === 'done') {
    headline = mode === 'learn' ? 'Line complete' : finish?.result?.slips === 0 ? 'Clean run' : 'Line complete';
    tone = 'good';
  } else if (state.feedback === 'wrong' && state.status === 'yours') {
    headline = 'Not this line. Play the arrowed move.';
    tone = 'bad';
  } else if (state.feedback === 'timeout' && state.status === 'yours') {
    headline = `Too slow (over ${settings.moveSeconds}s). Play the arrowed move.`;
    tone = 'bad';
  } else if (state.status === 'yours') {
    if (mode === 'learn' && expected) headline = `Play ${movePrefix(expected)}${expected.san}${expected.glyph ?? ''}`;
    else if (state.hint === 1) headline = 'Hint: move the highlighted piece';
    else headline = `${sideName} to move: find move ${expected?.moveNumber}`;
    tone = 'info';
  } else {
    headline = state.feedback === 'correct' ? 'Correct' : 'Opponent to move…';
    tone = state.feedback === 'correct' ? 'good' : 'neutral';
  }

  const upcomingNote = mode === 'learn' && expected?.comment ? expected.comment : undefined;

  return (
    <div className="page trainer">
      <div className="trainer-board">
        <Board
          fen={shownFen}
          orientation={line.side}
          dests={dests}
          lastMove={flash ? [flash.from, flash.to] : lastPly ? [lastPly.from, lastPly.to] : undefined}
          check={checkedKing(shownFen)}
          arrows={arrows}
          marks={marks}
          coordinates={settings.coordinates}
          animationKey={state.ply}
          onMove={handleMove}
          label={`${line.name}. ${sideName} to play.`}
        />
        {speedOn && state.status === 'yours' && !state.slipped && (
          <div className="move-timer" aria-hidden="true">
            <div key={state.ply} className="move-timer-fill" style={{ animationDuration: `${settings.moveSeconds}s` }} />
          </div>
        )}
      </div>

      <aside className="trainer-panel">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href={back.href}>← {back.label}</a>
          {position && <span className="muted"> · {position}</span>}
        </nav>
        {sessionProgress.total > 1 && (
          <ProgressBar value={sessionProgress.done} total={sessionProgress.total} label="Session progress" />
        )}
        <div className="line-title">
          <p className="eyebrow">
            {sessionTitle !== course.name ? `${course.name} · ` : ''}
            {mode === 'learn' ? 'Learn' : 'Drill'} as {sideName}
          </p>
          <h1>{line.name}</h1>
          <KindBadge kind={line.kind} />
        </div>

        <div className={`coach tone-${tone}`} aria-live="polite">
          <p className="headline">{headline}</p>
          {upcomingNote && <p className="note upcoming">{upcomingNote}</p>}
          {state.ply === 0 && line.intro && <p className="note">{line.intro}</p>}
          {recentNotes.map((p) => (
            <p key={p.index} className="note">
              <strong>
                {movePrefix(p)}
                {p.san}
                {p.glyph ?? ''}
              </strong>{' '}
              {p.comment}
            </p>
          ))}
        </div>

        {finish && (
          <FinishCard
            mode={mode}
            finish={finish}
            line={line}
            next={next}
            onNext={onNext}
            onRetry={onRetry}
            back={back}
          />
        )}

        <MoveList plies={plies.slice(0, state.ply)} current={state.ply - 1} />

        <div className="trainer-controls">
          <button
            type="button"
            className="button"
            onClick={() => dispatch({ type: 'hint' })}
            disabled={state.status !== 'yours' || state.hint === 2}
          >
            Hint <Kbd>H</Kbd>
          </button>
          <button type="button" className="button" onClick={() => onRetry(mode)}>
            Restart <Kbd>R</Kbd>
          </button>
          <a className="button ghost" href={lichessAnalysisUrl(fen, line.side)} target="_blank" rel="noreferrer">
            Analyse ↗
          </a>
        </div>

        <TrainerSettings settings={settings} mode={mode} />
      </aside>
    </div>
  );
}

function FinishCard({
  mode,
  finish,
  line,
  next,
  onNext,
  onRetry,
  back,
}: {
  mode: TrainMode;
  finish: { result: DrillResult | null; card?: Card };
  line: Line;
  next: NextStep;
  onNext: () => void;
  onRetry: (mode: TrainMode) => void;
  back: { href: string; label: string };
}) {
  const r = finish.result;
  return (
    <div className="finish">
      {mode === 'learn' ? (
        <p>Learned. Now play it again from memory, without arrows.</p>
      ) : r ? (
        <dl className="finish-stats">
          <div>
            <dt>Slips</dt>
            <dd>{r.slips}</dd>
          </div>
          <div>
            <dt>Avg. per move</dt>
            <dd>{r.avgSeconds.toFixed(1)}s</dd>
          </div>
          <div>
            <dt>Next review</dt>
            <dd>{finish.card ? describeDue(finish.card.due, Date.now()) : '–'}</dd>
          </div>
        </dl>
      ) : null}
      <div className="button-row">
        {mode === 'learn' ? (
          <button type="button" className="button primary" onClick={() => onRetry('drill')}>
            Drill it now
          </button>
        ) : (
          <button type="button" className="button" onClick={() => onRetry('drill')}>
            Drill again
          </button>
        )}
        {next ? (
          <button type="button" className={`button${mode === 'drill' ? ' primary' : ''}`} onClick={onNext}>
            {next === 'line' ? 'Next line' : 'Finish session'} <Kbd>N</Kbd>
          </button>
        ) : (
          <a className="button" href={back.href}>
            Done
          </a>
        )}
      </div>
      <details className="recap">
        <summary>Whole line with notes</summary>
        {line.intro && <p className="note">{line.intro}</p>}
        {line.plies
          .filter((p) => p.comment)
          .map((p) => (
            <p key={p.index} className="note">
              <strong>
                {movePrefix(p)}
                {p.san}
                {p.glyph ?? ''}
              </strong>{' '}
              {p.comment}
            </p>
          ))}
      </details>
    </div>
  );
}

function TrainerSettings({ settings, mode }: { settings: Settings; mode: TrainMode }) {
  return (
    <details className="trainer-settings">
      <summary>Settings</summary>
      <label className="check">
        <input
          type="checkbox"
          checked={settings.speedMode}
          onChange={(e) => progressActions.updateSettings({ speedMode: e.target.checked })}
        />
        Speed mode: a slow move counts as a slip{mode === 'learn' ? ' (drills only)' : ''}
      </label>
      <label className="inline">
        Seconds per move
        <select
          value={settings.moveSeconds}
          onChange={(e) => progressActions.updateSettings({ moveSeconds: Number(e.target.value) })}
        >
          {[1.5, 2, 3, 5, 8].map((s) => (
            <option key={s} value={s}>
              {s}s
            </option>
          ))}
        </select>
      </label>
      <label className="check">
        <input
          type="checkbox"
          checked={settings.autoNext}
          onChange={(e) => progressActions.updateSettings({ autoNext: e.target.checked })}
        />
        After a clean run, go straight to the next line
      </label>
      <label className="check">
        <input
          type="checkbox"
          checked={settings.sound}
          onChange={(e) => progressActions.updateSettings({ sound: e.target.checked })}
        />
        Sound
      </label>
      <label className="check">
        <input
          type="checkbox"
          checked={settings.coordinates}
          onChange={(e) => progressActions.updateSettings({ coordinates: e.target.checked })}
        />
        Board coordinates
      </label>
    </details>
  );
}

function SessionSummary({ session, outcomes }: { session: Session; outcomes: Outcome[] }) {
  const runs = firstRunPerLine(outcomes);
  const drilled = runs.filter((o) => o.mode === 'drill' && o.result);
  const clean = drilled.filter((o) => o.result!.slips === 0).length;
  const slipped = drilled.filter((o) => o.result!.slips > 0);
  return (
    <div className="page narrow summary">
      <h1>Session complete</h1>
      <p className="lede">
        {drilled.length > 0
          ? `${clean} of ${drilled.length} drilled line${drilled.length === 1 ? '' : 's'} played cleanly first time.`
          : `${runs.length} line${runs.length === 1 ? '' : 's'} learned. Drill them from memory next.`}
      </p>
      {slipped.length > 0 && (
        <>
          <h2>Lines you slipped on</h2>
          <ul>
            {slipped.map((o) => (
              <li key={o.line.key}>
                <a href={href({ name: 'train', mode: 'drill', courseId: o.line.courseId, lineId: o.line.id })}>{o.line.name}</a>{' '}
                <span className="muted">
                  ({o.result!.slips} slip{o.result!.slips === 1 ? '' : 's'})
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="button-row">
        <a className="button primary" href={session.back.href}>
          Back to {session.back.label}
        </a>
        {session.back.href !== href({ name: 'home' }) && (
          <a className="button" href={href({ name: 'home' })}>
            All courses
          </a>
        )}
      </div>
    </div>
  );
}
