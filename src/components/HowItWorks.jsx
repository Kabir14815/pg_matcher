import React from 'react';

const HowItWorks = () => {
    return (
        <section className="how-it-works" id="how-it-works">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Simple Process</span>
                    <h2 className="section-title">How It Works</h2>
                    <p className="section-subtitle">Finding your perfect stay is easier than ever. Just 6 simple steps to your
                        new home.</p>
                </div>
                <div className="steps-container">
                    <div className="steps-line"></div>
                    <div className="step" data-step="1">
                        <div className="step-number">1</div>
                        <div className="step-content">
                            <div className="step-icon">🔍</div>
                            <h4 className="step-title">Search & Explore</h4>
                            <p className="step-text">Open the app and browse verified rooms, PGs, and shared accommodations
                                based on location, budget, and preferences.</p>
                        </div>
                    </div>
                    <div className="step" data-step="2">
                        <div className="step-number">2</div>
                        <div className="step-content">
                            <div className="step-icon">📅</div>
                            <h4 className="step-title">Choose Your Duration</h4>
                            <p className="step-text">Need a 1-day stay for an interview? Or looking for long-term? We have
                                flexible options for every need.</p>
                        </div>
                    </div>
                    <div className="step" data-step="3">
                        <div className="step-number">3</div>
                        <div className="step-content">
                            <div className="step-icon">📷</div>
                            <h4 className="step-title">View Complete Details</h4>
                            <p className="step-text">Check photos, amenities, pricing, rules, and availability. No surprises —
                                everything is transparent.</p>
                        </div>
                    </div>
                    <div className="step" data-step="4">
                        <div className="step-number">4</div>
                        <div className="step-content">
                            <div className="step-icon">📲</div>
                            <h4 className="step-title">Book Instantly</h4>
                            <p className="step-text">Secure your room or PG directly through the app with our simple and secure
                                booking system.</p>
                        </div>
                    </div>
                    <div className="step" data-step="5">
                        <div className="step-number">5</div>
                        <div className="step-content">
                            <div className="step-icon">🤝</div>
                            <h4 className="step-title">Find Room Partners</h4>
                            <p className="step-text">Looking for a roommate? Our smart matching connects you with compatible
                                people who share your preferences.</p>
                        </div>
                    </div>
                    <div className="step" data-step="6">
                        <div className="step-number">6</div>
                        <div className="step-content">
                            <div className="step-icon">🎉</div>
                            <h4 className="step-title">Move In with Confidence</h4>
                            <p className="step-text">Once booked, just move in and enjoy your stay. We take care of the rest!
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
