import type { ReactNode } from 'react';
import type { Course, LineKind, Side, Soundness } from '../lib/types';

export function SideBadge({ side }: { side: Side }) {
  return (
    <span className={`badge side-${side}`} title={side === 'w' ? 'You play White' : 'You play Black'}>
      <span className="side-dot" aria-hidden="true" />
      {side === 'w' ? 'White' : 'Black'}
    </span>
  );
}

const SOUNDNESS_LABEL: Record<Soundness, string> = {
  sound: 'Sound',
  playable: 'Playable',
  dubious: 'Dubious',
};

export function SoundnessBadge({ soundness }: { soundness: Soundness }) {
  return (
    <span className={`badge sound-${soundness}`} title="Objective verdict with best play">
      {SOUNDNESS_LABEL[soundness]}
    </span>
  );
}

export function BulletValue({ value }: { value: number }) {
  return (
    <span className="bullet-value" title={`Bullet value ${value} of 5`} aria-label={`Bullet value ${value} of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < value ? 'pip on' : 'pip'} aria-hidden="true" />
      ))}
    </span>
  );
}

const KIND_LABEL: Record<LineKind, string> = { main: 'Main line', trap: 'Trap', watch: 'Study' };

export function KindBadge({ kind }: { kind: LineKind }) {
  return <span className={`badge kind-${kind}`}>{KIND_LABEL[kind]}</span>;
}

export function RoleLabel({ course }: { course: Pick<Course, 'role' | 'side'> }) {
  return <>{course.role === 'attack' ? 'Attack' : 'Defence'}</>;
}

export function ProgressBar({ value, total, label }: { value: number; total: number; label?: string }) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={value} aria-label={label}>
      <div className="progress-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="kbd">{children}</kbd>;
}
