import { href } from '../lib/router';

export function NotFound({ what = 'page' }: { what?: string }) {
  return (
    <div className="page narrow">
      <h1>That {what} isn’t here</h1>
      <p>
        The link may be out of date. <a href={href({ name: 'home' })}>Back to all courses</a>.
      </p>
    </div>
  );
}
