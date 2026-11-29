import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const links = [
  ['/', 'Home'],
  ['/diwali-2026', 'Diwali 2026'],
  ['/gallery', 'Gallery'],
  ['/videos', 'Videos'],
  ['/sponsors', 'Sponsors'],
  ['/contact', 'Contact'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" to="/">
          <img src="/images/logo-mark.png" width="240" height="188" alt="" />
          <span className="brand-name"><strong>Dharmik Fusion</strong><span>Cultural Club</span></span>
        </Link>
        <button className="menu-btn" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(o => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" aria-label="Main" className={open ? 'open' : ''}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
