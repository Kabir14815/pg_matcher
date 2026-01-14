import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import ProblemSection from '../components/ProblemSection';
import Services from '../components/Services';
import HighlightSection from '../components/HighlightSection';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import DownloadCTA from '../components/DownloadCTA';

const Home = () => {
    useEffect(() => {
        // Scroll to top on mount
        window.scrollTo(0, 0);
    }, []);

    return (
        <main>
            <Hero />
            <ProblemSection />
            <Services />
            <HighlightSection />
            <Features />
            <HowItWorks />
            <Testimonials />
            <DownloadCTA />
        </main>
    );
};

export default Home;
