// src/context/ThemeContext.jsx

import React, { createContext, useState, useEffect } from 'react';

// Buat context
export const ThemeContext = createContext();

// Buat provider yang akan membungkus aplikasi
export const ThemeProvider = ({ children }) => {
    const [setting, setSetting] = useState(() => localStorage.getItem('themeSetting') || 'light');
    const [effective, setEffective] = useState('light');

    useEffect(() => {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const compute = () => {
            const next = setting === 'auto' ? (mq.matches ? 'dark' : 'light') : setting;
            setEffective(next);
            document.body.setAttribute('data-theme', next);
        };
        compute();
        const listener = () => setting === 'auto' && compute();
        mq.addEventListener?.('change', listener);
        localStorage.setItem('themeSetting', setting);
        return () => mq.removeEventListener?.('change', listener);
    }, [setting]);

    const cycleTheme = () => {
        setSetting(prev => (prev === 'light' ? 'dark' : prev === 'dark' ? 'auto' : 'light'));
    };

    return (
        <ThemeContext.Provider value={{ theme: effective, setting, toggleTheme: cycleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};