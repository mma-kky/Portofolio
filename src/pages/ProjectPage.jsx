import { liveProjects as projects } from '../content.js';
import { Fill, List, Device } from '../ui.jsx';

const Text = ({ v }) => <p><Fill value={v} /></p>;
const Shots = ({ list, label }) => list.length
  ? <div className="shots">{list.map((src, i) => <img key={src} src={src} alt={`${label} ${i + 1}`} loading="lazy" decoding="async" />)}</div>
  : <p><em className="fill">Add images to this list in content.js</em></p>;

export default function ProjectPage({ slug }) {
  const p = projects.find((x) => x.slug === slug);
  if (!p) return (
    <div className="wrap section"><h1>Project not found</h1><p style={{ marginTop: 16 }}><a className="link" href="#projects">Back to all projects</a></p></div>
  );
  const c = p.caseStudy;
  const chapters = [
    ['overview', 'Overview', <Text v={c.overview} />],
    ['context', 'Background and problem', <div className="chapter__grid"><div><h3>Background</h3><Text v={c.background} /></div><div><h3>The problem</h3><Text v={c.problem} /></div><div><h3>Goal</h3><Text v={c.goal} /></div><div><h3>Who it is for</h3><Text v={c.audience} /></div></div>],
    ['role', 'My role', <Text v={c.role} />],
    ['solution', 'Solution and features', <div className="chapter__grid"><div><h3>Solution</h3><Text v={c.solution} /></div><div><h3>Main features</h3><List items={c.features} /></div></div>],
    ['process', 'Design process', <><List items={c.process} /><h3 style={{ margin: '28px 0 12px' }}>Wireframes</h3><Shots list={c.wireframes} label="Wireframe" /></>],
    ['flow', 'User flow and data', <div className="chapter__grid"><div><h3>User flow</h3>{c.userFlow ? <img src={c.userFlow} alt="User flow diagram" loading="lazy" /> : <Text />}</div><div><h3>Database / ERD</h3>{c.erd ? <img src={c.erd} alt="Entity relationship diagram" loading="lazy" /> : <Text />}</div></div>],
    ['screens', 'Interface', <Shots list={c.screens} label="Screen" />],
    ['docs', 'Documentation', <Shots list={c.documentation} label="Documentation photo" />],
    ['challenges', 'Challenges', <Text v={c.challenges} />],
    ['result', 'Result', <Text v={c.result} />],
    ['next', 'Evaluation and next steps', <Text v={c.nextSteps} />],
  ];
  return (
    <article>
      <header className="wrap case-hero">
        <a className="back link" href="#projects">Back to projects</a>
        <div className="tags">{p.example && <span className="tag tag--example">Example</span>}{p.categories.map((x) => <span className="tag" key={x}>{x}</span>)}</div>
        <h1>{p.title}</h1>
        <p style={{ maxWidth: '56ch', fontSize: 'var(--text-lg)' }}>{p.summary}</p>
        <div className="card__stage" style={{ marginTop: 40, aspectRatio: '16 / 8', '--cover': 'var(--panel)' }}>
          <div style={{ width: p.device === 'phone' ? '100%' : '62%', display: 'grid', placeItems: 'center' }}><Device kind={p.device} src={p.thumbnail} alt={`${p.title} screen`} /></div>
        </div>
        <dl className="case-meta">
          <div><dt>Year</dt><dd><Fill value={p.year} /></dd></div>
          <div><dt>Status</dt><dd>{p.status}</dd></div>
          <div><dt>Built with</dt><dd>{p.tech.join(', ')}</dd></div>
          <div><dt>Links</dt><dd>{p.links.live || p.links.github ? <>{p.links.live && <a className="link" href={p.links.live} target="_blank" rel="noreferrer">Live demo</a>} {p.links.github && <a className="link" href={p.links.github} target="_blank" rel="noreferrer">GitHub</a>}</> : <Fill />}</dd></div>
        </dl>
      </header>
      <div className="wrap case-body">
        <nav className="toc" aria-label="Case study sections">{chapters.map(([id, t]) => <a key={id} href={`#project-${p.slug}`} onClick={(e) => { e.preventDefault(); document.getElementById(`c-${id}`)?.scrollIntoView(); }}>{t}</a>)}</nav>
        <div>{chapters.map(([id, t, body]) => <section className="chapter" id={`c-${id}`} key={id} data-reveal><h2>{t}</h2>{body}</section>)}</div>
      </div>
    </article>
  );
}
