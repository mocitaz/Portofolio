// src/scenes/SceneInvitation.jsx
import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import CommandPalette from '../components/CommandPalette.jsx';
import { profileData } from '../data/profileData.js';

const SceneInvitation = () => {
  const [copied, setCopied] = useState(false);
  const rootRef = useRef(null);
  const email = profileData.email;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  const handleMouseMove = (e) => {
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--px', `${px}%`);
    el.style.setProperty('--py', `${py}%`);
  };

  return (
    <div ref={rootRef} className="scene-invitation" onMouseMove={handleMouseMove}>
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        Let’s build something great together
      </motion.h2>
      <div className="invite-row">
        <button className="email-btn" onClick={handleCopy} aria-label="Copy email">
          {email}
        </button>
        <span className="copy-hint">{copied ? 'Copied!' : 'Copy to Clipboard'}</span>
      </div>
      <div className="palette-hint">Or press ⌘K for more actions.</div>
      <CommandPalette />
      <div className="particles" aria-hidden="true" />
    </div>
  );
};

export default SceneInvitation;


