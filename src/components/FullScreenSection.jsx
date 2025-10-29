import React from 'react';
import { motion } from 'framer-motion';
import './FullScreenSection.css';

const FullScreenSection = ({ children, id }) => {
    return (
        <motion.section
            id={id}
            className="fullscreen-section"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
            {children}
        </motion.section>
    );
};

export default FullScreenSection;
