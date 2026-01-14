import React from 'react';
import { ArrowRight, Link } from 'lucide-react';

const Services = () => {
    return (
        <section className="services" id="services">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">What We Offer</span>
                    <h2 className="section-title">Everything You Need for Your Stay</h2>
                    <p className="section-subtitle">From one-day PG stays to long-term accommodations, we've got all your
                        housing needs covered.</p>
                </div>
                <div className="services-grid">
                    <div className="service-card" data-aos="fade-up">
                        <div className="service-icon-wrapper">
                            <div className="service-icon">🏠</div>
                            <div className="service-icon-bg"></div>
                        </div>
                        <h3 className="service-title">Rooms & Flats</h3>
                        <p className="service-description">
                            Find affordable, verified rooms and flats with clear pricing and complete details — all without
                            brokers eating into your budget.
                        </p>
                        <ul className="service-features">
                            <li><span className="check">✓</span> No broker fees</li>
                            <li><span className="check">✓</span> Verified listings</li>
                            <li><span className="check">✓</span> Transparent pricing</li>
                            <li><span className="check">✓</span> Direct owner contact</li>
                        </ul>
                        <a href="#download" className="service-link">
                            Explore Rooms
                            <ArrowRight size={16} />
                        </a>
                    </div>

                    <div className="service-card featured" data-aos="fade-up" data-aos-delay="100">
                        <div className="featured-badge">Most Popular</div>
                        <div className="service-icon-wrapper">
                            <div className="service-icon">🛏️</div>
                            <div className="service-icon-bg"></div>
                        </div>
                        <h3 className="service-title">PGs & Hostels</h3>
                        <p className="service-description">
                            Short-term or long-term — we have PGs for every need. Perfect for interviews, exams, travel, or
                            extended stays.
                        </p>
                        <ul className="service-features">
                            <li><span className="check">✓</span> <strong>1-Day PG stays available</strong></li>
                            <li><span className="check">✓</span> Clean & safe facilities</li>
                            <li><span className="check">✓</span> Flexible extensions</li>
                            <li><span className="check">✓</span> Meals included options</li>
                        </ul>
                        <a href="#download" className="service-link">
                            Find PGs
                            <ArrowRight size={16} />
                        </a>
                    </div>

                    <div className="service-card" data-aos="fade-up" data-aos-delay="200">
                        <div className="service-icon-wrapper">
                            <div className="service-icon">👥</div>
                            <div className="service-icon-bg"></div>
                        </div>
                        <h3 className="service-title">Room Partner Matching</h3>
                        <p className="service-description">
                            Find compatible roommates based on lifestyle, budget, and preferences — making shared living
                            comfortable and hassle-free.
                        </p>
                        <ul className="service-features">
                            <li><span className="check">✓</span> Smart matching algorithm</li>
                            <li><span className="check">✓</span> Lifestyle compatibility</li>
                            <li><span className="check">✓</span> Budget alignment</li>
                            <li><span className="check">✓</span> Verified profiles</li>
                        </ul>
                        <a href="#download" className="service-link">
                            Find Partners
                            <ArrowRight size={16} />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
