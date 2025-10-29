// src/components/WelcomeModal.jsx
import React, { useEffect, useContext, useRef } from 'react';
import { ThemeContext } from '../context/ThemeContext.jsx';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import './ProjectModal.css';

const WelcomeModal = ({ isOpen, onClose, variant }) => {
  const { theme } = useContext(ThemeContext);
  const resolvedVariant = variant || (theme === 'dark' ? 'black' : 'white');
  const panelRef = useRef(null);
  const prevActiveRef = useRef(null);

  // Trap focus & Escape close
  useEffect(() => {
    if (!isOpen) return;
    prevActiveRef.current = document.activeElement;
    const panel = panelRef.current;
    if (!panel) return;
    const focusable = panel.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    first?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose?.();
      }
      if (e.key === 'Tab') {
        if (focusable.length === 0) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      if (prevActiveRef.current && prevActiveRef.current.focus) {
        prevActiveRef.current.focus();
      }
    };
  }, [isOpen, onClose]);
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const stop = (e) => e.stopPropagation();

  return (
    <div className="modal-overlay welcome-overlay" onClick={onClose}>
      <div
        ref={panelRef}
        className={`modal-content contact-modal welcome-modal variant-${resolvedVariant}`}
        onClick={stop}
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Close">
          <FontAwesomeIcon icon={faTimes} />
        </button>
        <div className="contact-header">
          <div className="contact-header-inner">
            <div className="title-wrap" style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div className="lottie-badge">
                <lottie-player src="https://assets10.lottiefiles.com/packages/lf20_cg3qj0kh.json" background="transparent" speed="1" style={{ width: 32, height: 32 }} loop autoplay></lottie-player>
              </div>
              <h2 id="welcome-title" style={{ margin: 0 }}>Welcome</h2>
            </div>
            <span className="contact-badge">Enjoy the tour</span>
          </div>
        </div>
        <div className="modal-text-content" style={{ textAlign: 'center' }}>
          <p style={{ marginTop: 0, color: 'var(--secondary-text-color)', marginBottom: 16 }}>
            Hi! Thanks for visiting my portfolio. Feel free to explore my projects, experience, and get in touch.
          </p>
          <div className="modal-actions" style={{ display: 'flex', gap: 10, justifyContent: 'center', alignItems:'center', flexWrap:'wrap' }}>
            <button className="btn btn-primary" onClick={onClose}>Enter</button>
            <a className="btn btn-ghost" href="/Luthfi-Fauzi-CV.pdf" target="_blank" rel="noopener noreferrer">Download CV</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;

