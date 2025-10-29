// src/components/Header.jsx

import React, { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';
import './Header.css';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeId, setActiveId] = useState('');
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
            const doc = document.documentElement;
            const total = doc.scrollHeight - doc.clientHeight;
            const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
            setScrollProgress(progress);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const sectionIds = ['about','projects','experience','skills','contact'];
        const sections = sectionIds
            .map(id => ({ id, el: document.getElementById(id) }))
            .filter(s => s.el);

        const onScroll = () => {
            const offset = 120;
            let current = '';
            for (const { id, el } of sections) {
                const top = el.getBoundingClientRect().top;
                if (top - offset <= 0) current = id;
            }
            setActiveId(current);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        // Lock body scroll when mobile menu is open
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    // Reflect scroll progress to CSS var
    if (typeof document !== 'undefined') {
        document.body.style.setProperty('--scroll-progress', `${scrollProgress}%`);
    }

    return (
        <header className={`app-header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <nav>
                    <a href="#main" className="logo" aria-label="Skip to content" style={{position:'absolute',left:'-9999px',top:'auto'}} onFocus={(e)=>{e.currentTarget.style.left='8px';}} onBlur={(e)=>{e.currentTarget.style.left='-9999px';}}>Skip to content</a>
                    <a href="#" className="logo" aria-label="Home">Luthfi Fauzi</a>
                    {/* In split layout, header nav remains minimal */}
                    <button className={`hamburger ${menuOpen ? 'is-active' : ''}`} aria-label="Menu" onClick={() => setMenuOpen(v => !v)}>
                        <span />
                        <span />
                        <span />
                    </button>
                    <div className={`nav-links ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)}>
                        <ul onClick={e => e.stopPropagation()}>
                            <li><a onClick={()=>setMenuOpen(false)} className={activeId==='about' ? 'active' : ''} href="#about">About</a></li>
                            <li><a onClick={()=>setMenuOpen(false)} className={activeId==='projects' ? 'active' : ''} href="#projects">Projects</a></li>
                            <li><a onClick={()=>setMenuOpen(false)} className={activeId==='experience' ? 'active' : ''} href="#experience">Experience</a></li>
                            <li><a onClick={()=>setMenuOpen(false)} className={activeId==='skills' ? 'active' : ''} href="#skills">Skills</a></li>
                            <li><a onClick={()=>setMenuOpen(false)} className={activeId==='contact' ? 'active' : ''} href="#contact">Contact</a></li>
                        </ul>
                        <a href="/Luthfi-Fauzi-CV.pdf" target="_blank" rel="noopener noreferrer" className="btn-resume">
                            Curriculum Vitae
                        </a>
                        <ThemeToggle />
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;