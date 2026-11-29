import { profile, about, education, skills, experience, certificates } from '../content.js';
import { Fill, List, Icon } from '../ui.jsx';

export default function ResumePage() {
  return (
    <div className="wrap section" style={{ paddingTop: 40 }}>
      <div className="actions" style={{ marginBottom: 28 }}>
        <a className="back link" href="#home" style={{ margin: 0 }}>Back to home</a>
        <a className="btn btn--sm btn--quiet" href={profile.cv} target="_blank" rel="noreferrer" style={{ marginLeft: 'auto' }}>Preview CV (PDF)</a>
        <a className="btn btn--sm" href={profile.cv} download><Icon name="download" />Download CV</a>
      </div>
      <article className="resume" id="resume-sheet">
        <header>
          <div><h1>{profile.fullName || profile.name}</h1><p className="muted">SMK student, Rekayasa Perangkat Lunak</p></div>
          <p className="muted" style={{ textAlign: 'right' }}><Fill value={profile.email}>email</Fill><br />{profile.location}</p>
        </header>
        <section><h2>Profile</h2><p>{about.description || profile.intro}</p></section>
        <section><h2>Education</h2><div>{education.map((e, i) => <p key={i}><b style={{ color: 'var(--ink)' }}><Fill value={e.school}>School name</Fill></b><br />{e.major}, <Fill value={e.start}>start</Fill> to <Fill value={e.end}>end</Fill></p>)}</div></section>
        <section><h2>Experience</h2>{experience.length ? <div>{experience.map((x, i) => <p key={i}><b style={{ color: 'var(--ink)' }}>{x.role}</b>, {x.place} ({x.start} to {x.end})</p>)}</div> : <p><em className="fill">To be added</em></p>}</section>
        <section><h2>Skills</h2><div>{skills.map((g) => <p key={g.group}><b style={{ color: 'var(--ink)' }}>{g.group}:</b> {g.items.join(', ')}</p>)}</div></section>
        <section><h2>Certificates</h2><List items={certificates.map((c) => `${c.title}, ${c.issuer} (${c.year})`)} /></section>
        <section style={{ borderBottom: 0 }}><h2>Contact</h2><p>{[['Email', profile.email], ['WhatsApp', profile.whatsapp], ...profile.socials.map((s) => [s.label, s.url])].map(([k, v]) => <span key={k}>{k}: <Fill value={v} /><br /></span>)}</p></section>
      </article>
    </div>
  );
}
