import React, { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    useEffect(() => {
        let rafId;
        const shapes = document.querySelectorAll('.shape');

        // Optimized parallax effect using requestAnimationFrame
        const handleMouseMove = (e) => {
            if (rafId) return;

            rafId = requestAnimationFrame(() => {
                const x = (window.innerWidth - e.pageX) / 100;
                const y = (window.innerHeight - e.pageY) / 100;
                
                shapes.forEach((shape, index) => {
                    const speed = (index + 1) * 0.5;
                    shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
                });
                
                rafId = null;
            });
        };

        document.addEventListener('mousemove', handleMouseMove);
        
        // Trigger animations
        setTimeout(() => document.body.classList.add('loaded'), 100);
        
        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <section className="hero" id="hero">
            <div className="hero-bg-shapes">
                <div className="shape shape-1"></div>
                <div className="shape shape-2"></div>
                <div className="shape shape-3"></div>
            </div>
            <div className="container hero-container">
                <div className="hero-content">
                    <div className="hero-badge animate-fade-in">
                        <span className="badge-icon">✨</span>
                        <span>India's #1 Room & Roommate Finder</span>
                    </div>
                    <h1 className="hero-title animate-fade-in-up">
                        Find Your Perfect
                        <span className="gradient-text">Room & Roommate</span>
                        In Minutes
                    </h1>
                    <p className="hero-subtitle animate-fade-in-up">
                        Discover verified rooms, PGs with 1-day stay options, and compatible room partners.
                        Simple, fast, and trusted by thousands.
                    </p>
                    <div className="hero-cta animate-fade-in-up">
                        <a href="#download" className="btn btn-primary btn-large">
                            <span>Download Free App</span>
                            <ArrowRight className="btn-icon" />
                        </a>
                        <a href="#how-it-works" className="btn btn-secondary btn-large">
                            <span>See How It Works</span>
                        </a>
                    </div>
                    <div className="hero-stats animate-fade-in-up">
                        <div className="stat">
                            <span className="stat-number" data-count="50000">50K</span><span className="stat-plus">+</span>
                            <span className="stat-label">Active Users</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number" data-count="10000">10K</span><span className="stat-plus">+</span>
                            <span className="stat-label">Verified Listings</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number" data-count="25000">25K</span><span className="stat-plus">+</span>
                            <span className="stat-label">Matches Made</span>
                        </div>
                    </div>
                </div>
                <div className="hero-visual animate-fade-in-right">
                    <div className="phone-mockup">
                        <div className="phone-screen">
                            <div className="app-header">
                                <div className="app-logo">🏠</div>
                                <div className="app-search">
                                    <span>🔍</span>
                                    <span>Search rooms, PGs...</span>
                                </div>
                            </div>
                            <div className="app-cards">
                                <div className="app-card">
                                    <div className="card-image" style={{background: 'linear-gradient(135deg, #667eea, #764ba2)'}}>
                                    </div>
                                    <div className="card-details">
                                        <span className="card-title">Modern 2BHK</span>
                                        <span className="card-price">₹8,500/mo</span>
                                    </div>
                                </div>
                                <div className="app-card">
                                    <div className="card-image" style={{background: 'linear-gradient(135deg, #f093fb, #f5576c)'}}>
                                    </div>
                                    <div className="card-details">
                                        <span className="card-title">PG for Girls</span>
                                        <span className="card-price">₹5,000/mo</span>
                                    </div>
                                </div>
                                <div className="app-card">
                                    <div className="card-image" style={{background: 'linear-gradient(135deg, #4facfe, #00f2fe)'}}>
                                    </div>
                                    <div className="card-details">
                                        <span className="card-title">1-Day Stay PG</span>
                                        <span className="card-price">₹350/day</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="floating-card floating-card-1">
                            <span className="floating-icon">✅</span>
                            <span>Verified Listing</span>
                        </div>
                        <div className="floating-card floating-card-2">
                            <span className="floating-icon">🛏️</span>
                            <span>1-Day Stay Available</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hero-wave">
                <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
                    <path
                        d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
                        fill="#f8fafc" />
                </svg>
            </div>
        </section>
    );
};

export default Hero;
