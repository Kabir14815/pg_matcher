import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Home } from 'lucide-react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
             if (!ticking) {
                window.requestAnimationFrame(() => {
                    if (window.scrollY > 50) {
                        setScrolled(true);
                    } else {
                        setScrolled(false);
                    }
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
            <div className="container nav-container">
                <Link to="/" className="logo">
                    <span className="logo-icon">🏠</span>
                    <span className="logo-text">FindYourRoom<span className="logo-highlight">Partner</span></span>
                </Link>
                <div className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`} id="navMenu">
                    <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                    <a href="/#services" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Services</a>
                    <a href="/#features" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Features</a>
                    <Link to="/listings" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Find PGs</Link>
                    <a href="#download" className="nav-btn" onClick={() => setMobileMenuOpen(false)}>Download App</a>
                </div>
                <button 
                    className={`hamburger ${mobileMenuOpen ? 'active' : ''}`} 
                    id="hamburger" 
                    aria-label="Toggle menu"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
