// src/components/OverlayNav.jsx
import React, { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle.jsx';

// Map nav labels to exact targets
// About -> genesis, Projects -> gallery, Experience -> experience-start (inside chronicles),
// Education -> education-start (inside chronicles), Skills -> arsenal, Contact -> invitation
const LINKS = [
  { id: 'genesis', label: 'About' },
  { id: 'gallery', label: 'Projects' },
  { id: 'experience-start', label: 'Experience' },
  { id: 'education-start', label: 'Education' },
  { id: 'arsenal', label: 'Skills' },
  { id: 'invitation', label: 'Contact' },
];

const OverlayNav = () => {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((v) => !v);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleJump = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const block = (id === 'experience-start' || id === 'education-start') ? 'center' : 'start';
      el.scrollIntoView({ behavior: 'smooth', block });
    }
  };

  // Active link using IntersectionObserver
  const [active, setActive] = useState('genesis');
  useEffect(() => {
    const targets = ['genesis','gallery','arsenal','invitation'];
    const anchors = ['experience-start','education-start'];
    const entries = targets
      .map(id => document.getElementById(id))
      .filter(Boolean)
      .map(el => ({ el, id: el.id }));
    const anchorEls = anchors
      .map(id => document.getElementById(id))
      .filter(Boolean)
      .map(el => ({ el, id: el.id }));
    const io = new IntersectionObserver((obs) => {
      let topMost = null;
      for (const e of obs) {
        if (e.isIntersecting) topMost = e.target.getAttribute('id');
      }
      if (topMost) setActive(topMost);
    }, { root: null, threshold: 0.5 });
    [...entries, ...anchorEls].forEach(({ el }) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <button
        aria-label="Open navigation"
        className="hamburger"
        onClick={toggle}
      >
        <span />
        <span />
        <span />
      </button>

      {open && (
        <div className="overlay" role="dialog" aria-modal="true" onClick={() => setOpen(false)}>
          <nav className="overlay-nav" onClick={(e) => e.stopPropagation()} aria-label="Scene navigation">
            {LINKS.map((l) => (
              <button key={l.id} className="overlay-link" onClick={() => handleJump(l.id)}>
                {l.label}
              </button>
            ))}
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 12 }}>
              <ThemeToggle />
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

export default OverlayNav;


