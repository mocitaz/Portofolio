// src/components/ThreeDCard.jsx
import React, { useRef } from 'react';
import './ThreeDCard.css';

const ThreeDCard = ({ imageSrc, alt = '' }) => {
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
    <div className="td-wrapper" onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="td-card" ref={ref}>
        <div className="td-glow" />
        <img src={imageSrc} alt={alt} className="td-img" loading="lazy" />
      </div>
    </div>
  );
};

export default ThreeDCard;

