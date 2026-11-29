import { useState } from 'react';
import { liveProjects as projects, projectCategories, liveGallery as gallery, galleryCategories } from '../content.js';
import { Head, Fill, Device, Empty } from '../ui.jsx';
import { tiltHandlers } from '../lib.js';
import Lightbox from './Lightbox.jsx';

const COVERS = ['var(--panel)', 'var(--arch)', 'var(--slate)'];

// Only categories that hold something; no bar at all when there is nothing to choose between.
function Filters({ list, value, onChange, label }) {
  if (list.length < 3) return null;
  return (
    <div className="filters" role="group" aria-label={label} data-reveal>
      {list.map((c) => <button key={c} type="button" className="filter" aria-pressed={c === value} onClick={() => onChange(c)}>{c}</button>)}
    </div>
  );
}

export function ProjectCard({ p, i }) {
  return (
    <article className="card" data-reveal>
      <a href={`#project-${p.slug}`} className="card__stage" style={{ '--cover': COVERS[i % COVERS.length] }} aria-label={`View ${p.title}`} {...tiltHandlers()}>
        <Device kind={p.device} src={p.thumbnail} alt={`${p.title} screen`} />
      </a>
      <div className="card__meta">
        <div className="tags">{p.example && <span className="tag tag--example">Example</span>}{p.categories.map((c) => <span className="tag" key={c}>{c}</span>)}</div>
        <span><Fill value={p.year}>year</Fill>, {p.status}</span>
      </div>
      <h3><a className="link" href={`#project-${p.slug}`}>{p.title}</a></h3>
      <p>{p.summary}</p>
      <p className="muted">Built with {p.tech.join(', ')}</p>
      <div className="actions">
        <a className="btn btn--sm" href={`#project-${p.slug}`} data-magnetic>View Project</a>
        {p.links.live && <a className="btn btn--sm btn--quiet" href={p.links.live} target="_blank" rel="noreferrer">Live Demo</a>}
        {p.links.github && <a className="btn btn--sm btn--quiet" href={p.links.github} target="_blank" rel="noreferrer">GitHub</a>}
      </div>
    </article>
  );
}

export function Projects() {
  const [cat, setCat] = useState(projectCategories[0]);
  const shown = cat === projectCategories[0] ? projects : projects.filter((p) => p.categories.includes(cat));
  return (
    <section className="section" id="projects" aria-labelledby="proj-h">
      <div className="wrap">
        <Head id="proj-h" title="Featured Projects">Open a project to read how it was made.</Head>
        <Filters list={projectCategories.filter((c, i) => !i || projects.some((p) => p.categories.includes(c)))} value={cat} onChange={setCat} label="Project category" />
        {shown.length
          ? <div className="cards">{shown.map((p, i) => <ProjectCard p={p} i={i} key={p.slug} />)}</div>
          : <Empty title={`No ${cat} projects yet`}>Add one to <code>projects</code> in content.js with this category.</Empty>}
      </div>
    </section>
  );
}

export function Gallery() {
  const [cat, setCat] = useState(galleryCategories[0]);
  const [open, setOpen] = useState(-1);
  const shown = cat === galleryCategories[0] ? gallery : gallery.filter((g) => g.category === cat);
  const items = shown.map((g) => ({ ...g, meta: [g.category, g.year, g.software.join(', ')].filter(Boolean).join(', ') }));
  return (
    <section className="section" id="gallery" aria-labelledby="gal-h" style={{ background: 'var(--paper-2)' }}>
      <div className="wrap">
        <Head id="gal-h" title="Design Gallery">Logos, posters, social posts, reports and layouts. Click a piece to see it full screen.</Head>
        <Filters list={galleryCategories.filter((c, i) => !i || gallery.some((g) => g.category === c))} value={cat} onChange={setCat} label="Design category" />
        {shown.length ? (
          <div className="masonry">
            {items.map((g, i) => (
              <figure className="art" key={g.title} data-reveal>
                <button type="button" onClick={() => setOpen(i)} aria-label={`Open ${g.title}`}><img src={g.image} alt="" loading="lazy" decoding="async" /></button>
                <figcaption><span>{g.title}</span><span className="muted">{g.example ? 'Example' : g.year}</span></figcaption>
              </figure>
            ))}
          </div>
        ) : <Empty title={`Nothing in ${cat} yet`}>Add work to <code>gallery</code> in content.js with this category.</Empty>}
        <Lightbox items={items} index={open} onClose={() => setOpen(-1)} onIndex={setOpen} />
      </div>
    </section>
  );
}
