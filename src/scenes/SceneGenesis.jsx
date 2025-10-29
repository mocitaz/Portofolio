// src/scenes/SceneGenesis.jsx
import React, { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { profileData } from '../data/profileData.js';
import profileImage from '../assets/Profile.png';

const SceneGenesis = () => {
  const containerRef = useRef(null);
  const { name, title, tagline } = profileData;
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const blur = useTransform(scrollYProgress, [0, 0.15], ['10px', '0px']);

  const sequence = useMemo(() => [
    'Technology • Software • IT',
    1000,
    title,
    1200,
  ], [title]);

  return (
    <div className="scene-genesis" ref={containerRef}>
      <img src={profileImage} alt="Luthfi Fauzi" className="genesis-avatar" />
      <motion.h1 className="genesis-name" style={{ y, filter: blur }}>
        {name}
      </motion.h1>
      <div aria-live="polite" className="genesis-type">
        <TypeAnimation
          sequence={sequence}
          wrapper="div"
          cursor={true}
          speed={50}
          repeat={0}
        />
      </div>
      <motion.p className="genesis-bio" style={{ y }}>
        {tagline}
      </motion.p>
      <div className="bright-bg" aria-hidden="true" />
    </div>
  );
};

export default SceneGenesis;


