import { Link } from 'react-router-dom';
import { sponsorGroups } from '../data/sponsors.js';

const sections = [
  ['/diwali-2026', 'images/women-together-sm.jpg', 'Diwali 2026', 'The story and programme of our Diwali Utsav, Saturday 14 November 2026.'],
  ['/gallery', 'images/lotus-backdrop-friends-sm.jpg', 'Gallery', 'Photos from Diwali 2026 and from where it all began in 2023.'],
  ['/videos', 'videos/gentlemens-dance.jpg', 'Videos', "Highlights from the stage, including the gentlemen's dance."],
  ['/sponsors', 'images/awards-presentation-sm.jpg', 'Sponsors', 'Meet the businesses who made it possible, and find out how to join them.'],
];

export default function Home() {
  const logos = sponsorGroups.flatMap(g => g.sponsors);
  return (
    <>
      <div className="wrap hero">
        <h1 className="sr-only">Dharmik Fusion Cultural Club</h1>
        <picture>
          <source media="(max-width: 640px)" srcSet="/images/banner-sm.jpg" />
          <img src="/images/banner.jpg" width="1600" height="800" alt="Dharmik Fusion Cultural Club banner with the lotus logo and the tagline Rooted in heritage, growing together" />
        </picture>
      </div>

      <div className="wrap intro">
        <p className="label">Erith community cultural club</p>
        <p className="script">Rooted in heritage, growing together</p>
        <div className="divider" aria-hidden="true"><span></span></div>
        <p className="lead">Dharmik Fusion Cultural Club brings neighbours together to celebrate the festivals, food, music and dance of India, and to share them with everyone in our community.</p>
        <Link className="btn" to="/contact">Get connected</Link>
      </div>

      <section className="band">
        <div className="wrap">
          <h2>Explore</h2>
          <p className="sub">Catch up on our latest celebration.</p>
          <div className="cards">
            {sections.map(([to, img, title, text]) => (
              <Link key={to} className="card-link" to={to}>
                <img src={`/${img}`} alt="" loading="lazy" />
                <div><h3>{title}</h3><p>{text}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap center">
          <p className="label">With thanks to</p>
          <h2>Our Diwali 2026 sponsors</h2>
          <p className="sub" style={{ marginInline: 'auto' }}>Six local businesses helped make our celebration possible.</p>
          <div className="logo-strip">
            {logos.map(s => <img key={s.logo} src={`/images/sponsor-${s.logo}.jpg`} alt={`${s.name} logo`} loading="lazy" />)}
          </div>
          <p style={{ marginTop: 24 }}><Link className="btn" to="/sponsors">Meet our sponsors</Link></p>
        </div>
      </section>
    </>
  );
}
