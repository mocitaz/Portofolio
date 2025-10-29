// src/components/HeaderStrip.jsx
import React from 'react';

const LINKS = [
  { id: 'genesis', label: 'About' },
  { id: 'gallery', label: 'Projects' },
  { id: 'experience-start', label: 'Experience' },
  { id: 'education-start', label: 'Education' },
  { id: 'arsenal', label: 'Skills' },
  { id: 'invitation', label: 'Contact' },
];

const HeaderStrip = () => {
  const handleJump = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const block = (id === 'experience-start' || id === 'education-start') ? 'center' : 'start';
    el.scrollIntoView({ behavior: 'smooth', block });
  };

  const [active, setActive] = React.useState('genesis');
  React.useEffect(() => {
    const ids = ['genesis','gallery','arsenal','invitation','experience-start','education-start'];
    const elements = ids.map(id => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
      });
    }, { threshold: 0.5 });
    elements.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="header-strip" role="navigation" aria-label="Primary">
      <button className="brand" onClick={() => handleJump('genesis')} aria-label="Go to About">
        Luthfi Fauzi
      </button>
      <div className="header-links">
        {LINKS.map((l) => {
          const isActive = active === l.id;
          return (
            <button key={l.id} className={`header-link ${isActive?'active':''}`} onClick={() => handleJump(l.id)}>
              {l.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default HeaderStrip;


