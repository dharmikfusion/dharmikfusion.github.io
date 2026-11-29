import PageHead from '../components/PageHead.jsx';

export default function Videos() {
  return (
    <>
      <PageHead label="Videos" title="Highlights from the stage" />
      <section className="band">
        <div className="wrap videos">
          <figure className="featured">
            <video controls playsInline preload="none" poster="/videos/gentlemens-dance.jpg" width="854" height="480">
              <source src="/videos/gentlemens-dance.mp4" type="video/mp4" />
            </video>
            <h3>The gentlemen's dance</h3>
            <p className="meta">About 8 minutes</p>
          </figure>
        </div>
      </section>
    </>
  );
}
