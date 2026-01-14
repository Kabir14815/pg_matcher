import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <a href="#" className="logo">
                            <span className="logo-icon">🏠</span>
                            <span className="logo-text">FindYourRoom<span className="logo-highlight">Partner</span></span>
                        </a>
                        <p className="footer-tagline">Making room-finding simple, safe, and hassle-free for everyone.</p>
                        <div className="social-links">
                            <a href="#" className="social-link" aria-label="Facebook">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="social-link" aria-label="Instagram">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="social-link" aria-label="Twitter">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="social-link" aria-label="LinkedIn">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>
                    <div className="footer-links">
                        <h4 className="footer-title">Services</h4>
                        <ul>
                            <li><a href="#">Rooms & Flats</a></li>
                            <li><a href="#">PGs & Hostels</a></li>
                            <li><a href="#">1-Day Stay</a></li>
                            <li><a href="#">Find Roommates</a></li>
                        </ul>
                    </div>
                    <div className="footer-links">
                        <h4 className="footer-title">Company</h4>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Press</a></li>
                            <li><a href="#">Contact</a></li>
                        </ul>
                    </div>
                    <div className="footer-links">
                        <h4 className="footer-title">Support</h4>
                        <ul>
                            <li><a href="#">Help Center</a></li>
                            <li><a href="#">Safety</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 FindYourRoomPartner. All rights reserved.</p>
                    <p>Made with ❤️ in India</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
