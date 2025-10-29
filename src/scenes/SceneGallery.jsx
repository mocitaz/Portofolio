// src/scenes/SceneGallery.jsx
import React, { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { projectsData } from '../data/projectsData.js';
import ProjectModal from '../components/ProjectModal.jsx';
import { toProjectHash } from '../components/FullProjectView.jsx';

const SceneGallery = () => {
  const [active, setActive] = useState(null);
  const rootRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: rootRef, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-65%']);

  const cards = useMemo(() => projectsData.slice(0, 8), []);

  return (
    <div ref={rootRef} className="scene-gallery">
      <motion.div className="gallery-row" style={{ x }}>
        {cards.map((p, idx) => (
          <motion.article
            key={`${p.title}-${idx}`}
            className="project-card cinematic"
            initial={{ rotateY: -18, opacity: 0.85 }}
            whileInView={{ rotateY: 0, opacity: 1 }}
            viewport={{ amount: 0.5, once: false }}
            transition={{ type: 'spring', stiffness: 140, damping: 18 }}
          >
            <div className="project-card-media" />
            <div className="project-card-body">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              {p.technologies && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, opacity: 0.8 }}>
                  {p.technologies.slice(0, 4).map((t, i) => (
                    <span key={i} style={{ border: '1px solid var(--border-color)', padding: '2px 6px', borderRadius: 999 }}>{t}</span>
                  ))}
                </div>
              )}
              <div className="project-actions">
                <button className="btn" onClick={() => setActive(p)}>Quick View</button>
                <button className="btn ghost" onClick={() => { window.location.hash = toProjectHash(p.title); }}>Full View</button>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
      <ProjectModal project={active} onClose={() => setActive(null)} />
    </div>
  );
};

export default SceneGallery;


