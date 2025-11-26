import React from 'react';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';

const About = () => {
    return (
        <div className="page about">
            <Section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">About Us</div>
                    <h1 className="hero-title">
                        We're building the <span className="text-gradient">future of DevOps</span>
                    </h1>
                    <p className="hero-subtitle">
                        Skyhook was founded by engineers who were tired of spending more time configuring Kubernetes than writing code.
                        Our mission is to make platform engineering accessible to everyone.
                    </p>
                </div>
            </Section>

            <Section className="mission" dark>
                <div className="split-layout">
                    <div className="split-content">
                        <h2>Our Mission</h2>
                        <p>
                            We believe that developers should be able to deploy and manage their applications without needing a PhD in Kubernetes.
                            At the same time, we believe that DevOps teams shouldn't be buried under a mountain of tickets.
                        </p>
                        <p style={{ marginTop: '1rem' }}>
                            Skyhook bridges the gap. We provide a platform that gives developers the autonomy they crave, while giving Ops the control and visibility they need.
                        </p>
                    </div>
                    <div className="split-media">
                        <div className="mockup-window">
                            <div className="mockup-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                            </div>
                            <div className="mockup-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <div style={{ fontSize: '4rem' }}>🚀</div>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            <Section className="values">
                <div className="section-header">
                    <h2>Our Values</h2>
                </div>
                <div className="grid-3-col">
                    <div className="value-card">
                        <h3>Developer First</h3>
                        <p>We design every feature with the developer experience in mind. If it's not intuitive, it's not finished.</p>
                    </div>
                    <div className="value-card">
                        <h3>Open Standards</h3>
                        <p>We build on top of open source giants like Kubernetes, Argo, and Prometheus. No proprietary lock-in.</p>
                    </div>
                    <div className="value-card">
                        <h3>Transparency</h3>
                        <p>We are open about how our platform works, our pricing, and our roadmap. Trust is earned.</p>
                    </div>
                </div>
            </Section>

            <Section className="cta-section">
                <div className="cta-content">
                    <h2>Join us on our journey</h2>
                    <p>We're always looking for talented individuals to join our team.</p>
                    <div className="cta-actions">
                        <Button variant="primary" to="/careers">View Careers</Button>
                        <Button variant="secondary" to="/contact">Contact Us</Button>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default About;
