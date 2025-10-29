// src/components/FadeInSection.jsx

import React from 'react';
import { motion } from 'framer-motion';

const FadeInSection = ({ children, delay = 0, y = 20, duration = 0.6 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
            style={{ willChange: 'transform, opacity' }}
        >
            {children}
        </motion.div>
    );
};

export default FadeInSection;