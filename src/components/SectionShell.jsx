// src/components/SectionShell.jsx
import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';

const SectionShell = ({ id, className = '', children }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  return (
    <section id={id} className={className} ref={ref} style={{ position: 'relative' }}>
      <div className="mesh-bg" aria-hidden />
      <motion.div style={{ scaleX: scrollYProgress }} className="section-progress" />
      <motion.div
        initial={{ opacity: 0, y: 12, filter: 'blur(2px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </section>
  );
};

export default SectionShell;

