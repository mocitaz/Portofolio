// src/main.jsx
import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx'; // Import ThemeProvider
import './index.css';
import Lenis from 'lenis';
// Optional: enable Web Vitals by installing web-vitals and uncommenting next line
// import { reportWebVitals } from './vitals.js';

const Root = () => {
  useEffect(() => {
    // Reduced motion: disable Lenis and skip RAF
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    });
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);
  return (
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <Root />
);

// Web Vitals: uncomment after installing 'web-vitals'
// reportWebVitals((m) => console.log('[WebVitals]', m));