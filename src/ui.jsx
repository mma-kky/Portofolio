// Small shared pieces used by every section.

const paths = {
  sun: 'M12 4V2m0 20v-2m8-8h2M2 12h2m13.66-5.66 1.41-1.41M4.93 19.07l1.41-1.41m0-11.32L4.93 4.93m14.14 14.14-1.41-1.41M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z',
  moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  left: 'M15 18l-6-6 6-6',
  right: 'M9 18l6-6-6-6',
  up: 'M6 15l6-6 6 6',
  download: 'M12 4v11m0 0-4-4m4 4 4-4M5 20h14',
  zoom: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4M11 8v6m-3-3h6',
};

export function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

// Shows a value, or a dashed blank when content.js has none yet.
export function Fill({ value, children = 'To be added' }) {
  return value ? value : <em className="fill">{children}</em>;
}

export function List({ items, empty = 'To be added' }) {
  if (!items?.length) return <p><em className="fill">{empty}</em></p>;
  return <ul className="bullets">{items.map((x) => <li key={x}>{x}</li>)}</ul>;
}

export function Head({ id, title, children }) {
  return (
    <div className="head" data-reveal>
      <h2 id={id}>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export function Empty({ title, children }) {
  return <div className="empty" data-reveal><b>{title}</b>{children}</div>;
}

export function Star() {
  return <svg className="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0z" /></svg>;
}

export function Device({ kind, src, alt }) {
  if (kind === 'none') return src ? <img src={src} alt={alt} loading="lazy" /> : null;
  const screen = src ? <img src={src} alt={alt} loading="lazy" decoding="async" /> : <div className="screen-blank">Screenshot goes here</div>;
  if (kind === 'phone') return <div className="device phone"><div className="phone__screen">{screen}</div></div>;
  return <div className="device laptop"><div className="laptop__screen">{screen}</div><div className="laptop__base" /></div>;
}

export function Timeline({ items, render }) {
  return (
    <div className="timeline">
      <div className="timeline__line" aria-hidden="true"><div className="timeline__fill" /></div>
      <ol>{items.map((it, i) => <li className="entry" key={i} data-reveal>{render(it)}</li>)}</ol>
    </div>
  );
}
