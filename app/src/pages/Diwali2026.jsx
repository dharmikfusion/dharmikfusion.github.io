import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead.jsx';
import { agenda } from '../data/sponsors.js';

export default function Diwali2026() {
  return (
    <>
      <PageHead label="Saturday 14 November 2026" title="Diwali Utsav 2026">
        Celebrating the festival of lights, together.
      </PageHead>

      <section className="band">
        <div className="wrap feature">
          <figure>
            <img src="/images/women-together.jpg" width="1600" height="747" alt="A large group of women in colourful saris and festive outfits together after the celebration, two children's faces blurred" />
          </figure>
          <div>
            <p className="label">The evening</p>
            <h2>Thank you, Dharmik Fusion Cultural Club</h2>
            <p>Families from across the Quarry came together for an evening of dance, song, children's performances and a shared Diwali dinner. Thank you to everyone who performed, volunteered, sponsored and joined us.</p>
            <Link to="/gallery">See the photos</Link>
          </div>
        </div>
      </section>

      <section id="programme">
        <div className="wrap programme">
          <div>
            <h2>Programme</h2>
            <p className="sub">How the evening unfolded.</p>
            <ol className="agenda">
              {agenda.map(([time, item]) => <li key={time}><time>{time}</time><span>{item}</span></li>)}
            </ol>
          </div>
          <figure className="poster">
            <a href="/images/agenda-2026.jpg" target="_blank" rel="noopener"><img src="/images/agenda-2026-sm.jpg" width="520" height="780" loading="lazy" alt="Diwali Utsav 2026 event agenda poster" /></a>
            <figcaption>The agenda poster. Tap to open full size.</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
