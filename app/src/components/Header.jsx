import { useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

export const links = [
  ['/', 'Home'],
  ['/diwali-2026', 'Diwali 2026'],
  ['/gallery', 'Gallery'],
  ['/videos', 'Videos'],
  ['/sponsors', 'Sponsors'],
  ['/contact', 'Contact'],
];

// The page links are always on screen: one row on wide screens, a swipeable
// row of buttons under the logo on narrow screens.
export default function Header() {
  const { pathname } = useLocation();
  // On narrow screens, slide the current page's button into view.
  useEffect(() => {
    const nav = document.getElementById('site-nav');
    const a = nav?.querySelector('a.active');
    if (nav && a) nav.scrollLeft = a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
  }, [pathname]);
  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" to="/">
          <img src="/images/logo-mark.png" width="240" height="188" alt="" />
          <span className="brand-name"><strong>Dharmik Fusion</strong><span>Cultural Club</span></span>
        </Link>
        <nav id="site-nav" aria-label="Main">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
