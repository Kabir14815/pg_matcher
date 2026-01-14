import React from 'react';

const Features = () => {
    return (
        <section className="features" id="features">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Why Choose Us</span>
                    <h2 className="section-title">Built for Your Peace of Mind</h2>
                    <p className="section-subtitle">Every feature is designed to make your room-finding journey smooth, safe,
                        and hassle-free.</p>
                </div>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon-box">
                            <span>📱</span>
                        </div>
                        <h4 className="feature-title">Everything In One App</h4>
                        <p className="feature-text">Search, book, connect, and manage — all from a single, intuitive mobile app.
                        </p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon-box">
                            <span>🔒</span>
                        </div>
                        <h4 className="feature-title">Verified & Trusted</h4>
                        <p className="feature-text">All listings and profiles are thoroughly verified for your safety and peace
                            of mind.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon-box">
                            <span>💰</span>
                        </div>
                        <h4 className="feature-title">Zero Brokerage</h4>
                        <p className="feature-text">Connect directly with owners. No middlemen, no hidden fees — just honest
                            pricing.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon-box">
                            <span>⚡</span>
                        </div>
                        <h4 className="feature-title">Instant Booking</h4>
                        <p className="feature-text">Book your room or PG instantly with our secure, hassle-free booking process.
                        </p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon-box">
                            <span>🎯</span>
                        </div>
                        <h4 className="feature-title">Smart Matching</h4>
                        <p className="feature-text">Our algorithm finds roommates who match your lifestyle, habits, and budget.
                        </p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon-box">
                            <span>🔄</span>
                        </div>
                        <h4 className="feature-title">Flexible Stays</h4>
                        <p className="feature-text">From 1-day to 1-year, choose the stay duration that works for you. Extend
                            anytime.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
