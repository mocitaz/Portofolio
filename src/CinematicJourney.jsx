// src/CinematicJourney.jsx
import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './cinematic.css';

import CustomCursor from './components/CustomCursor.jsx';
import OverlayNav from './components/OverlayNav.jsx';
import HeaderStrip from './components/HeaderStrip.jsx';

import SceneGenesis from './scenes/SceneGenesis.jsx';
import SceneGallery from './scenes/SceneGallery.jsx';
import SceneChronicles from './scenes/SceneChronicles.jsx';
import SceneArsenal from './scenes/SceneArsenal.jsx';
import SceneInvitation from './scenes/SceneInvitation.jsx';
import FullProjectView from './components/FullProjectView.jsx';

const CinematicJourney = () => {
  return (
    <div className="journey-root" id="journey-root">
      <CustomCursor />
      <OverlayNav />
      <HeaderStrip />
      <AnimatePresence mode="wait">
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <section id="genesis" className="scene fullscreen">
            <SceneGenesis />
          </section>
          <section id="gallery" className="scene sticky-horizontal">
            <SceneGallery />
          </section>
          <section id="chronicles" className="scene sticky-horizontal">
            <SceneChronicles />
          </section>
          <section id="arsenal" className="scene fullscreen">
            <SceneArsenal />
          </section>
          <section id="invitation" className="scene fullscreen">
            <SceneInvitation />
          </section>
        </motion.main>
      </AnimatePresence>
      <FullProjectView />
    </div>
  );
};

export default CinematicJourney;


