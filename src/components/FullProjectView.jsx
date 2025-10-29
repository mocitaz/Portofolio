// src/components/FullProjectView.jsx
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { projectsData } from '../data/projectsData.js';

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const useProjectFromHash = () => {
  const parse = () => {
    const h = window.location.hash || '';
    const match = h.match(/^#project\/(.+)$/);
    if (!match) return null;
    const slug = match[1];
    const idx = projectsData.findIndex((p) => slugify(p.title) === slug);
    return idx >= 0 ? projectsData[idx] : null;
  };
  const [project, setProject] = useState(() => (typeof window !== 'undefined' ? parse() : null));
  useEffect(() => {
    const onHash = () => setProject(parse());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return project;
};

const FullProjectView = () => {
  const project = useProjectFromHash();
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => { if (e.key === 'Escape') history.back(); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project]);

  useEffect(() => { closeBtnRef.current?.focus(); }, [project]);

  if (!project) return null;

  return (
    <div className="fpv-overlay" role="dialog" aria-modal="true" aria-label={`Full view for ${project.title}`}>
      <div className="fpv-panel">
        <div className="fpv-head">
          <h2 className="fpv-title">{project.title}</h2>
          {project.year && <span className="fpv-chip">{project.year}</span>}
        </div>
        {Array.isArray(project.technologies) && (
          <div className="fpv-tags" aria-label="Technologies">
            {project.technologies.map((t, i) => (
              <span key={i} className="fpv-tag">{t}</span>
            ))}
          </div>
        )}
        <div className="fpv-columns">
          <div>
            <h4>Overview</h4>
            <p>{project.detailedDescription || project.description}</p>
          </div>
          {!!(project.highlights && project.highlights.length) && (
            <div>
              <h4>Highlights</h4>
              <ul>
                {project.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="fpv-actions">
          <button ref={closeBtnRef} className="btn" onClick={() => history.back()} aria-label="Go back">Back</button>
        </div>
      </div>
    </div>
  );
};

export const toProjectHash = (title) => `#project/${slugify(title)}`;
export default FullProjectView;


