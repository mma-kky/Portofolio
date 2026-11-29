import { useEffect, useState } from 'react';
import { profile, services, hasContact } from '../content.js';

const NEEDS = [...services.map((s) => s.title), 'Collaboration', 'Something else'];

export default function Contact() {
  const [need, setNeed] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const on = (e) => setNeed(e.detail);
    addEventListener('prefill-need', on);
    return () => removeEventListener('prefill-need', on);
  }, []);

  // No server: the message is handed to WhatsApp (or email) with everything filled in.
  const submit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    [...form.elements].forEach((el) => el.willValidate && el.setAttribute('aria-invalid', String(!el.checkValidity())));
    const bad = [...form.elements].find((el) => el.willValidate && !el.checkValidity());
    if (bad) { setStatus(`Check the ${bad.name} field: ${bad.validationMessage}`); bad.focus(); return; }
    const d = Object.fromEntries(new FormData(form));
    const text = `Hi ${profile.name}, I'm ${d.name} (${d.email}).\nNeed: ${d.need}\nSubject: ${d.subject}\n\n${d.message}`;
    if (profile.whatsapp) {
      window.open(`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      setStatus('WhatsApp opened with your message. Press send there to deliver it.');
    } else if (profile.email) {
      location.href = `mailto:${profile.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(text)}`;
      setStatus(`Your email app should open. If it does not, write to ${profile.email}.`);
    }
  };

  const channels = [
    ['Email', profile.email], ['WhatsApp', profile.whatsapp && `+${profile.whatsapp}`],
    ...profile.socials.map((s) => [s.label, s.url]), ['Location', profile.location], ['Availability', profile.availability],
  ].filter(([, v]) => v);

  return (
    <section className="section" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <div className="panel contact" data-reveal>
          <div>
            <h2 id="contact-h">Say hello.</h2>
            <p style={{ marginTop: 18, maxWidth: '34ch', fontSize: 'var(--text-lg)' }}>{hasContact ? 'Tell me what you need and I will get back to you.' : 'My email and WhatsApp will be listed here soon.'}</p>
            <ul className="channels">
              {channels.map(([k, v]) => <li key={k}><span>{k}</span><span>{/^https?:/.test(v) ? <a className="link" href={v} target="_blank" rel="noreferrer">{v.replace(/^https?:\/\//, '')}</a> : v}</span></li>)}
            </ul>
          </div>
          {hasContact && <form className="form" onSubmit={submit} noValidate>
            <label className="field"><span>Name</span><input id="f-name" name="name" autoComplete="name" required /></label>
            <label className="field"><span>Email</span><input id="f-email" name="email" type="email" autoComplete="email" required /></label>
            <label className="field field--wide"><span>Subject</span><input id="f-subject" name="subject" required /></label>
            <label className="field field--wide"><span>What do you need?</span>
              <select id="f-need" name="need" value={need} onChange={(e) => setNeed(e.target.value)} required>
                <option value="" disabled>Choose one</option>
                {NEEDS.map((n) => <option key={n}>{n}</option>)}
              </select>
            </label>
            <label className="field field--wide"><span>Message</span><textarea id="f-message" name="message" required minLength={10} /></label>
            <div className="actions"><button className="btn" type="submit" data-magnetic>Send message</button></div>
            <p className="form__status" role="status">{status}</p>
          </form>}
        </div>
      </div>
    </section>
  );
}
