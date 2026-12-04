import type { Side } from './types';

/** Open a position on the Lichess analysis board (free, no account needed). */
export function lichessAnalysisUrl(fen: string, orientation: Side = 'w'): string {
  const path = fen.trim().replace(/ /g, '_');
  const color = orientation === 'b' ? '?color=black' : '';
  return `https://lichess.org/analysis/standard/${path}${color}`;
}
