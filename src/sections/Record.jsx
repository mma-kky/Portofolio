import { useState } from 'react';
import { profile, about, education, skills, experience, certificates, services, now, testimonials, hasContact } from '../content.js';
import { Head, Fill, List, Empty, Star, Timeline } from '../ui.jsx';
import Lightbox from './Lightbox.jsx';

export function Strip() {
  const words = profile.roles.slice(0, 3);
  return (
    <div className="strip">
      <ul className="wrap" aria-label="Fields">
        {words.flatMap((w, i) => [i ? <li key={`s${i}`} aria-hidden="true"><Star /></li> : null, <li key={w}>{w}</li>])}
      </ul>
    </div>
  );
}

export function About() {
  const langs = about.languages.length ? about.languages.map((l) => `${l.name} (${l.level})`) : [];
  return (
    <section className="section" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <Head id="about-h" title="About Me">{`${profile.fullName || profile.name}, ${profile.location}.`}</Head>
        <div className="about">
          <div data-reveal>
            <p className="about__lead">{about.description || profile.intro}</p>
            <div className="facts">
              {about.whyCode && <div className="fact"><h3>Why code and design</h3><p>{about.whyCode}</p></div>}
              {about.careerGoal && <div className="fact"><h3>Career goal</h3><p>{about.careerGoal}</p></div>}
              {about.vision && <div className="fact fact--wide fact--panel"><h3>Vision and motivation</h3><p>{about.vision}</p></div>}
            </div>
          </div>
          <div className="facts" style={{ marginTop: 0, alignContent: 'start' }} data-reveal>
            <div className="fact fact--wide"><h3>Education</h3><p>{education[0]?.major} at <Fill value={education[0]?.school}>your school</Fill></p></div>
            <div className="fact"><h3>Interests</h3><List items={about.interests} /></div>
            {about.hobbies.length > 0 && <div className="fact"><h3>Hobbies</h3><List items={about.hobbies} /></div>}
            {about.howIWork.length > 0 && <div className="fact"><h3>How I work</h3><List items={about.howIWork} /></div>}
            {langs.length > 0 && <div className="fact"><h3>Languages</h3><List items={langs} /></div>}
          </div>
        </div>
      </div>
    </section>
  );
}

function Details({ cols }) {
  return (
    <details>
      <summary>More detail</summary>
      <div className="entry__cols">{cols.map(([h, items]) => <div key={h}><h4>{h}</h4><List items={items} /></div>)}</div>
    </details>
  );
}

export function Education() {
  return (
    <section className="section" id="education" aria-labelledby="edu-h" style={{ background: 'var(--paper-2)' }}>
      <div className="wrap">
        <Head id="edu-h" title="Education">Where I have studied, and what I did there.</Head>
        <Timeline items={education} render={(e) => (
          <>
            <p className="entry__when"><Fill value={e.start}>start year</Fill> to <Fill value={e.end}>end year</Fill></p>
            <h3><Fill value={e.school}>School name</Fill></h3>
            <p className="muted">{e.major}</p>
            <p style={{ marginTop: 10, maxWidth: '60ch' }}><Fill value={e.description}>What you learn there</Fill></p>
            <Details cols={[['Activities', e.activities], ['Achievements', e.achievements]]} />
          </>
        )} />
      </div>
    </section>
  );
}

// Official logos (Devicon, MIT; XAMPP from Simple Icons, CC0). Skills without a logo keep a monogram.
const LOGO = { HTML: 'html5', CSS: 'css3', JavaScript: 'javascript', PHP: 'php', 'Tailwind CSS': 'tailwindcss', 'Visual Studio Code': 'vscode', 'Visual Studio': 'visualstudio', 'Android Studio': 'androidstudio', Figma: 'figma', Canva: 'canva', GitHub: 'github', XAMPP: 'xampp' };
const HUES = ['var(--slate)', 'oklch(55% 0.1 40)', 'oklch(50% 0.07 160)', 'oklch(48% 0.09 300)'];

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-h">
      <div className="wrap">
        <Head id="skills-h" title="Skills & Technology">Grouped by field. No percentages: the projects show the level.</Head>
        <div className="skill-groups">
          {skills.map((g, gi) => (
            <div className="skill-group" key={g.group} data-reveal>
              <h3>{g.group}</h3>
              <ul className="chips">
                {g.items.map((s, i) => (
                  <li className="chip" key={s} style={{ '--i': i + gi, '--c': HUES[gi % HUES.length] }}>
                    {LOGO[s]
                      ? <span className="chip__glyph chip__logo" aria-hidden="true"><img src={`logos/${LOGO[s]}.svg`} alt="" width="20" height="20" loading="lazy" /></span>
                      : <span className="chip__glyph" aria-hidden="true">{s.replace(/[^A-Z]/g, '').slice(0, 2) || s.slice(0, 2)}</span>}{s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="exp-h" style={{ background: 'var(--paper-2)' }}>
      <div className="wrap">
        <Head id="exp-h" title="Experience">Organisations, freelance work, PKL, school and client projects.</Head>
        {experience.length ? (
          <Timeline items={experience} render={(x) => (
            <>
              <p className="entry__when">{x.type}, {x.start} to {x.end}</p>
              <h3>{x.role}</h3>
              <p className="muted">{x.place}</p>
              <Details cols={[['Responsibilities', x.responsibilities], ['Contribution', x.contribution ? [x.contribution] : []], ['Result', x.result ? [x.result] : []]]} />
            </>
          )} />
        ) : (
          <Empty title="No experience listed yet">Add organisation, freelance, PKL, school-project, team or client work to <code>experience</code> in content.js. Each entry shows its role, dates, responsibilities, contribution and result on a timeline.</Empty>
        )}
      </div>
    </section>
  );
}

export function Certificates() {
  const [open, setOpen] = useState(-1);
  return (
    <section className="section" id="certificates" aria-labelledby="cert-h">
      <div className="wrap">
        <Head id="cert-h" title="Certificates & Achievements">Training, competency, seminars, competitions and awards.</Head>
        {certificates.length ? (
          <>
            <ul className="certs">
              {certificates.map((c, i) => (
                <li className="service" key={c.title} data-reveal>
                  <p className="muted">{c.type}, {c.year}</p>
                  <h3>{c.title}</h3>
                  <p>{c.issuer}</p>
                  <div className="actions">
                    {c.image && <button className="btn btn--sm btn--quiet" type="button" onClick={() => setOpen(i)}>Preview</button>}
                    {c.verifyUrl && <a className="btn btn--sm btn--quiet" href={c.verifyUrl} target="_blank" rel="noreferrer">Verify</a>}
                  </div>
                </li>
              ))}
            </ul>
            <Lightbox items={certificates.filter((c) => c.image).map((c) => ({ title: c.title, image: c.image, meta: [c.issuer, c.year].filter(Boolean).join(', ') }))} index={open} onClose={() => setOpen(-1)} onIndex={setOpen} />
          </>
        ) : (
          <Empty title="No certificates listed yet">Add each certificate to <code>certificates</code> in content.js with its issuer, year, a scan for the preview and a verification link if it has one.</Empty>
        )}
      </div>
    </section>
  );
}

export function Services() {
  const ask = (title) => dispatchEvent(new CustomEvent('prefill-need', { detail: title }));
  return (
    <section className="section" id="services" aria-labelledby="svc-h" style={{ background: 'var(--paper-2)' }}>
      <div className="wrap">
        <Head id="svc-h" title="Services">What I can help with.</Head>
        <ul className="services">
          {services.map((s, i) => (
            <li className="service" key={s.title} data-reveal style={{ background: 'var(--paper)' }}>
              <span className="service__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              {s.sample && <p className="muted"><a className="link" href={s.sample}>See an example</a></p>}
              {hasContact && <a className="btn btn--sm btn--quiet" href="#contact" onClick={() => ask(s.title)} data-magnetic>Ask about this</a>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Now() {
  return (
    <section className="section" id="now" aria-labelledby="now-h">
      <div className="wrap">
        <Head id="now-h" title="Currently Working On">What I am building and learning right now.</Head>
        <div className="now" data-reveal>
          <div><h3>Building</h3><p><Fill value={now.building} /></p></div>
          <div><h3>Learning</h3><List items={now.learning} /></div>
          <div><h3>Improving</h3><List items={now.improving} /></div>
          <div><h3>Next</h3><p><Fill value={now.next} /></p></div>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="section" id="testimonials" aria-labelledby="t-h" style={{ background: 'var(--paper-2)' }}>
      <div className="wrap">
        <Head id="t-h" title="Testimonials">Words from clients, teachers and teammates.</Head>
        {testimonials.length ? (
          <ul className="services">
            {testimonials.map((t) => (
              <li className="service" key={t.name} data-reveal style={{ background: 'var(--paper)' }}>
                <blockquote style={{ margin: 0, font: '400 1.375rem/1.35 var(--font-display)', color: 'var(--ink)' }}>{t.quote}</blockquote>
                <p className="muted">{t.name}, {t.role}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="services">
            {['A teacher', 'A client', 'A teammate'].map((who) => <Empty key={who} title="Space for a review">{who}'s words go here once they give them. Add to <code>testimonials</code> in content.js.</Empty>)}
          </div>
        )}
      </div>
    </section>
  );
}
