import { Link, useLocation } from 'react-router-dom';
import { links } from './Header.jsx';

// "Previous / Next page" buttons at the bottom of every page.
export default function PageNext() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/';
  const i = links.findIndex(([to]) => to === path);
  if (i < 0) return null;
  const prev = links[i - 1];
  const next = links[i + 1];
  return (
    <div className="wrap page-next">
      {prev ? <Link className="btn btn-ghost" to={prev[0]}>← {prev[1]}</Link> : <span />}
      {next && <Link className="btn" to={next[0]}>Next: {next[1]} →</Link>}
    </div>
  );
}
