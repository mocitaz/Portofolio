// src/components/Lanyard.jsx
import React, { useEffect, useRef } from 'react';
import './Lanyard.css';

const Lanyard = () => {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      el.style.setProperty('--rx', `${dy * -6}deg`);
      el.style.setProperty('--ry', `${dx * 6}deg`);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div className="lanyard-wrap">
      <div className="lanyard-string" aria-hidden="true" />
      <div ref={cardRef} className="lanyard-card" role="img" aria-label="Developer badge swinging">
        <div className="lanyard-slot" />
        <div className="lanyard-text">
          <div className="lanyard-name">Luthfi Fauzi</div>
          <div className="lanyard-role">Software Developer</div>
        </div>
      </div>
    </div>
  );
};

export default Lanyard;


