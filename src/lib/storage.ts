import { useSyncExternalStore } from 'react';
import { newCard, schedule, type Card, type Grade } from './srs';

export interface Settings {
  sound: boolean;
  /** Count a move as a slip if you take longer than moveSeconds. */
  speedMode: boolean;
  moveSeconds: number;
  coordinates: boolean;
  /** Go straight to the next line after a clean run. */
  autoNext: boolean;
}

export interface Stats {
  runs: number;
  cleanRuns: number;
  movesPlayed: number;
  slips: number;
  totalMoveMs: number;
  /** Days in a row with at least one drill, ending on lastDay. */
  streak: number;
  lastDay: string;
}

export interface Progress {
  version: 1;
  cards: Record<string, Card>;
  stats: Stats;
  settings: Settings;
}

const KEY = 'chessreps:v1';

export const DEFAULT_SETTINGS: Settings = {
  sound: true,
  speedMode: false,
  moveSeconds: 3,
  coordinates: true,
  autoNext: false,
};

const EMPTY_STATS: Stats = {
  runs: 0,
  cleanRuns: 0,
  movesPlayed: 0,
  slips: 0,
  totalMoveMs: 0,
  streak: 0,
  lastDay: '',
};

export function emptyProgress(): Progress {
  return { version: 1, cards: {}, stats: { ...EMPTY_STATS }, settings: { ...DEFAULT_SETTINGS } };
}

/** Accepts anything (old saves, hand-edited imports) and returns a well-formed Progress. */
export function normalizeProgress(raw: unknown): Progress {
  const base = emptyProgress();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<Progress>;
  const cards: Record<string, Card> = {};
  if (r.cards && typeof r.cards === 'object') {
    for (const [k, c] of Object.entries(r.cards)) {
      if (c && typeof c === 'object' && Number.isFinite(c.due) && Number.isFinite(c.ease)) {
        cards[k] = {
          due: c.due,
          interval: Number.isFinite(c.interval) ? c.interval : 0,
          ease: c.ease,
          reps: Number.isFinite(c.reps) ? c.reps : 0,
          lapses: Number.isFinite(c.lapses) ? c.lapses : 0,
          lastReviewed: Number.isFinite(c.lastReviewed) ? c.lastReviewed : c.due,
          lastGrade: c.lastGrade,
        };
      }
    }
  }
  const stats = { ...base.stats };
  if (r.stats && typeof r.stats === 'object') {
    for (const key of Object.keys(stats) as (keyof Stats)[]) {
      const v = r.stats[key];
      if (typeof v === typeof stats[key]) (stats as Record<string, unknown>)[key] = v;
    }
  }
  const settings = { ...base.settings };
  if (r.settings && typeof r.settings === 'object') {
    for (const key of Object.keys(settings) as (keyof Settings)[]) {
      const v = r.settings[key];
      if (typeof v === typeof settings[key]) (settings as Record<string, unknown>)[key] = v;
    }
  }
  return { version: 1, cards, stats, settings };
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * Accepts only a ChessReps progress export (what the Export button writes) and throws on anything else:
 * another app's JSON, `{}`, `null` or a damaged file. Importing replaces the whole save, so a wrong file
 * must never get as far as normalizeProgress, which would quietly turn it into empty progress.
 */
export function parseProgressExport(raw: unknown): Progress {
  if (!isRecord(raw) || raw.version !== 1 || !isRecord(raw.cards) || !isRecord(raw.stats) || !isRecord(raw.settings)) {
    throw new Error('Not a ChessReps progress export.');
  }
  for (const card of Object.values(raw.cards)) {
    if (!isRecord(card) || !Number.isFinite(card.due) || !Number.isFinite(card.ease)) {
      throw new Error('The progress export contains a damaged line.');
    }
  }
  return normalizeProgress(raw);
}

function load(): Progress {
  try {
    const text = localStorage.getItem(KEY);
    return text ? normalizeProgress(JSON.parse(text)) : emptyProgress();
  } catch {
    return emptyProgress();
  }
}

let state: Progress | null = null;
const listeners = new Set<() => void>();

function current(): Progress {
  if (!state) state = load();
  return state;
}

function commit(next: Progress) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private mode or storage full: progress lives for this tab only.
  }
  for (const l of listeners) l();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = load();
      listener();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, current, current);
}

export function getProgress(): Progress {
  return current();
}

export function localDay(ms: number): string {
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function nextStreak(stats: Stats, now: number): Pick<Stats, 'streak' | 'lastDay'> {
  const today = localDay(now);
  if (stats.lastDay === today) return { streak: stats.streak, lastDay: today };
  const yesterday = localDay(now - 24 * 60 * 60 * 1000);
  return { streak: stats.lastDay === yesterday ? stats.streak + 1 : 1, lastDay: today };
}

export const progressActions = {
  /** Mark a line as learned (it becomes due for drilling straight away). */
  learned(lineKey: string, now = Date.now()) {
    const p = current();
    if (p.cards[lineKey]) return;
    commit({ ...p, cards: { ...p.cards, [lineKey]: newCard(now) } });
  },

  recordRun(
    lineKey: string,
    run: { grade: Grade; slips: number; moveTimes: number[] },
    now = Date.now(),
  ) {
    const p = current();
    const card = schedule(p.cards[lineKey], run.grade, now);
    const s = p.stats;
    commit({
      ...p,
      cards: { ...p.cards, [lineKey]: card },
      stats: {
        ...s,
        ...nextStreak(s, now),
        runs: s.runs + 1,
        cleanRuns: s.cleanRuns + (run.slips === 0 ? 1 : 0),
        movesPlayed: s.movesPlayed + run.moveTimes.length,
        slips: s.slips + run.slips,
        totalMoveMs: s.totalMoveMs + run.moveTimes.reduce((a, b) => a + b, 0),
      },
    });
    return card;
  },

  updateSettings(patch: Partial<Settings>) {
    const p = current();
    commit({ ...p, settings: { ...p.settings, ...patch } });
  },

  forgetCourse(lineKeys: string[]) {
    const p = current();
    const cards = { ...p.cards };
    for (const k of lineKeys) delete cards[k];
    commit({ ...p, cards });
  },

  replaceAll(next: Progress) {
    commit(normalizeProgress(next));
  },

  resetAll() {
    commit({ ...emptyProgress(), settings: current().settings });
  },
};
