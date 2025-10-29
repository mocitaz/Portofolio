// src/sections/Skills.jsx

import React, { useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { skillsData } from '../data/profileData.js';
import FadeInSection from '../components/FadeInSection';
import SectionShell from '../components/SectionShell.jsx';
import './Skills.css';

const SkillItem = ({ skill }) => {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        const midX = rect.width / 2;
        const midY = rect.height / 2;
        const rotX = -((y - midY) / 22);
        const rotY = (x - midX) / 22;
        card.style.transform = `translateY(-3px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    };
    const handleMouseLeave = () => {
        const card = cardRef.current;
        if (!card) return;
        card.style.transform = '';
    };

    return (
        <div
            className="skill-item"
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="skill-item-content">
                <FontAwesomeIcon icon={skill.icon} />
                <p>{skill.name}</p>
            </div>
        </div>
    );
};

const Skills = () => (
    <SectionShell id="skills">
        <div className="container">
            <FadeInSection>
                <h2 style={{ marginBottom: '50px' }}>Skills & Technologies</h2>
            </FadeInSection>

            {/* Loop luar untuk setiap kategori */}
            {skillsData.map((categoryItem, catIndex) => (
                <FadeInSection key={catIndex}>
                    <div className="skills-category">
                        <h3>{categoryItem.category}</h3>
                        <div className="skills-grid">
                            {/* Loop dalam untuk setiap skill di dalam kategori */}
                            {categoryItem.skills.map((skill, skillIndex) => (
                                <FadeInSection key={skillIndex} delay={skillIndex * 60}>
                                    <SkillItem skill={skill} />
                                </FadeInSection>
                            ))}
                        </div>
                    </div>
                </FadeInSection>
            ))}
        </div>
    </SectionShell>
);

export default Skills;