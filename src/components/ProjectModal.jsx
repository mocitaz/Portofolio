// src/components/ProjectModal.jsx

import React, { useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import './ProjectModal.css';

const ProjectModal = ({ project, onClose }) => {
    const handleContentClick = (e) => e.stopPropagation();
    const firstBtnRef = useRef(null);
    useEffect(() => {
        if (!project) return;
        const prev = document.activeElement;
        firstBtnRef.current?.focus();
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        return () => { window.removeEventListener('keydown', onKey); prev?.focus?.(); };
    }, [onClose, project]);

    if (!project) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={handleContentClick}>
                <button className="modal-close-btn" onClick={onClose}>
                    <FontAwesomeIcon icon={faTimes} />
                </button>
                
                <div className="modal-text-content">
                    <div className="modal-head">
                        <h2>{project.title}</h2>
                        {project.year && <span className="chip">{project.year}</span>}
                    </div>
                    {/* Quick View: ringkas, fokus CTA ke Full View */}
                    <p>{project.description}</p>
                    {Array.isArray(project.technologies) && (
                        <div className="modal-tags">
                            {project.technologies.slice(0, 5).map((t, i) => (
                                <span key={i} className="tag">{t}</span>
                            ))}
                        </div>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
                        <button ref={firstBtnRef} className="btn" onClick={onClose}>Close</button>
                        <button className="btn ghost" onClick={() => { window.location.hash = `#project/${encodeURIComponent(project.title.toLowerCase().replace(/[^a-z0-9]+/g,'-'))}`; }}>Full View</button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProjectModal;