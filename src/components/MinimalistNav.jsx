import React, { useState, useEffect } from 'react';
import './MinimalistNav.css';

const MinimalistNav = ({ sections }) => {
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.5 } // Trigger when 50% of the section is visible
        );

        sections.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                observer.observe(element);
            }
        });

        return () => {
            sections.forEach(id => {
                const element = document.getElementById(id);
                if (element) {
                    observer.unobserve(element);
                }
            });
        };
    }, [sections]);

    return (
        <nav className="minimalist-nav">
            <ul>
                {sections.map(id => (
                    <li key={id} className={activeSection === id ? 'active' : ''}>
                        <a href={`#${id}`}>
                            <span className="nav-label">{id.charAt(0).toUpperCase() + id.slice(1)}</span>
                            <span className="nav-dot"></span>
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default MinimalistNav;
