import React from 'react';

const DownloadCTA = () => {
    return (
        <section className="download-cta" id="download">
            <div className="cta-bg-shapes">
                <div className="cta-shape cta-shape-1"></div>
                <div className="cta-shape cta-shape-2"></div>
            </div>
            <div className="container">
                <div className="cta-content">
                    <h2 className="cta-title">Ready to Find Your Perfect Stay?</h2>
                    <p className="cta-text">Download the app now and discover verified rooms, PGs with 1-day stay options, and
                        compatible roommates — all for free!</p>
                    <div className="app-buttons">
                        <a href="#" className="app-btn">
                            <div className="app-btn-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path
                                        d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                                </svg>
                            </div>
                            <div className="app-btn-text">
                                <span className="app-btn-small">Download on the</span>
                                <span className="app-btn-large">App Store</span>
                            </div>
                        </a>
                        <a href="#" className="app-btn">
                            <div className="app-btn-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path
                                        d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                                </svg>
                            </div>
                            <div className="app-btn-text">
                                <span className="app-btn-small">Get it on</span>
                                <span className="app-btn-large">Google Play</span>
                            </div>
                        </a>
                    </div>
                    <div className="cta-stats">
                        <div className="cta-stat">
                            <span className="cta-stat-icon">⭐</span>
                            <span className="cta-stat-value">4.8</span>
                            <span className="cta-stat-label">App Rating</span>
                        </div>
                        <div className="cta-stat">
                            <span className="cta-stat-icon">📥</span>
                            <span className="cta-stat-value">100K+</span>
                            <span className="cta-stat-label">Downloads</span>
                        </div>
                        <div className="cta-stat">
                            <span className="cta-stat-icon">❤️</span>
                            <span className="cta-stat-value">50K+</span>
                            <span className="cta-stat-label">Happy Users</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DownloadCTA;
