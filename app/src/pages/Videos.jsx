import PageHead from '../components/PageHead.jsx';

const videos = [
  // Stage videos are added once their faces are blurred.
  { file: 'gentlemens-dance', title: "The gentlemen's dance", meta: 'About 8 minutes', w: 854, h: 480 },
  // { file: 'ram-leela', title: 'Ram Leela', meta: 'About 1½ minutes · faces blurred', w: 1024, h: 576 },
  // { file: 'childrens-song', title: "The children's song", meta: 'About 2 minutes · faces blurred', w: 1024, h: 576 },
];

export default function Videos() {
  const [featured, ...rest] = videos;
  return (
    <>
      <PageHead label="Videos" title="Highlights from the stage">
        Children's faces are blurred to protect their privacy.
      </PageHead>
      <section className="band">
        <div className="wrap videos">
          <figure className="featured">
            <video controls playsInline preload="none" poster={`/videos/${featured.file}.jpg`} width={featured.w} height={featured.h}>
              <source src={`/videos/${featured.file}.mp4`} type="video/mp4" />
            </video>
            <h3>{featured.title}</h3>
            <p className="meta">{featured.meta}</p>
          </figure>
          <div className="pair">
            {rest.map(v => (
              <figure key={v.file}>
                <video controls playsInline preload="none" poster={`/videos/${v.file}.jpg`} width={v.w} height={v.h}
                  style={{ aspectRatio: `${v.w} / ${v.h}`, maxHeight: '70vh', objectFit: 'contain' }}>
                  <source src={`/videos/${v.file}.mp4`} type="video/mp4" />
                </video>
                <h3>{v.title}</h3>
                <p className="meta">{v.meta}</p>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
