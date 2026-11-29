import { useEffect, useRef, useState } from 'react';
import { Icon } from '../ui.jsx';

// Fullscreen preview with zoom, arrows (buttons and keys) and an optional before/after pair.
export default function Lightbox({ items, index, onClose, onIndex }) {
  const dlg = useRef(null);
  const [zoom, setZoom] = useState(false);
  const it = items[index];

  useEffect(() => {
    const d = dlg.current;
    if (it && !d.open) d.showModal();
    if (!it && d.open) d.close();
    setZoom(false);
  }, [it]);

  if (!items.length) return null;
  const go = (step) => onIndex((index + step + items.length) % items.length);
  const key = (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };

  return (
    <dialog className="lightbox" ref={dlg} onClose={onClose} onKeyDown={key} aria-label={it?.title || 'Preview'}>
      {it && (
        <>
          <div className="lightbox__bar">
            <span>{index + 1} of {items.length}</span>
            <div className="actions">
              {items.length > 1 && <button className="icon-btn" type="button" onClick={() => go(-1)} aria-label="Previous"><Icon name="left" /></button>}
              {items.length > 1 && <button className="icon-btn" type="button" onClick={() => go(1)} aria-label="Next"><Icon name="right" /></button>}
              {!it.before && <button className="icon-btn" type="button" onClick={() => setZoom(!zoom)} aria-pressed={zoom} aria-label="Zoom"><Icon name="zoom" /></button>}
              <button className="icon-btn" type="button" onClick={() => dlg.current.close()} aria-label="Close"><Icon name="close" /></button>
            </div>
          </div>
          <div className={`lightbox__view${zoom ? ' is-zoomed' : ''}`}>
            {it.before ? (
              <div className="lightbox__pair">
                <figure><img src={it.before} alt={`${it.title}, before`} /><p>Before</p></figure>
                <figure><img src={it.image} alt={`${it.title}, after`} /><p>After</p></figure>
              </div>
            ) : (
              <img src={it.image} alt={it.title} onClick={() => setZoom(!zoom)} />
            )}
          </div>
          <div className="lightbox__info">
            <div><h3>{it.title}</h3>{it.description && <p>{it.description}</p>}</div>
            {it.meta && <p>{it.meta}</p>}
          </div>
        </>
      )}
    </dialog>
  );
}
