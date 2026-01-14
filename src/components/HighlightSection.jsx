import React from 'react';
import BookingWidget from './BookingWidget';
import { FileText, BookOpen, Plane, RefreshCcw } from 'lucide-react';

const HighlightSection = () => {
    return (
        <section className="highlight-section" style={{ background: 'var(--gray-50)', paddingBottom: '6rem' }}>
            <div className="container">
                {/* Repositioned header for center alignment */}
                <div className="section-header" style={{ marginBottom: '2rem' }}>
                    <span className="section-tag">Special Feature</span>
                    <h2 className="section-title">Book Your 1-Day Stay</h2>
                    <p className="section-subtitle">
                        Perfect for job interviews, exams, or quick visits. Experience comfort without the commitment.
                    </p>
                </div>

                {/* The New Booking Widget */}
                <BookingWidget />

                {/* Feature Pills below widget */}
                <div style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    gap: '1rem', 
                    flexWrap: 'wrap', 
                    marginTop: '3rem',
                    marginBottom: '4rem'
                }}>
                    <div className="highlight-feature" style={{background: 'white', boxShadow: 'var(--shadow-sm)'}}>
                        <FileText className="feature-icon" />
                        <span>Interviews</span>
                    </div>
                    <div className="highlight-feature" style={{background: 'white', boxShadow: 'var(--shadow-sm)'}}>
                        <BookOpen className="feature-icon" />
                        <span>Exams</span>
                    </div>
                    <div className="highlight-feature" style={{background: 'white', boxShadow: 'var(--shadow-sm)'}}>
                        <Plane className="feature-icon" />
                        <span>Travel</span>
                    </div>
                    <div className="highlight-feature" style={{background: 'white', boxShadow: 'var(--shadow-sm)'}}>
                        <RefreshCcw className="feature-icon" />
                        <span>Trial Stay</span>
                    </div>
                </div>

                {/* Visual showing the price - Optional re-inclusion or change design */}
                <div style={{ textAlign: 'center' }}>
                     <p style={{ fontSize: '0.9rem', color: 'var(--gray-500)' }}>
                        Starts from <strong style={{ color: 'var(--secondary)', fontSize: '1.2rem' }}>₹299/day</strong> · Verified Stays · Instant Booking
                     </p>
                </div>
            </div>
        </section>
    );
};

export default HighlightSection;
