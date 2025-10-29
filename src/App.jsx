// src/App.jsx

import React, { useEffect, useState } from 'react';
import Footer from './components/Footer.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import CinematicJourney from './CinematicJourney.jsx';
import WelcomeModal from './components/WelcomeModal.jsx';

import { profileData } from './data/profileData';

function App() {
    const [showWelcome, setShowWelcome] = useState(false);
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if (params.has('welcome')) {
            setShowWelcome(true);
            return;
        }
        const seen = localStorage.getItem('seen_welcome');
        if (!seen) {
            setShowWelcome(true);
            localStorage.setItem('seen_welcome', '1');
        }
    }, []);
    return (
        <>
            {/* Replace traditional layout with cinematic journey */}
            <WelcomeModal isOpen={showWelcome} onClose={()=>setShowWelcome(false)} />
            <ErrorBoundary>
                <CinematicJourney />
            </ErrorBoundary>
            <Footer />
        </>
    );
}

export default App;