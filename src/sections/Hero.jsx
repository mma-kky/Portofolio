import { useEffect, useRef, useState } from 'react';
import { profile, has } from '../content.js';
import { gsap, reducedMotion, canRun3D } from '../lib.js';

function RotatingRole() {
  const [i, setI] = useState(0);
  const word = useRef(null);
  useEffect(() => {
    if (reducedMotion() || profile.roles.length < 2) return;
    const id = setInterval(() => {
      gsap.to(word.current, {
        yPercent: -100, opacity: 0, duration: 0.35, ease: 'power2.in',
        onComplete: () => { setI((n) => (n + 1) % profile.roles.length); gsap.fromTo(word.current, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }); },
      });
    }, 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="role">
      {profile.fullName || profile.name}, SMK software engineering student, into <span className="role__word" ref={word} aria-hidden="true">{profile.roles[i]}</span>
      <span className="sr">{profile.roles.join(', ')}</span>
    </p>
  );
}

export default function Hero() {
  const root = useRef(null), canvas = useRef(null);
  const [scene, setScene] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion()) return;
      gsap.from('.hero h1 .ch', { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.06, delay: 0.5 });
      gsap.from('.hero [data-in]', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, delay: 0.8 });
      gsap.from('.stage', { y: 40, opacity: 0, duration: 1.1, ease: 'power3.out', delay: 0.6 });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!canRun3D()) return;
    let stop, cancelled = false;
    import('./HeroScene.js').then(({ startScene }) => {
      if (cancelled) return;
      stop = startScene(canvas.current);
      setScene(true);
    }).catch(() => {});
    return () => { cancelled = true; stop?.(); };
  }, []);

  return (
    <section className="hero" id="home" ref={root} aria-labelledby="name">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <h1 id="name" aria-label={profile.title}>
            {[...profile.title].map((c, i) => <span key={i} style={{ display: 'inline-block', overflow: 'clip', verticalAlign: 'top', paddingBottom: '0.06em' }}><span className="ch" style={{ display: 'inline-block' }} aria-hidden="true">{c}</span></span>)}
          </h1>
          <div data-in><RotatingRole /></div>
          <p className="hero__headline" data-in>{profile.headline}</p>
          <div className="actions" data-in>
            {has.projects && <a className="btn" href="#projects" data-magnetic>Explore My Projects</a>}
            <a className={has.projects ? 'btn btn--quiet' : 'btn'} href="#contact" data-magnetic>Contact Me</a>
          </div>
        </div>
        <div className="stage">
          <canvas className="stage__canvas" ref={canvas} aria-hidden="true" style={{ opacity: scene ? 1 : 0, transition: 'opacity 600ms' }} />
          <div className="arch-line" data-parallax="-8" aria-hidden="true" />
          <div className="arch" aria-hidden="true" />
          <figure className="portrait">
            <img src={profile.photo} width="711" height="1197" alt={`${profile.name} in a black suit and tan shirt, smiling and making a shaka sign`} fetchpriority="high" />
          </figure>
        </div>
      </div>
    </section>
  );
}
