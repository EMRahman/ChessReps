import { useLayoutEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import type { Square } from 'chess.js';
import type { Side } from '../lib/types';

export type Tone = 'good' | 'bad' | 'info';

export interface Arrow {
  from: Square;
  to: Square;
  tone: Tone;
}

export interface Mark {
  square: Square;
  tone: Tone | 'piece';
}

interface BoardProps {
  fen: string;
  orientation: Side;
  /** Legal destinations per square for the pieces you may move. Empty = board is read-only. */
  dests?: Map<Square, Square[]>;
  lastMove?: [Square, Square];
  check?: Square;
  arrows?: Arrow[];
  marks?: Mark[];
  coordinates?: boolean;
  /**
   * Change this to slide the piece along lastMove (skipped when the move was just dragged there).
   * Leave it unchanged for jumps that should not animate, such as undoing a wrong move.
   */
  animationKey?: string | number;
  onMove?: (from: Square, to: Square) => void;
  label?: string;
}

const FILES = 'abcdefgh';

function squareAt(file: number, rank: number): Square {
  return `${FILES[file]}${rank + 1}` as Square;
}

/** Board coordinates (0–7 from the top-left as you look at the board). */
function toXY(sq: Square, orientation: Side): [number, number] {
  const file = FILES.indexOf(sq[0]);
  const rank = Number(sq[1]) - 1;
  return orientation === 'w' ? [file, 7 - rank] : [7 - file, rank];
}

function fromXY(x: number, y: number, orientation: Side): Square | null {
  if (x < 0 || x > 7 || y < 0 || y > 7) return null;
  return orientation === 'w' ? squareAt(x, 7 - y) : squareAt(7 - x, y);
}

/** Map of square → piece code like "wK" from a FEN. */
export function piecesFromFen(fen: string): Map<Square, string> {
  const out = new Map<Square, string>();
  const rows = fen.split(' ')[0].split('/');
  rows.forEach((row, i) => {
    const rank = 7 - i;
    let file = 0;
    for (const ch of row) {
      if (/\d/.test(ch)) {
        file += Number(ch);
      } else {
        const color = ch === ch.toUpperCase() ? 'w' : 'b';
        out.set(squareAt(file, rank), `${color}${ch.toUpperCase()}`);
        file++;
      }
    }
  });
  return out;
}

interface DragState {
  from: Square;
  pointerId: number;
  startX: number;
  startY: number;
  x: number;
  y: number;
  active: boolean;
}

export function Board({
  fen,
  orientation,
  dests,
  lastMove,
  check,
  arrows = [],
  marks = [],
  coordinates = true,
  animationKey,
  onMove,
  label,
}: BoardProps) {
  const boardRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Square | null>(null);
  const [drag, setDrag] = useState<DragState | null>(null);
  const droppedRef = useRef<string | null>(null);
  const pieces = useMemo(() => piecesFromFen(fen), [fen]);

  // Forget the selection whenever the position changes.
  const [prevFen, setPrevFen] = useState(fen);
  if (prevFen !== fen) {
    setPrevFen(fen);
    setSelected(null);
    setDrag(null);
  }

  // Slide the moved piece (and the rook when castling) from its old square.
  useLayoutEffect(() => {
    if (animationKey === undefined || !lastMove || !boardRef.current) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const key = `${lastMove[0]}${lastMove[1]}`;
    if (droppedRef.current === key) {
      droppedRef.current = null;
      return;
    }
    const moves: [Square, Square][] = [lastMove];
    const piece = pieces.get(lastMove[1]);
    if (piece?.[1] === 'K' && Math.abs(FILES.indexOf(lastMove[0][0]) - FILES.indexOf(lastMove[1][0])) === 2) {
      const rank = lastMove[1][1];
      const kingside = lastMove[1][0] === 'g';
      moves.push([`${kingside ? 'h' : 'a'}${rank}` as Square, `${kingside ? 'f' : 'd'}${rank}` as Square]);
    }
    for (const [from, to] of moves) {
      const el = boardRef.current.querySelector<HTMLElement>(`[data-square="${to}"]`);
      if (!el || typeof el.animate !== 'function') continue;
      const [fx, fy] = toXY(from, orientation);
      const [tx, ty] = toXY(to, orientation);
      el.animate(
        [{ transform: `translate(${fx * 100}%, ${fy * 100}%)` }, { transform: `translate(${tx * 100}%, ${ty * 100}%)` }],
        { duration: 170, easing: 'cubic-bezier(.25,.8,.35,1)' },
      );
    }
    // Animate only when the caller says a new move was made.
  }, [animationKey]);

  const canMove = (sq: Square) => (dests?.get(sq)?.length ?? 0) > 0;
  const targets = selected ? (dests?.get(selected) ?? []) : [];

  function pointToSquare(clientX: number, clientY: number): Square | null {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const x = Math.floor(((clientX - rect.left) / rect.width) * 8);
    const y = Math.floor(((clientY - rect.top) / rect.height) * 8);
    return fromXY(x, y, orientation);
  }

  function tryMove(from: Square, to: Square, byDrag: boolean): boolean {
    if (!dests?.get(from)?.includes(to)) return false;
    if (byDrag) droppedRef.current = `${from}${to}`;
    setSelected(null);
    onMove?.(from, to);
    return true;
  }

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const sq = pointToSquare(e.clientX, e.clientY);
    if (!sq) return;
    if (selected && sq !== selected && tryMove(selected, sq, false)) return;
    if (canMove(sq)) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setSelected(sq);
      setDrag({ from: sq, pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, x: e.clientX, y: e.clientY, active: false });
    } else {
      setSelected(null);
    }
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    const moved = Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 4;
    setDrag({ ...drag, x: e.clientX, y: e.clientY, active: drag.active || moved });
  }

  function onPointerUp(e: ReactPointerEvent<HTMLDivElement>) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    setDrag(null);
    if (!drag.active) return; // a click: the piece stays selected
    const sq = pointToSquare(e.clientX, e.clientY);
    if (sq && sq !== drag.from && tryMove(drag.from, sq, true)) return;
    if (sq !== drag.from) setSelected(null);
  }

  const markClass = new Map<Square, string[]>();
  const addClass = (sq: Square, cls: string) => markClass.set(sq, [...(markClass.get(sq) ?? []), cls]);
  if (lastMove) {
    addClass(lastMove[0], 'last');
    addClass(lastMove[1], 'last');
  }
  if (selected) addClass(selected, 'selected');
  if (check) addClass(check, 'check');
  for (const m of marks) addClass(m.square, `mark-${m.tone}`);

  const squares = [];
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const sq = fromXY(x, y, orientation)!;
      const light = (x + y) % 2 === 0;
      const classes = ['sq', light ? 'light' : 'dark', ...(markClass.get(sq) ?? [])];
      const isTarget = targets.includes(sq);
      squares.push(
        <div key={sq} className={classes.join(' ')}>
          {coordinates && x === 0 && <span className="coord rank">{sq[1]}</span>}
          {coordinates && y === 7 && <span className="coord file">{sq[0]}</span>}
          {isTarget && <span className={pieces.has(sq) ? 'target capture' : 'target'} />}
        </div>,
      );
    }
  }

  const rect = boardRef.current?.getBoundingClientRect();
  const size = rect ? rect.width / 8 : 0;

  return (
    <div
      ref={boardRef}
      className={`board${drag?.active ? ' is-dragging' : ''}${dests && dests.size > 0 ? ' is-movable' : ''}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => setDrag(null)}
      role="img"
      aria-label={label ?? 'Chess board'}
    >
      <div className="squares">{squares}</div>
      <div className="pieces">
        {[...pieces.entries()].map(([sq, code]) => {
          const [x, y] = toXY(sq, orientation);
          const dragging = drag?.active && drag.from === sq && rect;
          const style = dragging
            ? { transform: `translate(${drag.x - rect.left - size / 2}px, ${drag.y - rect.top - size / 2}px)` }
            : { transform: `translate(${x * 100}%, ${y * 100}%)` };
          return <div key={sq} data-square={sq} className={`piece ${code}${dragging ? ' dragging' : ''}`} style={style} />;
        })}
      </div>
      {arrows.length > 0 && (
        <svg className="arrows" viewBox="0 0 8 8" aria-hidden="true">
          <defs>
            {(['good', 'bad', 'info'] as Tone[]).map((t) => (
              <marker key={t} id={`head-${t}`} className={`head-${t}`} markerWidth="4" markerHeight="4" refX="2.05" refY="2" orient="auto">
                <path d="M0,0 L4,2 L0,4 Z" />
              </marker>
            ))}
          </defs>
          {arrows.map((a, i) => {
            const [fx, fy] = toXY(a.from, orientation);
            const [tx, ty] = toXY(a.to, orientation);
            const x1 = fx + 0.5;
            const y1 = fy + 0.5;
            const len = Math.hypot(tx - fx, ty - fy);
            const x2 = tx + 0.5 - ((tx - fx) / len) * 0.3;
            const y2 = ty + 0.5 - ((ty - fy) / len) * 0.3;
            return (
              <line key={i} className={`arrow arrow-${a.tone}`} x1={x1} y1={y1} x2={x2} y2={y2} markerEnd={`url(#head-${a.tone})`} />
            );
          })}
        </svg>
      )}
    </div>
  );
}
