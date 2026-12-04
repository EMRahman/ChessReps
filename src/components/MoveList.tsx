import type { Ply } from '../lib/types';

interface MoveListProps {
  plies: Ply[];
  /** Index of the highlighted ply, -1 for none. */
  current: number;
  onSelect?: (index: number) => void;
}

/** Two-column move list (number, white, black). */
export function MoveList({ plies, current, onSelect }: MoveListProps) {
  if (plies.length === 0) return <div className="move-list empty">No moves yet</div>;
  const rows: { n: number; w?: Ply; b?: Ply }[] = [];
  for (const p of plies) {
    if (p.color === 'w' || rows.length === 0) rows.push({ n: p.moveNumber });
    const row = rows[rows.length - 1];
    if (p.color === 'w') row.w = p;
    else row.b = p;
  }
  const cell = (p?: Ply) => {
    if (!p) return <span className="mv empty">…</span>;
    const label = `${p.san}${p.glyph ?? ''}`;
    const cls = `mv${p.index === current ? ' current' : ''}${p.comment ? ' has-note' : ''}`;
    return onSelect ? (
      <button type="button" className={cls} onClick={() => onSelect(p.index)}>
        {label}
      </button>
    ) : (
      <span className={cls}>{label}</span>
    );
  };
  return (
    <ol className="move-list">
      {rows.map((r) => (
        <li key={r.n}>
          <span className="n">{r.n}.</span>
          {cell(r.w)}
          {cell(r.b)}
        </li>
      ))}
    </ol>
  );
}
