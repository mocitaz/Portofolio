// src/components/ContactModal.jsx
import React, { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes, faUser, faEnvelope, faCommentDots } from '@fortawesome/free-solid-svg-icons';
import './ProjectModal.css';

const ContactModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [trap, setTrap] = useState('');
  const [cooldownUntil, setCooldownUntil] = useState(0);

  const panelRef = useRef(null);
  const prevActiveRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    prevActiveRef.current = document.activeElement;
    const panel = panelRef.current;
    if (!panel) return;
    const focusable = panel.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    first?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose?.(); }
      if (e.key === 'Tab') {
        if (focusable.length === 0) return;
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); prevActiveRef.current?.focus?.(); };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  const validate = () => {
    const next = { name: '', email: '', message: '' };
    if (!name || name.trim().length < 2) next.name = 'Please enter at least 2 characters.';
    if (!email || !validateEmail(email)) next.email = 'Please enter a valid email address.';
    if (!message || message.trim().length < 12) next.message = 'Please enter at least 12 characters.';
    setErrors(next);
    return !next.name && !next.email && !next.message;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      setStatus('loading');
      if (trap || Date.now() < cooldownUntil) {
        setStatus('success');
        setTimeout(() => setStatus('idle'), 1500);
        return;
      }
      const endpoint = 'https://formsubmit.co/ajax/luthfafiwork@gmail.com';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      setName(''); setEmail(''); setMessage(''); setErrors({ name: '', email: '', message: '' });
      setCooldownUntil(Date.now() + 20000);
    } catch (_) {
      setStatus('error');
    } finally {
      setTimeout(() => setStatus('idle'), 2500);
    }
  };

  const stop = (e) => e.stopPropagation();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        ref={panelRef}
        className="modal-content contact-modal"
        onClick={stop}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Close">
          <FontAwesomeIcon icon={faTimes} />
        </button>
        <div className="contact-header">
          <div className="contact-header-inner">
            <h2 id="contact-title">Let’s build together</h2>
            <span className="contact-badge">Open to Work</span>
          </div>
        </div>
        <div className="modal-text-content">
          <p style={{ marginTop: 0, color: 'var(--secondary-text-color)', marginBottom: 12 }}>Leave your contact and a short message.</p>
          <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: 10 }}>
            <div className="icon-field">
              <span className="icon"><FontAwesomeIcon icon={faUser} /></span>
              <input
                type="text"
                placeholder="Your name"
                aria-label="Name"
                value={name}
                onChange={(e)=>{ setName(e.target.value); if (errors.name) setErrors({...errors, name: ''}); }}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'c-err-name' : undefined}
                className={errors.name ? 'input-error' : ''}
                style={{ width: '100%', border: '1px solid var(--border-color)', background: 'var(--surface-color)', color: 'var(--primary-text-color)', borderRadius: 10, padding: '10px 12px 10px 36px' }}
                required
              />
              {errors.name && <small id="c-err-name" style={{ color: '#dc2626' }}>{errors.name}</small>}
            </div>
            <div className="icon-field">
              <span className="icon"><FontAwesomeIcon icon={faEnvelope} /></span>
              <input
                type="email"
                placeholder="Your email"
                aria-label="Email"
                value={email}
                onChange={(e)=>{ setEmail(e.target.value); if (errors.email) setErrors({...errors, email: ''}); }}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'c-err-email' : undefined}
                className={errors.email ? 'input-error' : ''}
                style={{ width: '100%', border: '1px solid var(--border-color)', background: 'var(--surface-color)', color: 'var(--primary-text-color)', borderRadius: 10, padding: '10px 12px 10px 36px' }}
                required
              />
              {errors.email && <small id="c-err-email" style={{ color: '#dc2626' }}>{errors.email}</small>}
            </div>
            <div className="icon-field">
              <span className="icon"><FontAwesomeIcon icon={faCommentDots} /></span>
              <textarea
                placeholder="Your message"
                aria-label="Message"
                value={message}
                onChange={(e)=>{ setMessage(e.target.value); if (errors.message) setErrors({...errors, message: ''}); }}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'c-err-message' : undefined}
                className={errors.message ? 'input-error' : ''}
                style={{ width: '100%', minHeight: 90, border: '1px solid var(--border-color)', background: 'var(--surface-color)', color: 'var(--primary-text-color)', borderRadius: 10, padding: '10px 12px 10px 36px', resize: 'vertical' }}
                required
              />
              {errors.message && <small id="c-err-message" style={{ color: '#dc2626' }}>{errors.message}</small>}
            </div>
            <input type="text" value={trap} onChange={(e)=>setTrap(e.target.value)} style={{position:'absolute', left:'-9999px'}} tabIndex={-1} aria-hidden />
            <button className="btn btn-primary" type="submit" disabled={status==='loading'} onMouseMove={(e)=>{
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
              e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
            }}>
              {status==='loading' ? 'Sending...' : 'Send'}
            </button>
          </form>
          {status==='success' && <div style={{ marginTop: 8, color: 'green' }}>Thanks! I will reach out soon.</div>}
          {status==='error' && <div style={{ marginTop: 8, color: 'crimson' }}>Oops, failed to send. Try again later.</div>}
        </div>
      </div>
    </div>
  );
};

export default ContactModal;

