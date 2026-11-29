import PageHead from '../components/PageHead.jsx';
import { sponsorGroups, whySponsor, tiers, EMAIL } from '../data/sponsors.js';

export default function Sponsors() {
  return (
    <>
      <PageHead label="Thank you" title="Meet our sponsors">
        Our celebrations happen because local businesses stand with us. Heartfelt thanks to the six sponsors and partners who made Diwali Utsav 2026 possible. Please support them in return.
      </PageHead>

      <section id="sponsors">
        <div className="wrap">
          <div className="sponsor-group">
            {sponsorGroups.map(g => (
              <div key={g.title}>
                <h3 className={`tier-head${g.gold ? ' gold-head' : ''}`}>{g.title}</h3>
                <div className={`sponsors${g.sponsors.length === 1 ? ' one' : ''}`}>
                  {g.sponsors.map(s => (
                    <article className="sponsor" key={s.logo}>
                      <img className="logo" src={`/images/sponsor-${s.logo}.jpg`} alt={`${s.name} logo`} loading="lazy" />
                      <div>
                        <h3>{s.name}</h3>
                        <p>{s.body}</p>
                        {s.details?.map(d => <p className="addr" key={d}>{d}</p>)}
                        {s.link && <a href={s.link.href} target="_blank" rel="noopener">{s.link.label}</a>}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <figure className="poster thanks-poster">
            <a href="/images/sponsors-2026.jpg" target="_blank" rel="noopener"><img src="/images/sponsors-2026-sm.jpg" width="520" height="696" loading="lazy" alt="Diwali Utsav 2026 thank-you poster for our sponsors and partners" /></a>
            <figcaption>Our thank-you poster to all six sponsors. Tap to open full size.</figcaption>
          </figure>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="label">Become a sponsor</p>
          <h2>Why sponsor us?</h2>
          <div className="stats" aria-label="Our Diwali celebration at a glance">
            <div><strong>~100</strong><span>guests and families</span></div>
            <div><strong>Live</strong><span>cultural performances</span></div>
            <div><strong>Music</strong><span>dance and festive fun</span></div>
            <div><strong>Feast</strong><span>veg and non-veg dinner</span></div>
          </div>
          <div className="whys">
            {whySponsor.map(([h, p]) => <div className="why" key={h}><h4>{h}</h4><p>{p}</p></div>)}
          </div>

          <h3 className="block-title">Ways to partner with us</h3>
          <div className="tiers">
            {tiers.map(([cls, h, p]) => <div className={`tier ${cls}`} key={h}><h4>{h}</h4><p>{p}</p></div>)}
          </div>

          <div className="pitch">
            <p>Want to reach local families and be part of the celebration? We'd love to talk.</p>
            <a className="btn" href={`mailto:${EMAIL}?subject=Sponsoring%20Dharmik%20Fusion%20Cultural%20Club`}>Become a sponsor</a>
          </div>
        </div>
      </section>
    </>
  );
}
