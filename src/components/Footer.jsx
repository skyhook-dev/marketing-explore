import React from 'react';
import { Link } from 'react-router-dom';
import ycBacked from '../assets/images/badges/yc_backed.png';
import googleCloud from '../assets/images/badges/google_cloud_partner.png';
import soc2 from '../assets/images/badges/soc2.png';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col brand-col">
                        <Link to="/" className="logo">
                            <div className="logo-icon">
                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M16 2L2 9L16 16L30 9L16 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M2 23L16 30L30 23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M2 9V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M30 9V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M16 16V30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <span className="logo-text">Skyhook</span>
                        </Link>

                        <div className="footer-badges">
                            <div className="badge-group">
                                <span className="badge-label">Backed by</span>
                                <img src={ycBacked} alt="Y Combinator" className="badge-img yc-badge" />
                            </div>
                            <img src={googleCloud} alt="Google Cloud Partner" className="badge-img google-badge" />
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4>Company</h4>
                        <Link to="/pricing">Pricing</Link>
                        <Link to="/blog">Blog</Link>
                        <a href="mailto:contact@skyhook.io">Contact Us</a>
                    </div>

                    <div className="footer-col">
                        <h4>Resources</h4>
                        <a href="https://docs.skyhook.io" target="_blank" rel="noopener noreferrer">Documentation</a>
                        <a href="https://docs.skyhook.io/general/product-changelog" target="_blank" rel="noopener noreferrer">Changelog</a>
                        <a href="https://status.skyhook.io/" target="_blank" rel="noopener noreferrer">Status</a>
                        <a href="https://trust.skyhook.io/" target="_blank" rel="noopener noreferrer">Trust Center</a>
                    </div>

                    <div className="footer-col soc2-col">
                        <img src={soc2} alt="AICPA SOC 2" className="badge-img soc2-badge" />
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Skyhook. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
