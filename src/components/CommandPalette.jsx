// src/components/CommandPalette.jsx
import React, { useEffect, useState, useMemo } from 'react';
import './CommandPalette.css';

const ITEMS = [
  { label: 'About', href: '#genesis' },
  { label: 'Projects', href: '#gallery' },
  { label: 'Experience', href: '#experience-start' },
  { label: 'Education', href: '#education-start' },
  { label: 'Skills', href: '#arsenal' },
  { label: 'Contact', href: '#invitation' },
  { label: 'Open LinkedIn', href: 'external:linkedin' },
  { label: 'Open GitHub', href: 'external:github' },
  { label: 'Download CV', href: '/Luthfi-Fauzi-CV.pdf' },
];

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => (document.body.style.overflow = '');
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ITEMS;
    return ITEMS.filter((i) => i.label.toLowerCase().includes(q));
  }, [query]);

  const handleSelect = (item) => {
    setOpen(false);
    if (item.href.startsWith('external:')) {
      const which = item.href.split(':')[1];
      if (which === 'linkedin') window.open('https://www.linkedin.com/in/luthfafi', '_blank');
      if (which === 'github') window.open('https://github.com/mocitaz', '_blank');
      return;
    }
    if (item.href.startsWith('#')) {
      const el = document.querySelector(item.href);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    window.open(item.href, '_blank');
  };

  if (!open) return null;

  return (
    <div className="cmd-overlay" onClick={() => setOpen(false)}>
      <div className="cmd-panel" onClick={(e) => e.stopPropagation()}>
        <input
          autoFocus
          className="cmd-input"
          placeholder="Type a command or search... (Press Esc to close)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="cmd-list">
          {filtered.map((item, idx) => (
            <button key={idx} className="cmd-item" onClick={() => handleSelect(item)}>
              {item.label}
            </button>
          ))}
          {filtered.length === 0 && <div className="cmd-empty">No results</div>}
        </div>
        <div className="cmd-hint">Press ⌘K / Ctrl+K to toggle</div>
      </div>
    </div>
  );
};

export default CommandPalette;

