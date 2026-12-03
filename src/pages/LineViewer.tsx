import { useEffect, useState } from 'react';
import { Board } from '../components/Board';
import { MoveList } from '../components/MoveList';
import { KindBadge, Kbd } from '../components/ui';
import { checkedKing } from '../lib/chessUtil';
import { isDrillable } from '../lib/course';
import { lichessAnalysisUrl } from '../lib/links';
import { movePrefix } from '../lib/movetext';
import { href } from '../lib/router';
import { playSound } from '../lib/sound';
import type { Course, Line } from '../lib/types';

interface LineViewerProps {
  line: Line;
  course: Course;
  back: { href: string; label: string };
  coordinates: boolean;
  sound: boolean;
}

/** Step through a line with its notes, like a book. */
export function LineViewer({ line, course, back, coordinates, sound }: LineViewerProps) {
  const plies = line.plies;
  const [ply, setPly] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [forward, setForward] = useState(0);

  const go = (target: number) => {
    const clamped = Math.max(0, Math.min(plies.length, target));
    if (clamped === ply) return;
    if (clamped === ply + 1) {
      setForward((f) => f + 1);
      playSound(plies[ply].san.includes('x') ? 'capture' : 'move', sound);
    }
    setPly(clamped);
  };

  useEffect(() => {
    if (!playing) return;
    if (ply >= plies.length) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => {
      setForward((f) => f + 1);
      playSound(plies[ply].san.includes('x') ? 'capture' : 'move', sound);
      setPly(ply + 1);
    }, plies[ply]?.comment ? 1800 : 900);
    return () => window.clearTimeout(t);
  }, [playing, ply, plies, sound]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight') go(ply + 1);
      else if (e.key === 'ArrowLeft') go(ply - 1);
      else if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(plies.length);
      else if (e.key === ' ') setPlaying((p) => !p);
      else return;
      e.preventDefault();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const fen = ply === 0 ? plies[0].fenBefore : plies[ply - 1].fenAfter;
  const last = ply > 0 ? plies[ply - 1] : undefined;
  const sideName = line.side === 'w' ? 'White' : 'Black';

  return (
    <div className="page trainer">
      <div className="trainer-board">
        <Board
          fen={fen}
          orientation={line.side}
          lastMove={last ? [last.from, last.to] : undefined}
          check={checkedKing(fen)}
          coordinates={coordinates}
          animationKey={forward}
          label={`${line.name}, after ${ply} moves`}
        />
      </div>
      <aside className="trainer-panel">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href={back.href}>← {back.label}</a>
        </nav>
        <div className="line-title">
          <p className="eyebrow">Watch · you play {sideName}</p>
          <h1>{line.name}</h1>
          <KindBadge kind={line.kind} />
        </div>
        <div className="coach tone-neutral" aria-live="polite">
          {ply === 0 ? (
            <>
              <p className="headline">{line.summary}</p>
              {line.intro && <p className="note">{line.intro}</p>}
            </>
          ) : (
            <>
              <p className="headline">
                {movePrefix(last!)}
                {last!.san}
                {last!.glyph ?? ''}
              </p>
              {last!.comment && <p className="note">{last!.comment}</p>}
            </>
          )}
        </div>
        <div className="viewer-controls" role="group" aria-label="Step through the line">
          <button type="button" className="button" onClick={() => go(0)} aria-label="Start">
            ⏮
          </button>
          <button type="button" className="button" onClick={() => go(ply - 1)} aria-label="Back one move">
            ◀
          </button>
          <button type="button" className="button primary" onClick={() => setPlaying((p) => !p)}>
            {playing ? 'Pause' : ply >= plies.length ? 'Done' : 'Play'}
          </button>
          <button type="button" className="button" onClick={() => go(ply + 1)} aria-label="Forward one move">
            ▶
          </button>
          <button type="button" className="button" onClick={() => go(plies.length)} aria-label="End">
            ⏭
          </button>
        </div>
        <p className="muted small">
          <Kbd>←</Kbd> <Kbd>→</Kbd> step · <Kbd>Space</Kbd> play
        </p>
        <MoveList plies={plies} current={ply - 1} onSelect={(i) => go(i + 1)} />
        <div className="trainer-controls">
          {isDrillable(line) && (
            <>
              <a className="button" href={href({ name: 'train', mode: 'learn', courseId: course.id, lineId: line.id })}>
                Learn this line
              </a>
              <a className="button" href={href({ name: 'train', mode: 'drill', courseId: course.id, lineId: line.id })}>
                Drill it
              </a>
            </>
          )}
          <a className="button ghost" href={lichessAnalysisUrl(fen, line.side)} target="_blank" rel="noreferrer">
            Analyse ↗
          </a>
        </div>
      </aside>
    </div>
  );
}
