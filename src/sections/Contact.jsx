// src/sections/Contact.jsx

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { profileData } from '../data/profileData.js';
import FadeInSection from '../components/FadeInSection';
import './Contact.css';
import SectionShell from '../components/SectionShell.jsx';

const Contact = () => (
    <SectionShell id="contact" className="contact-section">
        <div className="container">
            <FadeInSection>
                <div className="contact-box">
                    <h2 className="contact-title">Interested in collaborating?</h2>
                    <p className="contact-subtitle">
                        I'm always open to discussing new projects and opportunities. Let's build something amazing together!
                    </p>
                    <a href={`mailto:${profileData.email}`} className="contact-link">
                        <FontAwesomeIcon icon={faPaperPlane} /> Say Hello
                    </a>
                </div>
            </FadeInSection>
        </div>
    </SectionShell>
);

export default Contact;