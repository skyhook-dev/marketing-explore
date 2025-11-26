import React, { useState } from 'react';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';

const RequestDemo = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        role: '',
        teamSize: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleEmailSubmit = (e) => {
        e.preventDefault();
        if (formData.email) {
            setStep(2);
        }
    };

    const handleFinalSubmit = (e) => {
        e.preventDefault();
        // Handle form submission - integrate with backend/CRM
        console.log('Demo request submitted:', formData);
        alert('Thank you! We\'ll be in touch shortly to schedule your demo.');
    };

    return (
        <div className="page request-demo">
            <Section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">Request a Demo</div>
                    <h1 className="hero-title">
                        See Skyhook in <span className="text-gradient">action</span>
                    </h1>
                    <p className="hero-subtitle">
                        Schedule a personalized demo with our team and discover how Skyhook can transform your deployment workflow.
                    </p>
                </div>
            </Section>

            <Section dark>
                <div className="split-layout" style={{ maxWidth: '1200px', margin: '0 auto', alignItems: 'flex-start' }}>
                    <div className="split-content">
                        <h2>What you'll get</h2>
                        <div className="feature-list" style={{ marginTop: '2rem' }}>
                            <div className="feature-item" style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div style={{ fontSize: '1.5rem' }}>✅</div>
                                <div>
                                    <h4 style={{ marginBottom: '0.5rem' }}>Personalized walkthrough</h4>
                                    <p className="text-muted">See how Skyhook fits your specific use case and infrastructure needs.</p>
                                </div>
                            </div>
                            <div className="feature-item" style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div style={{ fontSize: '1.5rem' }}>✅</div>
                                <div>
                                    <h4 style={{ marginBottom: '0.5rem' }}>Architecture review</h4>
                                    <p className="text-muted">Our experts will review your current setup and provide recommendations.</p>
                                </div>
                            </div>
                            <div className="feature-item" style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div style={{ fontSize: '1.5rem' }}>✅</div>
                                <div>
                                    <h4 style={{ marginBottom: '0.5rem' }}>Q&A session</h4>
                                    <p className="text-muted">Ask our team anything about features, pricing, migration, and support.</p>
                                </div>
                            </div>
                            <div className="feature-item" style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div style={{ fontSize: '1.5rem' }}>✅</div>
                                <div>
                                    <h4 style={{ marginBottom: '0.5rem' }}>Custom POC plan</h4>
                                    <p className="text-muted">Get a tailored proof-of-concept plan to validate Skyhook for your team.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="split-media">
                        <div style={{
                            background: 'var(--card-bg)',
                            border: '1px solid var(--border)',
                            borderRadius: 'var(--radius-lg)',
                            padding: '3rem 2.5rem',
                            boxShadow: 'var(--shadow-xl)',
                            maxWidth: '500px'
                        }}>
                            {step === 1 ? (
                                <form onSubmit={handleEmailSubmit}>
                                    <div style={{
                                        marginBottom: '0.75rem',
                                        color: 'var(--text-tertiary)',
                                        fontSize: '0.8125rem',
                                        fontWeight: '600',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em'
                                    }}>
                                        Step 1 of 2
                                    </div>
                                    <h3 style={{
                                        marginBottom: '0.75rem',
                                        fontSize: '2rem',
                                        fontWeight: '700'
                                    }}>
                                        Request your demo
                                    </h3>
                                    <p className="text-muted" style={{
                                        marginBottom: '2.5rem',
                                        fontSize: '1rem',
                                        lineHeight: '1.6'
                                    }}>
                                        Enter your work email to get started
                                    </p>

                                    <div className="form-group" style={{ marginBottom: '2rem' }}>
                                        <label htmlFor="email">Work Email *</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="form-input"
                                            placeholder="you@company.com"
                                            autoFocus
                                            style={{ fontSize: '1rem' }}
                                        />
                                    </div>

                                    <Button variant="primary" type="submit" style={{
                                        width: '100%',
                                        padding: '1rem',
                                        fontSize: '1rem',
                                        fontWeight: '600'
                                    }}>
                                        Next
                                    </Button>

                                    <p className="text-muted text-sm" style={{
                                        marginTop: '1.5rem',
                                        textAlign: 'center',
                                        fontSize: '0.875rem'
                                    }}>
                                        We typically respond within 24 hours
                                    </p>
                                </form>
                            ) : (
                                <form onSubmit={handleFinalSubmit}>
                                    <div style={{
                                        marginBottom: '0.75rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem'
                                    }}>
                                        <button
                                            type="button"
                                            onClick={() => setStep(1)}
                                            style={{
                                                background: 'none',
                                                border: 'none',
                                                color: 'var(--text-secondary)',
                                                cursor: 'pointer',
                                                fontSize: '1.25rem',
                                                padding: '0.25rem',
                                                display: 'flex',
                                                alignItems: 'center',
                                                transition: 'color 0.2s',
                                                lineHeight: 1
                                            }}
                                            onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
                                            onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                                        >
                                            ←
                                        </button>
                                        <span style={{
                                            color: 'var(--text-tertiary)',
                                            fontSize: '0.8125rem',
                                            fontWeight: '600',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.05em'
                                        }}>
                                            Step 2 of 2
                                        </span>
                                    </div>
                                    <h3 style={{
                                        marginBottom: '0.75rem',
                                        fontSize: '2rem',
                                        fontWeight: '700'
                                    }}>
                                        Tell us about yourself
                                    </h3>
                                    <p className="text-muted" style={{
                                        marginBottom: '2.5rem',
                                        fontSize: '1rem',
                                        lineHeight: '1.6'
                                    }}>
                                        Help us prepare for your demo
                                    </p>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                        <div className="form-group">
                                            <label htmlFor="firstName">First Name *</label>
                                            <input
                                                type="text"
                                                id="firstName"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                required
                                                className="form-input"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="lastName">Last Name *</label>
                                            <input
                                                type="text"
                                                id="lastName"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                required
                                                className="form-input"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                                        <label htmlFor="company">Company *</label>
                                        <input
                                            type="text"
                                            id="company"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            required
                                            className="form-input"
                                        />
                                    </div>

                                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                                        <label htmlFor="role">Role *</label>
                                        <select
                                            id="role"
                                            name="role"
                                            value={formData.role}
                                            onChange={handleChange}
                                            required
                                            className="form-input"
                                        >
                                            <option value="">Select your role</option>
                                            <option value="developer">Software Engineer</option>
                                            <option value="devops">DevOps Engineer</option>
                                            <option value="platform">Platform Engineer</option>
                                            <option value="architect">Solutions Architect</option>
                                            <option value="engineering-manager">Engineering Manager</option>
                                            <option value="cto">CTO/VP Engineering</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>

                                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                                        <label htmlFor="teamSize">Team Size *</label>
                                        <select
                                            id="teamSize"
                                            name="teamSize"
                                            value={formData.teamSize}
                                            onChange={handleChange}
                                            required
                                            className="form-input"
                                        >
                                            <option value="">Select team size</option>
                                            <option value="1-10">1-10 developers</option>
                                            <option value="11-50">11-50 developers</option>
                                            <option value="51-200">51-200 developers</option>
                                            <option value="200+">200+ developers</option>
                                        </select>
                                    </div>

                                    <div className="form-group" style={{ marginBottom: '2rem' }}>
                                        <label htmlFor="message">How can we help? (Optional)</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows="4"
                                            className="form-input"
                                            placeholder="Tell us about your use case, challenges, or questions..."
                                        />
                                    </div>

                                    <Button variant="primary" type="submit" style={{
                                        width: '100%',
                                        padding: '1rem',
                                        fontSize: '1rem',
                                        fontWeight: '600'
                                    }}>
                                        Schedule Demo
                                    </Button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </Section>

            <Section className="trusted-by">
                <div className="section-header">
                    <h2>Trusted by leading engineering teams</h2>
                </div>
                <div className="logos-grid" style={{ display: 'flex', gap: '3rem', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', opacity: 0.6 }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>Company A</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>Company B</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>Company C</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>Company D</div>
                </div>
            </Section>
        </div>
    );
};

export default RequestDemo;
