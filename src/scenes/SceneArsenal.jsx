// src/scenes/SceneArsenal.jsx
import React, { useMemo, useState } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { skillsData } from '../data/profileData.js';

const FILTERS = ['All', 'Languages', 'Frameworks & Libraries', 'Platforms & Tools'];

const SceneArsenal = () => {
  const [filter, setFilter] = useState('All');
  const controls = useAnimationControls();

  const flatSkills = useMemo(() => {
    return skillsData.flatMap((group) => (
      group.skills.map((s) => ({ ...s, category: group.category }))
    ));
  }, []);

  const filteredSkills = useMemo(() => (
    filter === 'All' ? flatSkills : flatSkills.filter((s) => s.category === filter)
  ), [filter, flatSkills]);

  return (
    <div className="scene-arsenal">
      <div className="arsenal-filters">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="arsenal-canvas" role="list">
        {filteredSkills.map((s, idx) => (
          <motion.button
            role="listitem"
            key={`${s.name}-${idx}`}
            className="skill-item"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: idx * 0.03 }}
          >
            <FontAwesomeIcon icon={s.icon} className="skill-icon" />
            <span className="skill-name">{s.name}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default SceneArsenal;


