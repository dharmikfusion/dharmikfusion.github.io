import { useRef, useState } from 'react';

// Masonry photo wall with a tap-to-enlarge lightbox.
export default function PhotoWall({ photos }) {
  const dlg = useRef(null);
  const [active, setActive] = useState(null);

  function open(p) {
    setActive(p);
    if (dlg.current && typeof dlg.current.showModal === 'function') dlg.current.showModal();
  }
  function close() { dlg.current?.close(); }

  return (
    <>
      <div className="wall">
        {photos.map(p => (
          <figure key={p.name}>
            <button type="button" onClick={() => open(p)}>
              <img src={`/images/${p.name}-sm.jpg`} width={p.w} height={p.h} loading="lazy" alt={p.alt} />
            </button>
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={dlg} aria-label="Photo" onClick={e => { if (e.target === dlg.current) close(); }}>
        <button className="btn close" type="button" onClick={close}>Close</button>
        {active && <img src={`/images/${active.name}.jpg`} alt={active.alt} />}
        {active && <p>{active.caption}</p>}
      </dialog>
    </>
  );
}
