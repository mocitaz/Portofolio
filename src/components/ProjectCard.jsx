import React from 'react';
import { motion } from 'framer-motion';
import './ProjectCard.css';

const ProjectCard = ({ project, style }) => (
    <motion.div
        className="project-card"
        style={style}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.2 }}
    >
        <img src={project.img} alt={project.title} />
        <div className="project-content">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
        </div>
    </motion.div>
);

export default ProjectCard;