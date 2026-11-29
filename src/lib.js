import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

const mq = (q) => typeof matchMedia === 'function' && matchMedia(q).matches;
export const reducedMotion = () => mq('(prefers-reduced-motion: reduce)');
export const finePointer = () => mq('(hover: hover) and (pointer: fine)');

// Low-power devices and browsers without WebGL get the still hero instead of the 3D scene.
export function canRun3D() {
  if (reducedMotion()) return false;
  if ((navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) < 4) return false;
  const c = document.createElement('canvas');
  return !!(c.getContext('webgl2') || c.getContext('webgl'));
}

// Hash routing: '#resume' and '#project-<slug>' are pages; any other hash is a section on home.
export function useRoute() {
  const read = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h === 'resume') return { view: 'resume' };
    if (h.startsWith('project-')) return { view: 'project', slug: h.slice(8) };
    return { view: 'home', section: h };
  };
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => setRoute(read());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return route;
}

// Fade-up reveals and the parallax layers for whatever page is mounted under `root`.
export function useScrollMotion(root, key) {
  useEffect(() => {
    if (!root.current || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, { y: 28, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      });
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        gsap.to(el, { yPercent: Number(el.dataset.parallax), ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
      });
      gsap.utils.toArray('.timeline').forEach((el) => {
        gsap.fromTo(el.querySelector('.timeline__fill'), { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 60%', scrub: true } });
      });
    }, root);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [root, key]);
}

// Magnetic pull on buttons marked data-magnetic (desktop pointers only).
export function useMagnetic() {
  useEffect(() => {
    if (reducedMotion() || !finePointer()) return;
    const move = (e) => {
      const el = e.target.closest?.('[data-magnetic]');
      if (!el) return;
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: 'power3.out' });
    };
    const out = (e) => {
      const el = e.target.closest?.('[data-magnetic]');
      if (el && !el.contains(e.relatedTarget)) gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    };
    addEventListener('pointermove', move);
    addEventListener('pointerout', out);
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerout', out); };
  }, []);
}

// 3D tilt toward the pointer for an element, with its children lifted by translateZ in CSS.
export function tiltHandlers() {
  if (reducedMotion() || !finePointer()) return {};
  return {
    onPointerMove(e) {
      const el = e.currentTarget, r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`;
    },
    onPointerLeave(e) { e.currentTarget.style.transform = ''; },
  };
}

export function readTheme() {
  try { return localStorage.getItem('theme'); } catch { return null; }
}
export function saveTheme(t) {
  try { localStorage.setItem('theme', t); } catch { /* private mode: the choice lasts for this visit */ }
}
