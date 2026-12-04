import { COURSES, SECTIONS } from '../data';
import { BulletValue, ProgressBar, SideBadge, SoundnessBadge } from '../components/ui';
import { courseCounts, dueLines } from '../lib/queue';
import { href } from '../lib/router';
import { useProgress } from '../lib/storage';
import { useNow } from '../lib/useNow';

export function HomePage() {
  const progress = useProgress();
  const now = useNow();
  const due = dueLines(COURSES, progress.cards, now).length;
  const learned = Object.keys(progress.cards).length;
  const s = progress.stats;
  const accuracy = s.runs > 0 ? Math.round((s.cleanRuns / s.runs) * 100) : null;
  const avgMove = s.movesPlayed > 0 ? (s.totalMoveMs / s.movesPlayed / 1000).toFixed(1) : null;

  return (
    <div className="page home">
      <section className="hero">
        <div className="hero-text">
          <h1>Opening reps for 1-minute chess</h1>
          <p className="lede">
            In bullet the opening is played on reflex. Drill sharp attacking starts, sound defences and the
            antidotes to the cheapos you meet every day, until the right move comes in under a second.
          </p>
          <div className="hero-actions">
            {due > 0 ? (
              <a className="button primary" href={href({ name: 'review' })}>
                Review {due} due line{due === 1 ? '' : 's'}
              </a>
            ) : (
              <a className="button primary" href={href({ name: 'course', courseId: 'fried-liver' })}>
                Start with the Fried Liver
              </a>
            )}
            <a className="button" href={href({ name: 'opening-reps' })}>
              Optimal Opening Reps
            </a>
            <a className="button" href={href({ name: 'guide' })}>
              How it works
            </a>
          </div>
        </div>
        <dl className="stats">
          <div>
            <dt>Lines learned</dt>
            <dd>{learned}</dd>
          </div>
          <div>
            <dt>Due now</dt>
            <dd>{due}</dd>
          </div>
          <div>
            <dt>Clean runs</dt>
            <dd>{accuracy === null ? '–' : `${accuracy}%`}</dd>
          </div>
          <div>
            <dt>Avg. per move</dt>
            <dd>{avgMove === null ? '–' : `${avgMove}s`}</dd>
          </div>
          <div>
            <dt>Day streak</dt>
            <dd>{s.streak}</dd>
          </div>
        </dl>
      </section>

      {SECTIONS.map((section) => {
        const courses = COURSES.filter((c) => c.side === section.side && c.role === section.role);
        if (courses.length === 0) return null;
        return (
          <section key={section.id} className="section" aria-labelledby={`h-${section.id}`}>
            <div className="section-head">
              <h2 id={`h-${section.id}`}>{section.title}</h2>
              <p>{section.blurb}</p>
            </div>
            <div className="card-grid">
              {courses.map((course) => {
                const counts = courseCounts(course, progress.cards, now);
                return (
                  <a key={course.id} className="course-card" href={href({ name: 'course', courseId: course.id })}>
                    <div className="card-top">
                      <SideBadge side={course.side} />
                      <SoundnessBadge soundness={course.soundness} />
                      {counts.due > 0 && <span className="badge due">{counts.due} due</span>}
                    </div>
                    <h3>{course.name}</h3>
                    <p className="eco">{course.eco}</p>
                    <p className="tagline">{course.tagline}</p>
                    <div className="card-bottom">
                      <span className="bullet-label">
                        Bullet value <BulletValue value={course.bulletValue} />
                      </span>
                      <span className="count">
                        {counts.learned}/{counts.total} lines
                      </span>
                    </div>
                    <ProgressBar value={counts.learned} total={counts.total} label={`${course.name} progress`} />
                  </a>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
