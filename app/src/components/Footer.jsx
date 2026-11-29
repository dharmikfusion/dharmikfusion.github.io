import { EMAIL } from '../data/sponsors.js';

export default function Footer() {
  return (
    <footer>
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
