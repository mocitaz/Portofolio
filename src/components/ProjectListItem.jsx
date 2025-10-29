// src/components/ProjectListItem.jsx

import React from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import LazyImage from '../components/LazyImage.jsx';
import './ProjectListItem.css';

const ProjectListItem = ({ project, onClick }) => (
    <motion.div
        className="project-item"
        onClick={onClick}
        onMouseMove={(e) => {
            const target = e.currentTarget;
            const rect = target.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            target.style.transform = `rotateX(${-y / 40}deg) rotateY(${x / 40}deg) translateY(-6px)`;
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.transform = '';
        }}
        style={{ willChange: 'transform' }}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
        <div className="project-item-content">
            {project.img && (
                <div style={{ marginBottom: 8, borderRadius: 10, overflow: 'hidden' }}>
                    <LazyImage
                      src={project.img}
                      alt={project.title}
                      srcSet={`${project.img} 320w, ${project.img} 640w, ${project.img} 960w`}
                      sizes="(max-width: 900px) 90vw, 480px"
                    />
                </div>
            )}
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 8}}>
                <h3 className="project-item-title">{project.title}</h3>
                <span className="project-item-year">{project.year}</span>
            </div>
            <div className="project-item-tags">
                {project.technologies.map((tech, index) => (
                    <span key={index} className="tag">{tech}</span>
                ))}
            </div>
        </div>
        <FontAwesomeIcon icon={faArrowRight} className="project-item-arrow" />
    </motion.div>
);

export default ProjectListItem;