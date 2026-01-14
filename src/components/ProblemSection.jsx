import React from 'react';
import { UserX, BadgeIndianRupee, Building2, Clock } from 'lucide-react';

const ProblemSection = () => {
    return (
        <section className="problem-section" id="problem">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag section-tag-warning">The Challenge</span>
                    <h2 className="section-title">The Roommate & Accommodation Crisis</h2>
                    <p className="section-subtitle">Finding the right roommate is one of the biggest challenges for students and
                        working professionals. Here's why the current system is broken.</p>
                </div>

                <div className="problem-grid">
                    <div className="problem-card">
                        <div className="problem-icon">😓</div>
                        <h3 className="problem-title">Incompatible Roommates</h3>
                        <p className="problem-text">Most people end up living with incompatible roommates due to a lack of
                            reliable options — negatively affecting their daily routine, mental peace, and overall college
                            or work life.</p>
                    </div>

                    <div className="problem-card">
                        <div className="problem-icon">💸</div>
                        <h3 className="problem-title">High Brokerage Fees</h3>
                        <p className="problem-text">Students are forced to pay ₹5,000-₹20,000 in brokerage fees just to secure
                            basic accommodation — without any guarantee of quality, safety, or compatibility.</p>
                    </div>

                    <div className="problem-card">
                        <div className="problem-icon">🏢</div>
                        <h3 className="problem-title">Listings, Not People</h3>
                        <p className="problem-text">Current platforms focus only on property listings, not on people,
                            preferences, or affordability. There's no simple solution that truly understands your needs.</p>
                    </div>

                    <div className="problem-card">
                        <div className="problem-icon">⏰</div>
                        <h3 className="problem-title">No Flexible Options</h3>
                        <p className="problem-text">Need a place for just 1 day for an exam or interview? Most platforms don't
                            offer short-term stays, forcing you into long commitments or expensive hotels.</p>
                    </div>
                </div>

                <div className="problem-impact">
                    <div className="impact-content">
                        <h3 className="impact-title">The Result?</h3>
                        <p className="impact-text">Students waste <strong>time</strong>, <strong>money</strong>, and
                            <strong>mental peace</strong> — right when they should be focusing on their <strong>studies and
                                growth</strong>.</p>
                        <div className="impact-stats">
                            <div className="impact-stat">
                                <span className="impact-number">₹15K+</span>
                                <span className="impact-label">Avg. wasted on brokers</span>
                            </div>
                            <div className="impact-stat">
                                <span className="impact-number">3 weeks</span>
                                <span className="impact-label">Avg. time to find a room</span>
                            </div>
                            <div className="impact-stat">
                                <span className="impact-number">60%</span>
                                <span className="impact-label">Face roommate conflicts</span>
                            </div>
                        </div>
                    </div>
                    <div className="impact-visual">
                        <div className="solution-arrow">
                            <span className="arrow-text">There's a better way</span>
                            <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 5v14M19 12l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProblemSection;
