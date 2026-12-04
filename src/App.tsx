import { useEffect } from 'react';
import { COURSES } from './data';
import { dueLines } from './lib/queue';
import { href, useRoute } from './lib/router';
import { useProgress } from './lib/storage';
import { useNow } from './lib/useNow';
import { CoursePage } from './pages/CoursePage';
import { GuidePage } from './pages/GuidePage';
import { HomePage } from './pages/HomePage';
import { NotFound } from './pages/NotFound';
import { OpeningRepsPage } from './pages/OpeningRepsPage';
import { TrainerPage } from './pages/TrainerPage';

export function App() {
  const route = useRoute();
  const progress = useProgress();
  const now = useNow();
  const due = dueLines(COURSES, progress.cards, now).length;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.name, route.name === 'course' ? route.courseId : '']);

  let page;
  switch (route.name) {
    case 'home':
      page = <HomePage />;
      break;
    case 'opening-reps':
      page = <OpeningRepsPage />;
      break;
    case 'course':
      page = <CoursePage courseId={route.courseId} />;
      break;
    case 'train':
    case 'review':
      // A new key per URL starts a fresh session.
      page = <TrainerPage key={window.location.hash} route={route} />;
      break;
    case 'guide':
      page = <GuidePage />;
      break;
    default:
      page = <NotFound />;
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href={href({ name: 'home' })}>
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="28" height="28" />
          <span>ChessReps</span>
        </a>
        <nav className="site-nav" aria-label="Main">
          <a href={href({ name: 'home' })} aria-current={route.name === 'home' ? 'page' : undefined}>
            Courses
          </a>
          <a href={href({ name: 'opening-reps' })} aria-current={route.name === 'opening-reps' ? 'page' : undefined}>
            Opening reps
          </a>
          <a href={href({ name: 'review' })} aria-current={route.name === 'review' ? 'page' : undefined}>
            Review{due > 0 && <span className="nav-count">{due}</span>}
          </a>
          <a href={href({ name: 'guide' })} aria-current={route.name === 'guide' ? 'page' : undefined}>
            Guide
          </a>
        </nav>
      </header>
      <main id="main">{page}</main>
      <footer className="site-footer">
        <p>
          Lines checked with Stockfish 19. Practise them here, then play them on reflex.{' '}
          <a href={href({ name: 'guide' })}>How it works and credits</a>.
        </p>
      </footer>
    </>
  );
}
