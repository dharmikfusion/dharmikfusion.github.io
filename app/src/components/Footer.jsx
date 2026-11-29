import { NavLink } from 'react-router-dom';
import { EMAIL } from '../data/sponsors.js';
import { links } from './Header.jsx';

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot-nav">
        <nav aria-label="Footer">
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
        </nav>
      </div>
      <div className="wrap">
        <div>
          <div className="foot-name">Dharmik Fusion Cultural Club</div>
          <div>Rooted in heritage, growing together · Erith</div>
        </div>
        <div>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a><br />
          © {new Date().getFullYear()} Dharmik Fusion Cultural Club
        </div>
      </div>
    </footer>
  );
}
