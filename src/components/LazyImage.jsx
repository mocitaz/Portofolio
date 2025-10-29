// src/components/LazyImage.jsx
import React, { useEffect, useRef, useState } from 'react';
import './LazyImage.css';

const LazyImage = ({ src, alt = '', className = '', rounded = false, style, srcSet, sizes }) => {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, { rootMargin: '150px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`lazy-wrapper ${rounded ? 'rounded' : ''}`} style={style}>
      {!loaded && <div className="lazy-skeleton" />}
      {inView && (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          className={`lazy-img ${className} ${loaded ? 'is-loaded' : ''}`}
          onLoad={() => setLoaded(true)}
          loading="lazy"
        />
      )}
    </div>
  );
};

export default LazyImage;

