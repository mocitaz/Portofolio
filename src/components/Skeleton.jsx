// src/components/Skeleton.jsx
import React from 'react';
import './Skeleton.css';

export const Skeleton = ({ height = 16, width = '100%', radius = 8, style }) => (
  <div className="skeleton" style={{ height, width, borderRadius: radius, ...style }} />
);

export const ProjectSkeleton = () => (
  <div className="project-skel">
    <div className="skeleton" style={{ height: 18, width: '70%', marginBottom: 8 }} />
    <div className="skeleton" style={{ height: 12, width: '90%', marginBottom: 6 }} />
    <div className="skeleton" style={{ height: 12, width: '60%' }} />
  </div>
);

export default Skeleton;

