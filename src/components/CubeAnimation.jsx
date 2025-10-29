// src/components/CubeAnimation.jsx
import React, { useEffect, useRef } from 'react';
import './CubeAnimation.css';

const CubeAnimation = ({ variant = 'hex' }) => {
  const wrapperRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.setProperty('--tilt-x', `${-y / 30}deg`);
    el.style.setProperty('--tilt-y', `${x / 30}deg`);
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mx', `${px}%`);
    el.style.setProperty('--my', `${py}%`);
  };

  const handleMouseLeave = () => {
    const el = wrapperRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', `0deg`);
    el.style.setProperty('--tilt-y', `0deg`);
  };

  // Parallax subtle on scroll
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    let raf;
    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const center = rect.top + rect.height / 2;
        const ratio = Math.max(-1, Math.min(1, (center - vh / 2) / (vh / 2)));
        el.style.setProperty('--py', `${ratio * -10}px`);
        el.style.setProperty('--pr', `${ratio * 5}deg`);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="cube-wrap" ref={wrapperRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      {variant === 'cube' ? (
        <>
          <div className="cube">
            <div className="face face-front" />
            <div className="face face-back" />
            <div className="face face-right" />
            <div className="face face-left" />
            <div className="face face-top" />
            <div className="face face-bottom" />
          </div>
          <div className="cube-glow" />
        </>
      ) : (
        <div className="hex">
          {[0,60,120,180,240,300].map((deg) => (
            <div className="hex-seg" key={deg} style={{ '--deg': `${deg}deg` }}>
              <span />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CubeAnimation;

