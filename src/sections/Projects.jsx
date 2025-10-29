// src/sections/Projects.jsx

import React, { useState, useEffect, useRef } from 'react'; // Pastikan useEffect di-import
import { motion } from 'framer-motion';
import { projectsData } from '../data/projectsData.js';
import FadeInSection from '../components/FadeInSection';
import ProjectListItem from '../components/ProjectListItem';
import { ProjectSkeleton } from '../components/Skeleton.jsx';
import ProjectModal from '../components/ProjectModal';
import PortfolioFilter, { getCategory } from '../components/PortfolioFilter.jsx';
import './Projects.css';
import SectionShell from '../components/SectionShell.jsx';

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('All');
    const [search, setSearch] = useState('');

    const openModal = (project) => {
        setSelectedProject(project);
    };

    const closeModal = () => {
        setSelectedProject(null);
    };

    // Efek untuk mengunci scroll halaman saat modal terbuka
    useEffect(() => {
        if (selectedProject) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        // Cleanup function untuk memastikan style kembali normal
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedProject]);

    const featured = projectsData[0];
    const rest = projectsData.slice(1);
    const featuredRef = useRef(null);
    const gridRef = useRef(null);
    const normalized = (text) => (text || '').toLowerCase();
    const filtered = rest.filter(p => {
        const byCategory = activeCategory === 'All'
            ? true
            : activeCategory === 'Mobile'
                ? false // kosongkan kategori Mobile sesuai permintaan
                : getCategory(p) === activeCategory;
        const q = normalized(search);
        const matchSearch = !q
            ? true
            : [p.title, p.description, ...(p.technologies || [])]
                .map(normalized)
                .join(' ')
                .includes(q);
        return byCategory && matchSearch;
    });

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 600); // simulasi loading
        return () => clearTimeout(timer);
    }, []);

    // Subtle parallax on featured card
    useEffect(() => {
        const card = featuredRef.current;
        if (!card) return;
        const scrollRoot = card.closest('.split-right') || window;
        const onScroll = () => {
            const rect = card.getBoundingClientRect();
            const vh = window.innerHeight || 1;
            const center = rect.top + rect.height / 2;
            const ratio = Math.max(-1, Math.min(1, (center - vh / 2) / (vh / 2)));
            card.style.setProperty('--py', `${ratio * 8}px`);
        };
        scrollRoot.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => scrollRoot.removeEventListener('scroll', onScroll);
    }, [isLoading]);

    // Auto-animate grid reflow (requires @formkit/auto-animate)
    useEffect(() => {
        (async () => {
            try {
                const mod = await import('@formkit/auto-animate');
                const autoAnimate = mod.default || mod;
                if (gridRef.current) autoAnimate(gridRef.current, { duration: 400, easing: 'ease-out' });
            } catch (e) {
                // no-op if not installed
            }
        })();
    }, []);

    // Subtle parallax on grid cards
    useEffect(() => {
        const root = (gridRef.current && gridRef.current.closest('.split-right')) || window;
        const onScroll = () => {
            if (!gridRef.current) return;
            const cards = gridRef.current.querySelectorAll('.project-item');
            cards.forEach((card) => {
                const rect = card.getBoundingClientRect();
                const vh = window.innerHeight || 1;
                const ratio = Math.max(-1, Math.min(1, (rect.top - vh / 2) / (vh / 2)));
                card.style.setProperty('--gy', `${ratio * 4}px`);
            });
        };
        root.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => root.removeEventListener('scroll', onScroll);
    }, [isLoading]);

    return (
        <SectionShell id="projects">
            <div className="container">
                <FadeInSection><h2>My Projects</h2></FadeInSection>
                <div className="featured-project">
                    <FadeInSection>
                        <motion.div
                            className="featured-card"
                            ref={featuredRef}
                            onClick={() => openModal(featured)}
                            onMouseMove={(e) => {
                                const rect = e.currentTarget.getBoundingClientRect();
                                const x = e.clientX - rect.left;
                                const y = e.clientY - rect.top;
                                e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
                                e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
                            }}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        >
                            {isLoading ? (
                                <ProjectSkeleton />
                            ) : (
                                <div className="featured-content">
                                    <h3>{featured.title}</h3>
                                    <p>{featured.description}</p>
                                    <div className="featured-tags">
                                        {featured.technologies?.slice(0,4).map((t, i) => (
                                            <span key={i} className="tag">{t}</span>
                                        ))}
                                    </div>
                                </div>
                            )}
                            <div className="featured-edge"/>
                        </motion.div>
                    </FadeInSection>
                </div>
                <PortfolioFilter
                    items={rest}
                    value={activeCategory}
                    onChange={(cat)=> setActiveCategory(cat)}
                    counts={{
                        All: rest.length,
                        Web: rest.filter(p => getCategory(p) === 'Web').length,
                        Mobile: 0,
                        'AI/ML': rest.filter(p => getCategory(p) === 'AI/ML').length,
                        Data: rest.filter(p => getCategory(p) === 'Data').length,
                    }}
                />
                <div className="projects-tools">
                    <input
                        className="projects-search"
                        type="search"
                        placeholder="Search projects..."
                        value={search}
                        onChange={(e)=> setSearch(e.target.value)}
                        aria-label="Search projects"
                    />
                </div>
                <div className="projects-list" ref={gridRef}> 
                    {isLoading
                        ? Array.from({ length: Math.min(6, filtered.length || rest.length) }).map((_, i) => (
                            <ProjectSkeleton key={i} />
                          ))
                        : (() => {
                            const list = activeCategory === 'All' ? rest : filtered;
                            if (!list.length) {
                                return (
                                  <div className="projects-empty">Coming soon.</div>
                                );
                            }
                            return list.map((project, index) => (
                                <FadeInSection key={index} delay={index * 40}>
                                    <ProjectListItem
                                        project={project}
                                        onClick={() => openModal(project)}
                                    />
                                </FadeInSection>
                            ));
                        })()}
                </div>
            </div>
            <ProjectModal project={selectedProject} onClose={closeModal} />
        </SectionShell>
    );
};

export default Projects;