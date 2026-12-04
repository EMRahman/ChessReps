import { useSyncExternalStore } from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'opening-reps' }
  | { name: 'course'; courseId: string }
  | { name: 'train'; mode: 'learn' | 'drill' | 'watch'; courseId: string; lineId?: string }
  | { name: 'review' }
  | { name: 'guide' }
  | { name: 'notfound'; path: string };

export function parseHash(hash: string): Route {
  const path = hash.replace(/^#/, '').replace(/^\/+|\/+$/g, '');
  const parts = path ? path.split('/').map(decodeURIComponent) : [];
  if (parts.length === 0) return { name: 'home' };
  const [head, a, b] = parts;
  if (head === 'opening-reps' && parts.length === 1) return { name: 'opening-reps' };
  if (head === 'course' && a && parts.length === 2) return { name: 'course', courseId: a };
  if ((head === 'learn' || head === 'drill' || head === 'watch') && a && parts.length <= 3) {
    if (head === 'watch' && !b) return { name: 'notfound', path };
    return { name: 'train', mode: head, courseId: a, lineId: b };
  }
  if (head === 'review' && parts.length === 1) return { name: 'review' };
  if (head === 'guide' && parts.length === 1) return { name: 'guide' };
  return { name: 'notfound', path };
}

export function href(route: Route): string {
  switch (route.name) {
    case 'home':
      return '#/';
    case 'opening-reps':
      return '#/opening-reps';
    case 'course':
      return `#/course/${encodeURIComponent(route.courseId)}`;
    case 'train':
      return `#/${route.mode}/${encodeURIComponent(route.courseId)}${route.lineId ? `/${encodeURIComponent(route.lineId)}` : ''}`;
    case 'review':
      return '#/review';
    case 'guide':
      return '#/guide';
    case 'notfound':
      return `#/${route.path}`;
  }
}

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => '');
  return parseHash(hash);
}
