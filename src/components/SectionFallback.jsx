// src/components/SectionFallback.jsx
import React from 'react';

const SectionFallback = () => (
  <div style={{ padding: 24 }}>
    <div style={{ height: 12, width: '40%', background: 'var(--border-color)', borderRadius: 8, marginBottom: 12 }} />
    <div style={{ height: 10, width: '80%', background: 'var(--border-color)', borderRadius: 8, marginBottom: 8 }} />
    <div style={{ height: 10, width: '60%', background: 'var(--border-color)', borderRadius: 8, marginBottom: 8 }} />
    <div style={{ height: 10, width: '70%', background: 'var(--border-color)', borderRadius: 8 }} />
  </div>
);

export default SectionFallback;

