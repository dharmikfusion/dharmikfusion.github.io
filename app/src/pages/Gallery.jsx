import { useSearchParams } from 'react-router-dom';
import PageHead from '../components/PageHead.jsx';
import PhotoWall from '../components/PhotoWall.jsx';
import { photos2026, photos2023 } from '../data/photos.js';

const years = { '2026': photos2026, '2023': photos2023 };

export default function Gallery() {
  const [params, setParams] = useSearchParams();
  const year = params.get('year') === '2023' ? '2023' : '2026';

  return (
    <>
      <PageHead label="Gallery" title={`Diwali ${year} photos`}>
        Tap a photo to see it larger. Children's faces are blurred to protect their privacy.
      </PageHead>
      <section className="band">
        <div className="wrap">
          <div className="tabs" role="tablist" aria-label="Choose a year">
            {Object.keys(years).map(y => (
              <button key={y} type="button" role="tab" className="tab" aria-selected={y === year}
                onClick={() => setParams(y === '2026' ? {} : { year: y })}>
                Diwali {y}
              </button>
            ))}
          </div>
          <PhotoWall key={year} photos={years[year]} />
        </div>
      </section>
    </>
  );
}
