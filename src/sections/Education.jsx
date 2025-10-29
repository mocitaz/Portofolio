// src/sections/Education.jsx

import React, { useEffect, useRef } from 'react';
import { educationData } from '../data/educationData';
import FadeInSection from '../components/FadeInSection';
import SectionShell from '../components/SectionShell.jsx';
import LazyImage from '../components/LazyImage.jsx';
import './Education.css';

const Education = () => {
    const listRef = useRef(null);
    useEffect(() => {
        (async () => {
            try {
                const mod = await import('@formkit/auto-animate');
                const autoAnimate = mod.default || mod;
                if (listRef.current) autoAnimate(listRef.current, { duration: 200, easing: 'ease-out' });
            } catch (e) {}
        })();
    }, []);
    return (
        <SectionShell id="education" className="education-section">
            <div className="container">
                <FadeInSection>
                    <h2>Education</h2>
                    <div className="education-list" ref={listRef}>
                        {educationData.map((item, index) => (
                            <div key={index} className="education-item">
                                <div className="education-logo">
                                    <LazyImage
                                      src={item.logo}
                                      alt={`${item.institution} logo`}
                                      srcSet={`${item.logo} 64w, ${item.logo} 96w, ${item.logo} 128w`}
                                      sizes="64px"
                                    />
                                </div>
                                <div className="education-content">
                                    <h3>{item.degree}</h3>
                                    <p>
                                        <strong>{item.institution}</strong>
                                        <span className="education-date">{item.date}</span>
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </FadeInSection>
            </div>
        </SectionShell>
    );
};
export default Education;