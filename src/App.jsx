import { useEffect, useRef, useState } from 'react';
import { profile, has } from './content.js';
import { useRoute, useScrollMotion, useMagnetic, gsap, reducedMotion, finePointer, readTheme, saveTheme } from './lib.js';
import { Icon } from './ui.jsx';
import Hero from './sections/Hero.jsx';
import { Strip, About, Education, Skills, Experience, Certificates, Services, Now, Testimonials } from './sections/Record.jsx';
import { Projects, Gallery } from './sections/Work.jsx';
import Contact from './sections/Contact.jsx';
import ProjectPage from './pages/ProjectPage.jsx';
import ResumePage from './pages/ResumePage.jsx';

const show = ([id]) => has[id] !== false;
const MENU = [['home', 'Home'], ['about', 'About Me'], ['education', 'Education'], ['skills', 'Skills'], ['projects', 'Projects'], ['gallery', 'Design Gallery'], ['experience', 'Experience'], ['certificates', 'Certificates'], ['contact', 'Contact']];

function Logo() {
  return <a className="logo" href="#home"><span className="logo__mark" aria-hidden="true">{profile.title[0]}</span>{profile.title}</a>;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(readTheme);
  const dark = theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;

  useEffect(() => { if (theme) document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 8);
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  const toggle = () => { const t = dark ? 'light' : 'dark'; saveTheme(t); setTheme(t); };

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="wrap nav__row">
        <Logo />
        <nav className={`nav__links${open ? ' is-open' : ''}`} id="menu" aria-label="Main" onClick={() => setOpen(false)}>
          {MENU.filter(show).map(([id, label]) => <a className="link" key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="nav__tools">
          <button className="icon-btn" type="button" onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}><Icon name={dark ? 'sun' : 'moon'} /></button>
          <a className="btn btn--sm" href={profile.cv} download data-magnetic><Icon name="download" />Download CV</a>
          <button className="icon-btn nav__menu" type="button" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <Logo />
        <nav aria-label="Footer">{[['about', 'About'], ['projects', 'Projects'], ['gallery', 'Gallery'], ['resume', 'Resume'], ['contact', 'Contact']].filter(show).map(([id, l]) => <a className="link" key={id} href={`#${id}`}>{l}</a>)}</nav>
        <nav aria-label="Social media">{profile.socials.filter((s) => s.url).map((s) => <a className="link" key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>)}</nav>
        <small>&copy; {new Date().getFullYear()} {profile.fullName || profile.name}</small>
        <button className="icon-btn" type="button" onClick={() => scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' })} aria-label="Back to top"><Icon name="up" /></button>
      </div>
    </footer>
  );
}

function Cursor() {
  const ring = useRef(null);
  useEffect(() => {
    if (!finePointer() || reducedMotion()) return;
    const el = ring.current;
    const x = gsap.quickTo(el, 'x', { duration: 0.25, ease: 'power3.out' }), y = gsap.quickTo(el, 'y', { duration: 0.25, ease: 'power3.out' });
    const move = (e) => { x(e.clientX); y(e.clientY); el.classList.add('is-on'); el.classList.toggle('is-hover', !!e.target.closest?.('a, button, select, summary, label')); };
    const leave = () => el.classList.remove('is-on');
    addEventListener('pointermove', move);
    document.addEventListener('pointerleave', leave);
    return () => { removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); };
  }, []);
  return <div className="cursor" ref={ring} aria-hidden="true"><span /></div>;
}

function Loader() {
  const el = useRef(null);
  const [done, setDone] = useState(reducedMotion);
  useEffect(() => {
    if (done) return;
    const tl = gsap.timeline({ onComplete: () => setDone(true) });
    tl.from('.loader__mark', { scaleY: 0, duration: 0.45, ease: 'power3.out' })
      .to(el.current, { opacity: 0, duration: 0.35, ease: 'power2.in' }, '+=0.1');
    return () => tl.kill();
  }, [done]);
  return done ? null : <div className="loader" ref={el} aria-hidden="true"><div className="loader__mark" /></div>;
}

export default function App() {
  const route = useRoute();
  const main = useRef(null);
  const key = route.view + (route.slug || '');
  useScrollMotion(main, key);
  useMagnetic();

  // land on the right place after each route change
  useEffect(() => {
    const target = route.view === 'home' && route.section && document.getElementById(route.section);
    if (target) target.scrollIntoView();
    else scrollTo(0, 0);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); main.current.focus(); }}>Skip to content</a>
      <Loader />
      <Cursor />
      <Nav />
      <main id="main" ref={main} tabIndex={-1} className="page" key={key}>
        {route.view === 'project' ? <ProjectPage slug={route.slug} />
          : route.view === 'resume' ? <ResumePage />
          : (
            <>
              <Hero />
              <Strip />
              <About />
              <Education />
              <Skills />
              {has.projects && <Projects />}
              {has.gallery && <Gallery />}
              {has.experience && <Experience />}
              {has.certificates && <Certificates />}
              <Services />
              {has.now && <Now />}
              {has.testimonials && <Testimonials />}
              <Contact />
            </>
          )}
      </main>
      <Footer />
    </>
  );
}
