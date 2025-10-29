import React, { useRef } from 'react';
import './Project3DCard.css';

const Project3DCard = ({ project, onClick }) => {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = `rotateX(${-y / 30}deg) rotateY(${x / 30}deg)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = '';
  };

  return (
    <div className="p3d-wrapper" onMouseMove={onMove} onMouseLeave={onLeave} onClick={onClick}>
      <div className="p3d-card" ref={ref}>
        <div className="p3d-content">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="p3d-tags">
                {project.technologies.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                ))}
            </div>
        </div>
        <div className="p3d-glow" />
      </div>
    </div>
  );
};

export default Project3DCard;
