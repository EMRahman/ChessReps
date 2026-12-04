import workerUrl from 'stockfish/bin/stockfish-19-lite-single.js?url&no-inline';
import wasmUrl from 'stockfish/bin/stockfish-19-lite-single.wasm?url&no-inline';

export interface OpeningVariation {
  win: number;
  draw: number;
  moves: string[];
}

/** Keep the deepest complete MultiPV iteration so the options are comparable. */
export function collectOpeningVariations(count: number) {
  let depth = 0;
  let pending = new Map<number, OpeningVariation>();
  let complete: OpeningVariation[] = [];

  return {
    add(line: string) {
      const match = line.match(
        /^info depth (\d+)\b.*? multipv (\d+)\b.*? score (?:cp|mate) -?\d+ wdl (\d+) (\d+) \d+\b.*? pv (.+)$/,
      );
      if (!match) return;
      const [, rawDepth, rawRank, win, draw, pv] = match;
      const nextDepth = Number(rawDepth);
      const rank = Number(rawRank);
      if (nextDepth < depth || rank < 1 || rank > count) return;
      if (nextDepth > depth) {
        depth = nextDepth;
        pending = new Map();
      }
      pending.set(rank, { win: Number(win), draw: Number(draw), moves: pv.trim().split(/\s+/) });
      if (pending.size !== count) return;
      const ranked = [...pending.entries()].sort(([a], [b]) => a - b).map(([, variation]) => variation);
      if (new Set(ranked.map(({ moves }) => moves[0])).size === count) {
        complete = ranked.sort((a, b) => b.win - a.win);
      }
    },
    results: () => complete,
  };
}

export function searchOpening(fen: string, count: number, signal: AbortSignal): Promise<OpeningVariation[]> {
  return new Promise((resolve, reject) => {
    signal.throwIfAborted();
    const url = new URL(workerUrl, document.baseURI);
    // Stockfish accepts an explicit WASM URL in the fragment. Vite fingerprints the two assets independently.
    url.hash = encodeURIComponent(new URL(wasmUrl, document.baseURI).href);
    const worker = new Worker(url);
    const variations = collectOpeningVariations(count);
    const timeout = window.setTimeout(() => fail(new Error('Opening analysis timed out')), 15_000);

    function stop() {
      window.clearTimeout(timeout);
      signal.removeEventListener('abort', abort);
      worker.terminate();
    }

    function fail(error: unknown) {
      stop();
      reject(error);
    }

    function abort() {
      fail(signal.reason);
    }

    signal.addEventListener('abort', abort, { once: true });
    worker.onerror = () => fail(new Error('Stockfish could not load'));
    worker.onmessage = ({ data }: MessageEvent<unknown>) => {
      if (typeof data !== 'string') return;
      if (data === 'uciok') {
        worker.postMessage(`setoption name MultiPV value ${count}`);
        worker.postMessage('setoption name UCI_ShowWDL value true');
        worker.postMessage(`position fen ${fen}`);
        worker.postMessage('go depth 14 movetime 800');
      } else if (data.startsWith('bestmove ')) {
        const results = variations.results();
        if (results.length === 0) {
          fail(new Error('Stockfish returned no opening moves'));
        } else {
          stop();
          resolve(results);
        }
      } else {
        variations.add(data);
      }
    };
    worker.postMessage('uci');
  });
}
