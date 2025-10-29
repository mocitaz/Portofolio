// src/components/ThemeToggle.jsx

import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon, faCircleHalfStroke } from '@fortawesome/free-solid-svg-icons';
import './ThemeToggle.css';

const ThemeToggle = () => {
    const { setting, toggleTheme } = useContext(ThemeContext);

    return (
        <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {setting === 'light' && <FontAwesomeIcon icon={faMoon} />}
            {setting === 'dark' && <FontAwesomeIcon icon={faSun} />}
            {setting === 'auto' && <FontAwesomeIcon icon={faCircleHalfStroke} />}
        </button>
    );
};

export default ThemeToggle;