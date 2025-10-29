// src/components/SplitLayout.jsx
import React, { useEffect, useRef, useState } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import ThemeToggle from './ThemeToggle';
import { profileData } from '../data/profileData';
import './SplitLayout.css';

const sections = ['about','projects','experience','education','skills','contact'];

const SplitLayout = ({ children }) => {
  const rightRef = useRef(null);
  const [activeId, setActiveId] = useState('');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    document.body.classList.add('has-split');
    return () => document.body.classList.remove('has-split');
  }, []);

  useEffect(() => {
    const root = rightRef.current;
    if (!root) return;
    const onScroll = () => {
      setShowTop(root.scrollTop > 240);
    };
    root.addEventListener('scroll', onScroll, { passive: true });
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { root, threshold: 0.3 }
    );
    sections.forEach((id) => {
      const el = root.querySelector(`#${id}`);
      if (el) obs.observe(el);
    });
    return () => { obs.disconnect(); root.removeEventListener('scroll', onScroll); };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (!['ArrowDown','ArrowUp','Home','End'].includes(e.key)) return;
      e.preventDefault();
      const idx = sections.indexOf(activeId) >= 0 ? sections.indexOf(activeId) : 0;
      let nextIdx = idx;
      if (e.key === 'ArrowDown') nextIdx = Math.min(sections.length - 1, idx + 1);
      if (e.key === 'ArrowUp') nextIdx = Math.max(0, idx - 1);
      if (e.key === 'Home') nextIdx = 0;
      if (e.key === 'End') nextIdx = sections.length - 1;
      const targetId = sections[nextIdx];
      const root = rightRef.current;
      if (!root) return;
      const el = root.querySelector(`#${targetId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeId]);

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    const root = rightRef.current;
    if (!root) return;
    const el = root.querySelector(`#${id}`);
    if (el) {
      // transition overlay for subtle fade/slide
      const overlay = document.createElement('div');
      overlay.className = 'nav-transition';
      root.appendChild(overlay);
      const fade = document.createElement('div');
      fade.className = 'nav-fade';
      root.appendChild(fade);
      requestAnimationFrame(() => {
        overlay.classList.add('is-active');
        fade.classList.add('is-active');
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.classList.add('section-flash');
        setTimeout(() => {
          overlay.classList.remove('is-active');
          fade.classList.remove('is-active');
          el.classList.remove('section-flash');
          setTimeout(() => { overlay.remove(); fade.remove(); }, 180);
        }, 220);
      });
    }
  };

  return (
    <div className="split-root">
      <aside className="split-left">
        <div className="left-inner">
          <h1 className="name">{profileData.name}</h1>
          <TypeAnimation
            sequence={[ 'Software Developer', 1600, 'Machine Learning Engineer', 1600, 'Data Engineer', 1600 ]}
            wrapper="p"
            speed={50}
            className="role"
            repeat={Infinity}
          />
          <p className="bio">{profileData.bio}</p>
          <div className="socials">
            <a href={profileData.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FontAwesomeIcon icon={faLinkedin} />
            </a>
            <a href={profileData.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FontAwesomeIcon icon={faGithub} />
            </a>
          </div>
          <nav className="left-nav">
            <a href="#about" aria-current={activeId==='about'?'true':undefined} className={activeId==='about'?'active':''} onClick={scrollTo('about')}>About</a>
            <a href="#projects" aria-current={activeId==='projects'?'true':undefined} className={activeId==='projects'?'active':''} onClick={scrollTo('projects')}>Projects</a>
            <a href="#experience" aria-current={activeId==='experience'?'true':undefined} className={activeId==='experience'?'active':''} onClick={scrollTo('experience')}>Experience</a>
            <a href="#education" aria-current={activeId==='education'?'true':undefined} className={activeId==='education'?'active':''} onClick={scrollTo('education')}>Education</a>
            <a href="#skills" aria-current={activeId==='skills'?'true':undefined} className={activeId==='skills'?'active':''} onClick={scrollTo('skills')}>Skills</a>
            <a href="#contact" aria-current={activeId==='contact'?'true':undefined} className={activeId==='contact'?'active':''} onClick={scrollTo('contact')}>Contact</a>
          </nav>
          <div className="left-actions">
            <a href="/Luthfi-Fauzi-CV.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Download CV</a>
            <ThemeToggle />
          </div>
        </div>
      </aside>
      <main className="split-right" ref={rightRef}>
        {children}
        {showTop && (
          <button className="back-to-top" aria-label="Back to top" onClick={() => rightRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}>
            ↑
          </button>
        )}
      </main>
      <div className="right-active-bar" aria-hidden />
    </div>
  );
};

export default SplitLayout;

