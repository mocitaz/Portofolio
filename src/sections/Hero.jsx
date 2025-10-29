// src/sections/Hero.jsx

import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import { profileData } from '../data/profileData';
import { projectsData } from '../data/projectsData';
import { experienceData } from '../data/experienceData';
import FadeInSection from '../components/FadeInSection';
import SectionShell from '../components/SectionShell.jsx';
import AnimatedCounter from '../components/AnimatedCounter.jsx';
import LazyImage from '../components/LazyImage.jsx';
import './Hero.css';

const Hero = () => (
    <SectionShell id="hero" className="hero-section">
        <div className="container">
            <div className="hero-grid">
                <FadeInSection>
                    <div className="hero-text">
                        <div className="badges">
                            <span className="badge">Open to Work</span>
                        </div>
                        <h1>{profileData.name}</h1>
                        <TypeAnimation
                            sequence={[
                                'Software Developer', 1600,
                                'Machine Learning Engineer', 1600,
                                'Data Engineer', 1600,
                            ]}
                            wrapper="p"
                            speed={50}
                            className="subtitle"
                            repeat={Infinity}
                        />
                        <p className="description">{profileData.bio}</p>

                        <div className="cta-group">
                            <a href="#projects" className="btn btn-primary">Explore Projects</a>
                            <a href="/Luthfi-Fauzi-CV.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Download CV</a>
                        </div>

                        <div className="hero-socials">
                            <a href={profileData.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                                <FontAwesomeIcon icon={faLinkedin} />
                            </a>
                            <a href={profileData.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                                <FontAwesomeIcon icon={faGithub} />
                            </a>
                        </div>

                        <div className="hero-stats">
                            <div className="stat">
                                <AnimatedCounter to={projectsData.length} suffix="+" className="stat-value" />
                                <span className="stat-label">Projects</span>
                            </div>
                            <div className="stat">
                                <AnimatedCounter to={experienceData.length} className="stat-value" />
                                <span className="stat-label">Experiences</span>
                            </div>
                            <div className="stat">
                                <AnimatedCounter to={3} suffix="+" className="stat-value" />
                                <span className="stat-label">Years</span>
                            </div>
                        </div>
                    </div>
                </FadeInSection>
                <FadeInSection delay={150}>
                    <div className="hero-visual">
                        <LazyImage
                          src={profileData.profilePicture}
                          alt={profileData.name}
                          className="profile-img"
                          srcSet={`${profileData.profilePicture} 320w, ${profileData.profilePicture} 640w, ${profileData.profilePicture} 960w, ${profileData.profilePicture} 1280w`}
                          sizes="(max-width: 900px) 60vw, 220px"
                        />
                        <div className="ring ring1" />
                        <div className="ring ring2" />
                    </div>
                </FadeInSection>
            </div>
        </div>
    </SectionShell>
);

export default Hero;