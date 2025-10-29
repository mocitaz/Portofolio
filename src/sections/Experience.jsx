// src/sections/Experience.jsx

import React, { useEffect, useRef } from 'react';
import { experienceData } from '../data/experienceData';
import FadeInSection from '../components/FadeInSection';
import SectionShell from '../components/SectionShell.jsx';
import LazyImage from '../components/LazyImage.jsx';
import './Experience.css';

const Experience = () => {
    const ref = useRef(null);
    const timelineRef = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const root = el.closest('.split-right') || window;
        const onScroll = () => {
            const rect = el.getBoundingClientRect();
            const total = rect.height;
            const visible = Math.min(Math.max(0, (window.innerHeight - Math.max(0, rect.top)) ), total);
            const progress = Math.max(0, Math.min(1, visible / total));
            el.style.setProperty('--timeline-progress', `${progress * 100}%`);
        };
        root.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => root.removeEventListener('scroll', onScroll);
    }, []);
    useEffect(() => {
        // Auto-animate timeline reflow
        (async () => {
            try {
                const mod = await import('@formkit/auto-animate');
                const autoAnimate = mod.default || mod;
                if (timelineRef.current) autoAnimate(timelineRef.current, { duration: 180, easing: 'ease-out' });
            } catch (e) {
                // silently ignore if library not installed
            }
        })();
    }, []);

    return (
        <SectionShell id="experience">
            <div className="container" ref={ref}>
                <FadeInSection>
                    <h2>Work Experience</h2>
                </FadeInSection>
                <div className="timeline" ref={timelineRef}>
                    {experienceData.map((item, index) => (
                        <FadeInSection key={index}>
                            <div className="timeline-item">
                                <div className="timeline-dot"></div>
                                <div className="timeline-content">
                                    <div className="timeline-header">
                                        <div className="timeline-logo">
                                            <LazyImage
                                              src={item.logo}
                                              alt={`${item.company} logo`}
                                              srcSet={`${item.logo} 64w, ${item.logo} 96w, ${item.logo} 128w`}
                                              sizes="64px"
                                            />
                                        </div>
                                        <div className="timeline-title-group">
                                            <h3>{item.role}</h3>
                                            <p className="company">{item.company}</p>
                                        </div>
                                    </div>
                                    <p className="date">{item.date}</p>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        </FadeInSection>
                    ))}
                </div>
            </div>
        </SectionShell>
    );
};

export default Experience;