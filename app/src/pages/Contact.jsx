import { useState } from 'react';
import PageHead from '../components/PageHead.jsx';
import { EMAIL } from '../data/sponsors.js';

export default function Contact() {
  const [toast, setToast] = useState('');

  function copy() {
    const done = () => setToast('Email address copied');
    const fallback = () => {
      const el = document.getElementById('email');
      const r = document.createRange(); r.selectNodeContents(el);
      const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      setToast('Address selected. Press copy on your device.');
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(EMAIL).then(done, fallback);
    else fallback();
  }

  return (
    <>
      <PageHead label="Join us" title="Get connected" />
      <section className="band">
        <div className="wrap connect">
          <p>Would you like to join the club, perform, volunteer or sponsor an event? We'd love to hear from you. Get in touch by email:</p>
          <p className="email" id="email">{EMAIL}</p>
          <div className="actions">
            <a className="btn" href={`mailto:${EMAIL}`}>Email us</a>
            <button className="btn btn-ghost" type="button" onClick={copy}>Copy email address</button>
          </div>
          <p className="toast" aria-live="polite">{toast}</p>
        </div>
      </section>
    </>
  );
}
