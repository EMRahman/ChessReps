import { useState } from 'react';
import { COURSE_BY_ID } from '../data';
import { BulletValue, KindBadge, ProgressBar, SideBadge, SoundnessBadge } from '../components/ui';
import { isDrillable, userMoveCount } from '../lib/course';
import { lichessAnalysisUrl } from '../lib/links';
import { formatMoves } from '../lib/movetext';
import { courseCounts, lineStatus } from '../lib/queue';
import { href } from '../lib/router';
import { describeDue } from '../lib/srs';
import { progressActions, useProgress } from '../lib/storage';
import { useNow } from '../lib/useNow';
import { NotFound } from './NotFound';

export function CoursePage({ courseId }: { courseId: string }) {
  const course = COURSE_BY_ID.get(courseId);
  const progress = useProgress();
  const now = useNow();
  const [confirmReset, setConfirmReset] = useState(false);
  if (!course) return <NotFound what="course" />;

  const counts = courseCounts(course, progress.cards, now);
  const related = course.related.map((id) => COURSE_BY_ID.get(id)).filter((c) => c !== undefined);
  const youAre = course.side === 'w' ? 'White' : 'Black';
  const whyTitle = course.role === 'attack' ? 'Why it works in bullet' : 'Why this is a good defence';

  function forget() {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    progressActions.forgetCourse(course!.lines.map((l) => l.key));
    setConfirmReset(false);
  }

  return (
    <div className="page course">
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href={href({ name: 'home' })}>Courses</a> <span aria-hidden="true">/</span> {course.name}
      </nav>

      <header className="course-head">
        <div className="course-title">
          <div className="badges">
            <SideBadge side={course.side} />
            <span className="badge role">{course.role === 'attack' ? 'Attack' : 'Defence'}</span>
            <SoundnessBadge soundness={course.soundness} />
            <span className="badge eco">{course.eco}</span>
          </div>
          <h1>{course.name}</h1>
          <p className="lede">{course.tagline}</p>
          <p className="meta">
            You play <strong>{youAre}</strong> · Bullet value <BulletValue value={course.bulletValue} />
          </p>
        </div>
        <div className="course-actions">
          <ProgressBar value={counts.learned} total={counts.total} label="Lines learned" />
          <p className="meta">
            {counts.learned}/{counts.total} lines learned{counts.due > 0 ? ` · ${counts.due} due` : ''}
          </p>
          <div className="button-row">
            <a className="button primary" href={href({ name: 'train', mode: 'learn', courseId: course.id })}>
              {counts.fresh > 0 ? `Learn ${counts.fresh} new line${counts.fresh === 1 ? '' : 's'}` : 'Learn again'}
            </a>
            <a className="button" href={href({ name: 'train', mode: 'drill', courseId: course.id })}>
              Drill all lines
            </a>
          </div>
        </div>
      </header>

      <div className="course-body">
        <div className="analysis">
          <section className="panel verdict">
            <h2>Verdict</h2>
            <p>{course.verdict}</p>
          </section>
          <section className="panel">
            <h2>{whyTitle}</h2>
            <ul>
              {course.why.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
          <section className="panel">
            <h2>Key ideas</h2>
            <ul>
              {course.ideas.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
          <section className="panel warn">
            <h2>Watch out</h2>
            <ul>
              {course.watchOut.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
          {related.length > 0 && (
            <section className="panel">
              <h2>The other side of the board</h2>
              <ul className="related">
                {related.map((r) => (
                  <li key={r.id}>
                    <a href={href({ name: 'course', courseId: r.id })}>{r.name}</a>{' '}
                    <span className="muted">
                      ({r.side === 'w' ? 'White' : 'Black'}, {r.role})
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <section className="lines" aria-labelledby="lines-h">
          <h2 id="lines-h">Lines</h2>
          <ol className="line-list">
            {course.lines.map((line) => {
              const drillable = isDrillable(line);
              const card = progress.cards[line.key];
              const status = lineStatus(card, now);
              const lastFen = line.plies[line.plies.length - 1].fenAfter;
              return (
                <li key={line.id} className={`line-item status-${drillable ? status : 'study'}`}>
                  <div className="line-head">
                    <KindBadge kind={line.kind} />
                    <h3>{line.name}</h3>
                  </div>
                  <p className="line-summary">{line.summary}</p>
                  <p className="line-moves">{formatMoves(line.plies)}</p>
                  <div className="line-foot">
                    <span className="line-status">
                      {!drillable
                        ? 'Watch only, not drilled'
                        : status === 'new'
                          ? `New · ${userMoveCount(line)} moves to learn`
                          : status === 'due'
                            ? 'Due now'
                            : `Next review ${describeDue(card!.due, now)}`}
                    </span>
                    <span className="button-row small">
                      <a className="button ghost" href={href({ name: 'train', mode: 'watch', courseId: course.id, lineId: line.id })}>
                        Watch
                      </a>
                      {drillable && (
                        <>
                          <a className="button ghost" href={href({ name: 'train', mode: 'learn', courseId: course.id, lineId: line.id })}>
                            Learn
                          </a>
                          <a className="button ghost" href={href({ name: 'train', mode: 'drill', courseId: course.id, lineId: line.id })}>
                            Drill
                          </a>
                        </>
                      )}
                      <a className="button ghost" href={lichessAnalysisUrl(lastFen, course.side)} target="_blank" rel="noreferrer">
                        Analyse ↗
                      </a>
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
          {counts.learned > 0 && (
            <button type="button" className="link-button" onClick={forget} onBlur={() => setConfirmReset(false)}>
              {confirmReset ? 'Click again to reset this course' : 'Reset progress for this course'}
            </button>
          )}
        </section>
      </div>
    </div>
  );
}
