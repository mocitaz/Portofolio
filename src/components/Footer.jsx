// src/components/Footer.jsx

import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import { profileData } from '../data/profileData';
import ContactModal from './ContactModal.jsx';
import './Footer.css';

const Footer = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [cooldownUntil, setCooldownUntil] = useState(0);
  const [trap, setTrap] = useState('');
  const [open, setOpen] = useState(false);

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  const validate = () => {
    const next = { name: '', email: '', message: '' };
    if (!name || name.trim().length < 2) next.name = 'Please enter at least 2 characters.';
    if (!email || !validateEmail(email)) next.email = 'Please enter a valid email address.';
    if (!message || message.trim().length < 12) next.message = 'Please enter at least 12 characters.';
    setErrors(next);
    return !next.name && !next.email && !next.message;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      setStatus('loading');
      if (trap || Date.now() < cooldownUntil) {
        setStatus('success');
        setTimeout(() => setStatus('idle'), 1500);
        return;
      }
      // Using formsubmit.co with your public email from profileData
      const endpoint = 'https://formsubmit.co/ajax/luthfafiwork@gmail.com';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
      setErrors({ name: '', email: '', message: '' });
      setCooldownUntil(Date.now() + 20000);
    } catch (err) {
      setStatus('error');
    } finally {
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <footer className="app-footer">
      <div className="container footer-inner">
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#genesis">About</a>
          <a href="#gallery">Projects</a>
          <a href="#experience-start">Experience</a>
          <a href="#education-start">Education</a>
          <a href="#arsenal">Skills</a>
          <a href="#invitation">Contact</a>
        </nav>
        <div className="footer-socials">
          <a href={profileData.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
          <a href={profileData.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FontAwesomeIcon icon={faGithub} />
          </a>
        </div>
        <div className="footer-subscribe">
          <button className="btn btn-primary" type="button" onClick={()=>setOpen(true)}>
            Let’s build together
          </button>
        </div>
        <ContactModal isOpen={open} onClose={()=>setOpen(false)} />
        {status==='success' && <div style={{textAlign:'center', color: 'green'}}>Thanks! I will reach out soon.</div>}
        {status==='error' && <div style={{textAlign:'center', color: 'crimson'}}>Oops, failed to send. Try again later.</div>}
        <div className="footer-copy">© {new Date().getFullYear()} {profileData.name}</div>
      </div>
    </footer>
  );
};

export default Footer;

