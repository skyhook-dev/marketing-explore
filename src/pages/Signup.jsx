import React from 'react';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';

const Signup = () => {
    return (
        <div className="page signup">
            <Section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">Get Started</div>
                    <h1 className="hero-title">
                        Start your <span className="text-gradient">Skyhook journey</span>
                    </h1>
                    <p className="hero-subtitle">
                        Join thousands of developers building the future of platform engineering.
                        Start for free, no credit card required.
                    </p>
                    <div className="cta-actions">
                        <Button variant="primary" href="https://app.skyhook.io" style={{ minWidth: '200px' }}>
                            Create Free Account
                        </Button>
                        <Button variant="secondary" href="https://github.com/login/oauth/authorize?client_id=skyhook" style={{ minWidth: '200px' }}>
                            Continue with GitHub
                        </Button>
                    </div>
                    <p className="mt-4 text-sm text-muted">
                        By signing up, you agree to our <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link>.
                    </p>
                </div>
            </Section>

            <Section className="features-grid" dark>
                <div className="section-header">
                    <h2>Everything you need to ship faster</h2>
                </div>
                <div className="grid-3-col">
                    <div className="feature-card">
                        <div className="icon">🚀</div>
                        <h3>Instant Deployments</h3>
                        <p>Connect your repo and deploy in seconds. We handle the infrastructure.</p>
                    </div>
                    <div className="feature-card">
                        <div className="icon">🛡️</div>
                        <h3>Enterprise Security</h3>
                        <p>SOC2 compliant, role-based access control, and automated security scanning.</p>
                    </div>
                    <div className="feature-card">
                        <div className="icon">⚡</div>
                        <h3>Global Edge Network</h3>
                        <p>Deploy your apps close to your users with our global edge network.</p>
                    </div>
                </div>
            </Section>

            <Section className="cta-section">
                <div className="cta-content">
                    <h2>Need a custom plan?</h2>
                    <p>Talk to our sales team about enterprise requirements.</p>
                    <div className="cta-actions">
                        <Button variant="secondary" to="/request-demo">Request Demo</Button>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default Signup;
