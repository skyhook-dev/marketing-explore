import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from './ui/Button';
import {
    Layers,
    Sparkles,
    Hammer,
    Rocket,
    Play,
    TrendingUp,
    Eye,
    GitBranch,
    Zap,
    Users,
    BarChart,
    Shield,
    Activity,
    FileText,
    ChevronDown
} from 'lucide-react';

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [hoverDropdown, setHoverDropdown] = useState(null);
    const [disableHover, setDisableHover] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest('.dropdown')) {
                setOpenDropdown(null);
                setHoverDropdown(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [mobileMenuOpen]);

    const handleDropdownToggle = (dropdownName, event) => {
        event.stopPropagation();
        setDisableHover(false);
        setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
    };

    const handleMouseEnter = (dropdownName) => {
        if (!disableHover) {
            setHoverDropdown(dropdownName);
        }
    };

    const handleMouseLeave = () => {
        setHoverDropdown(null);
    };

    const closeDropdown = () => {
        setOpenDropdown(null);
        setHoverDropdown(null);
        setDisableHover(true);
        // Re-enable hover after a short delay
        setTimeout(() => setDisableHover(false), 200);
    };

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    const isDropdownOpen = (dropdownName) => {
        return openDropdown === dropdownName || hoverDropdown === dropdownName;
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <Link to="/" className="logo" onClick={closeMobileMenu}>
                    <Zap className="logo-icon" />
                    <span className="logo-text">Skyhook</span>
                </Link>

                {/* Desktop Nav */}
                <div className="nav-links desktop-only">
                    <Link to="/" className="nav-link">
                        Home
                    </Link>

                    <div
                        className={`dropdown ${isDropdownOpen('platform') ? 'active' : ''}`}
                        onMouseEnter={() => handleMouseEnter('platform')}
                        onMouseLeave={handleMouseLeave}
                    >
                        <span className="dropdown-trigger" onClick={(e) => handleDropdownToggle('platform', e)}>
                            Platform
                            <ChevronDown size={16} className="chevron" />
                        </span>
                        <div className="dropdown-content dropdown-large">
                            <div className="dropdown-header">
                                <h4>Platform</h4>
                                <p>Everything you need to build, deploy, and scale</p>
                            </div>

                            <div className="dropdown-grid">
                                <Link to="/platform" className="dropdown-item-rich featured" onClick={closeDropdown}>
                                    <div className="item-icon" style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' }}>
                                        <Layers size={20} />
                                    </div>
                                    <div className="item-content">
                                        <div className="item-title">Platform Overview</div>
                                        <div className="item-description">Complete platform capabilities</div>
                                    </div>
                                </Link>

                                <Link to="/platform/ai-agent" className="dropdown-item-rich featured" onClick={closeDropdown}>
                                    <div className="item-icon" style={{ background: 'linear-gradient(135deg, #f43f5e 0%, #fb7185 100%)' }}>
                                        <Sparkles size={20} />
                                    </div>
                                    <div className="item-content">
                                        <div className="item-title">AI Ready</div>
                                        <div className="item-description">Built for AI agents</div>
                                    </div>
                                </Link>
                            </div>

                            <div className="dropdown-divider"></div>

                            <div className="dropdown-section">
                                <div className="section-label">SDLC Tools</div>
                                <div className="dropdown-grid">
                                    <Link to="/platform/build" className="dropdown-item-rich" onClick={closeDropdown}>
                                        <div className="item-icon">
                                            <Hammer size={18} />
                                        </div>
                                        <div className="item-content">
                                            <div className="item-title">Build</div>
                                            <div className="item-description">Powerful build system</div>
                                        </div>
                                    </Link>

                                    <Link to="/platform/deploy" className="dropdown-item-rich" onClick={closeDropdown}>
                                        <div className="item-icon">
                                            <Rocket size={18} />
                                        </div>
                                        <div className="item-content">
                                            <div className="item-title">Deploy</div>
                                            <div className="item-description">Ship with confidence</div>
                                        </div>
                                    </Link>

                                    <Link to="/platform/run" className="dropdown-item-rich" onClick={closeDropdown}>
                                        <div className="item-icon">
                                            <Play size={18} />
                                        </div>
                                        <div className="item-content">
                                            <div className="item-title">Run</div>
                                            <div className="item-description">Reliable runtime</div>
                                        </div>
                                    </Link>

                                    <Link to="/platform/grow" className="dropdown-item-rich" onClick={closeDropdown}>
                                        <div className="item-icon">
                                            <TrendingUp size={18} />
                                        </div>
                                        <div className="item-content">
                                            <div className="item-title">Grow</div>
                                            <div className="item-description">Scale effortlessly</div>
                                        </div>
                                    </Link>

                                    <Link to="/platform/observe" className="dropdown-item-rich" onClick={closeDropdown}>
                                        <div className="item-icon">
                                            <Eye size={18} />
                                        </div>
                                        <div className="item-content">
                                            <div className="item-title">Observe</div>
                                            <div className="item-description">Monitor everything</div>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div
                        className={`dropdown ${isDropdownOpen('solutions') ? 'active' : ''}`}
                        onMouseEnter={() => handleMouseEnter('solutions')}
                        onMouseLeave={handleMouseLeave}
                    >
                        <span className="dropdown-trigger" onClick={(e) => handleDropdownToggle('solutions', e)}>
                            Solutions
                            <ChevronDown size={16} className="chevron" />
                        </span>
                        <div className="dropdown-content dropdown-medium">
                            <div className="dropdown-header">
                                <h4>Solutions</h4>
                                <p>Purpose-built for your needs</p>
                            </div>

                            <Link to="/solutions/preview-environments" className="dropdown-item-rich" onClick={closeDropdown}>
                                <div className="item-icon">
                                    <GitBranch size={18} />
                                </div>
                                <div className="item-content">
                                    <div className="item-title">Preview Environments</div>
                                    <div className="item-description">Test every change in isolation</div>
                                </div>
                            </Link>

                            <Link to="/solutions/rollout" className="dropdown-item-rich" onClick={closeDropdown}>
                                <div className="item-icon">
                                    <Zap size={18} />
                                </div>
                                <div className="item-content">
                                    <div className="item-title">Rollout</div>
                                    <div className="item-description">Progressive deployments</div>
                                </div>
                            </Link>

                            <Link to="/solutions/developer-portal" className="dropdown-item-rich" onClick={closeDropdown}>
                                <div className="item-icon">
                                    <Users size={18} />
                                </div>
                                <div className="item-content">
                                    <div className="item-title">Self Service Portal</div>
                                    <div className="item-description">Empower your developers</div>
                                </div>
                            </Link>

                            <Link to="/solutions/scaling" className="dropdown-item-rich" onClick={closeDropdown}>
                                <div className="item-icon">
                                    <BarChart size={18} />
                                </div>
                                <div className="item-content">
                                    <div className="item-title">Scaling</div>
                                    <div className="item-description">Auto-scale with demand</div>
                                </div>
                            </Link>
                        </div>
                    </div>

                    <div
                        className={`dropdown ${isDropdownOpen('resources') ? 'active' : ''}`}
                        onMouseEnter={() => handleMouseEnter('resources')}
                        onMouseLeave={handleMouseLeave}
                    >
                        <span className="dropdown-trigger" onClick={(e) => handleDropdownToggle('resources', e)}>
                            Resources
                            <ChevronDown size={16} className="chevron" />
                        </span>
                        <div className="dropdown-content">
                            <Link to="/resources/blog" className="dropdown-item-rich" onClick={closeDropdown}>
                                <div className="item-icon">
                                    <FileText size={18} />
                                </div>
                                <div className="item-content">
                                    <div className="item-title">Blog</div>
                                    <div className="item-description">Latest insights</div>
                                </div>
                            </Link>

                            <a href="https://status.skyhook.io/" target="_blank" rel="noopener noreferrer" className="dropdown-item-rich" onClick={closeDropdown}>
                                <div className="item-icon">
                                    <Activity size={18} />
                                </div>
                                <div className="item-content">
                                    <div className="item-title">Status</div>
                                    <div className="item-description">System health</div>
                                </div>
                            </a>

                            <a href="https://trust.skyhook.io/" target="_blank" rel="noopener noreferrer" className="dropdown-item-rich" onClick={closeDropdown}>
                                <div className="item-icon">
                                    <Shield size={18} />
                                </div>
                                <div className="item-content">
                                    <div className="item-title">Security</div>
                                    <div className="item-description">Trust & compliance</div>
                                </div>
                            </a>

                            <a href="https://docs.skyhook.io/changelog/product-changelog" target="_blank" rel="noopener noreferrer" className="dropdown-item-rich" onClick={closeDropdown}>
                                <div className="item-icon">
                                    <Sparkles size={18} />
                                </div>
                                <div className="item-content">
                                    <div className="item-title">Changelog</div>
                                    <div className="item-description">What's new</div>
                                </div>
                            </a>
                        </div>
                    </div>

                    <a href="https://docs.skyhook.io" target="_blank" rel="noopener noreferrer" className="nav-link">
                        Docs
                    </a>

                    <Link to="/pricing" className="nav-link">
                        Pricing
                    </Link>

                    <Link to="/about" className="nav-link">
                        About
                    </Link>
                </div>

                <div className="nav-actions desktop-only">
                    <Button variant="ghost" href="https://app.skyhook.io">Login</Button>
                    <Button variant="primary" to="/signup">Sign Up</Button>
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-toggle" onClick={toggleMobileMenu} aria-label="Toggle menu">
                    <div className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </button>

                {/* Mobile Menu Overlay */}
                <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
                    <div className="mobile-menu-content">
                        <div className="mobile-nav-links">
                            <Link to="/" className="mobile-nav-link" onClick={closeMobileMenu}>Home</Link>

                            <div className="mobile-section-title">Platform</div>
                            <Link to="/platform" className="mobile-nav-sublink" onClick={closeMobileMenu}>Overview</Link>
                            <Link to="/platform/ai-agent" className="mobile-nav-sublink" onClick={closeMobileMenu}>AI Agents</Link>
                            <Link to="/platform/build" className="mobile-nav-sublink" onClick={closeMobileMenu}>Build</Link>
                            <Link to="/platform/deploy" className="mobile-nav-sublink" onClick={closeMobileMenu}>Deploy</Link>
                            <Link to="/platform/run" className="mobile-nav-sublink" onClick={closeMobileMenu}>Run</Link>
                            <Link to="/platform/grow" className="mobile-nav-sublink" onClick={closeMobileMenu}>Grow</Link>
                            <Link to="/platform/observe" className="mobile-nav-sublink" onClick={closeMobileMenu}>Observe</Link>

                            <div className="mobile-section-title">Solutions</div>
                            <Link to="/solutions/preview-environments" className="mobile-nav-sublink" onClick={closeMobileMenu}>Preview Envs</Link>
                            <Link to="/solutions/rollout" className="mobile-nav-sublink" onClick={closeMobileMenu}>Rollout</Link>
                            <Link to="/solutions/developer-portal" className="mobile-nav-sublink" onClick={closeMobileMenu}>Dev Portal</Link>
                            <Link to="/solutions/scaling" className="mobile-nav-sublink" onClick={closeMobileMenu}>Scaling</Link>

                            <div className="mobile-section-title">Resources</div>
                            <Link to="/resources/blog" className="mobile-nav-sublink" onClick={closeMobileMenu}>Blog</Link>
                            <a href="https://docs.skyhook.io" className="mobile-nav-sublink" onClick={closeMobileMenu}>Docs</a>
                            <Link to="/pricing" className="mobile-nav-link" onClick={closeMobileMenu}>Pricing</Link>
                            <Link to="/about" className="mobile-nav-link" onClick={closeMobileMenu}>About</Link>
                        </div>
                        <div className="mobile-nav-actions">
                            <Button variant="ghost" href="https://app.skyhook.io" className="w-full">Login</Button>
                            <Button variant="primary" to="/signup" className="w-full" onClick={closeMobileMenu}>Sign Up</Button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
