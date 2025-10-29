// src/sections/About.jsx

import React from 'react';
import { profileData } from '../data/profileData';
import FadeInSection from '../components/FadeInSection';
import SectionShell from '../components/SectionShell.jsx';
import LazyImage from '../components/LazyImage.jsx';
import './About.css';

const About = () => (
    <SectionShell id="about" className="about-section">
        <div className="container">
            <FadeInSection>
                <div className="about-grid">
                    <div className="about-text">
                        <h2>About Me</h2>
                        <p>
                            Hello! I'm Luthfi — a developer passionate about turning data and ideas into real, impactful products. I love architecting systems end-to-end: from clean backends to intelligent ML models, and polished frontends that feel alive.
                        </p>
                        <p>
                            I thrive on solving hard problems and continuously exploring new technologies. My focus is shipping reliable, scalable solutions—built with empathy for users and respect for engineering craft.
                        </p>
                        {/* stats removed */}
                    </div>
                    <div className="about-image-container">
                        <LazyImage
                          src={profileData.profilePicture}
                          alt={profileData.name}
                          srcSet={`${profileData.profilePicture} 320w, ${profileData.profilePicture} 640w, ${profileData.profilePicture} 960w`}
                          sizes="(max-width: 900px) 70vw, 300px"
                        />
                    </div>
                </div>
            </FadeInSection>
        </div>
    </SectionShell>
);

export default About;