// src/scenes/SceneChronicles.jsx
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { experienceData } from '../data/experienceData.js';
import { educationData } from '../data/educationData.js';

const SceneChronicles = () => {
  const [mode, setMode] = useState('experience'); // 'experience' | 'education'
  const [index, setIndex] = useState(0);
  const containerRef = useRef(null);

  const items = mode === 'experience' ? experienceData : educationData;
  const total = items.length;
  const active = items[Math.max(0, Math.min(index, total - 1))] || null;

  useEffect(() => { setIndex(0); }, [mode]);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, mode, total]);

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <div ref={containerRef} className="scene-chronicles">
      <div id="experience-start" className="spot-anchor" />
      <div id="education-start" className="spot-anchor" />

      <div className="chronicles-spotlight" role="region" aria-label="Experience and Education">
        <div className="spotlight-tabs" role="tablist" aria-label="Mode selector">
          <button role="tab" aria-selected={mode==='experience'} className={`tab ${mode==='experience'?'active':''}`} onClick={()=>setMode('experience')}>Experience</button>
          <button role="tab" aria-selected={mode==='education'} className={`tab ${mode==='education'?'active':''}`} onClick={()=>setMode('education')}>Education</button>
        </div>

        <div className="spotlight-card" aria-live="polite">
          {active && (
            <>
              {active.logo && <img src={active.logo} alt="" className="spotlight-logo" />}
              <h4 className="spotlight-title">{active.role || active.degree}</h4>
              <div className="spotlight-meta">{(active.company || active.institution) ?? ''} {active.date ? `• ${active.date}`: ''}</div>
              {active.description && <p className="spotlight-desc">{active.description}</p>}
            </>
          )}
        </div>

        <div className="spotlight-nav">
          <button className="btn" onClick={prev} aria-label="Previous">Prev</button>
          <div className="dots" aria-hidden="true">
            {Array.from({ length: total }).map((_, i) => (
              <span key={i} className={`dot ${i===index?'active':''}`} />
            ))}
          </div>
          <button className="btn" onClick={next} aria-label="Next">Next</button>
        </div>
      </div>

      <div className="world-map" aria-hidden="true">
        <div className="map-pin" style={{ left: '60%', top: '68%' }} />
      </div>
    </div>
  );
};

export default SceneChronicles;


