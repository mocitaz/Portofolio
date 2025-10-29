// src/components/AnimatedCounter.jsx
import React, { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';

const AnimatedCounter = ({ from = 0, to = 100, duration = 1.2, prefix = '', suffix = '', className }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4, once: true });
  const count = useMotionValue(from);
  const rounded = useTransform(count, latest => Math.floor(latest));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, to, { duration, ease: [0.22, 1, 0.36, 1] });
    return () => controls?.stop?.();
  }, [inView, count, to, duration]);

  return (
    <motion.span ref={ref} className={className} aria-label={`${prefix}${to}${suffix}`}>
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </motion.span>
  );
};

export default AnimatedCounter;

