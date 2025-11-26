import React from 'react';
import Section from '../../components/ui/Section';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const DeveloperPortal = () => {
    return (
        <div className="page developer-portal">
            <Section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">Internal Developer Platform</div>
                    <h1 className="hero-title">
                        An internal developer portal and <span className="text-gradient">platform</span>, all in one
                    </h1>
                    <p className="hero-subtitle">
                        Skyhook is your kubernetes-based platform. Its developer interface turns Skyhook into an internal developer portal too.
                    </p>
                    <div className="hero-actions">
                        <Button variant="primary" to="/signup">Start Now</Button>
                        <Button variant="secondary" to="/demo">See a Demo</Button>
                    </div>
                </div>
            </Section>

            <Section className="intro-text" dark>
                <div className="split-layout">
                    <div className="split-content">
                        <h2>An effortless platform and an interface too</h2>
                        <p>
                            Skyhook’s basic setup delivers a kubernetes platform that’s made of the best dev tools you need,
                            saving you the toil to connect and configure them. We’re also flexible enough to support any change you can imagine.
                        </p>
                        <h3 style={{ marginTop: '2rem' }}>A great developer experience for developers and devops</h3>
                        <p>
                            Create an interface that delivers self-service actions that are abstracted, standards-compliant and follow the right golden paths.
                            Skyhook provides both the actual underlying platform and the interface, saving the weeks or months it takes to build them.
                        </p>
                    </div>
                    <div className="split-media">
                        <div className="mockup-window">
                            <div className="mockup-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                            </div>
                            <div className="mockup-body">
                                <div className="placeholder-ui-catalog">
                                    <div className="catalog-grid">
                                        <div className="catalog-item"></div>
                                        <div className="catalog-item"></div>
                                        <div className="catalog-item"></div>
                                        <div className="catalog-item"></div>
                                        <div className="catalog-item"></div>
                                        <div className="catalog-item"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            <Section className="why-choose">
                <div className="section-header">
                    <h2>Why Choose Skyhook?</h2>
                </div>
                <div className="comparison-grid">
                    <Card title="Best Practices Out-of-the-Box">
                        <p>Do work right with monitoring, rollout strategies, ephemeral environments and secret management.</p>
                        <div className="card-highlight">Kubernetes based</div>
                    </Card>
                    <Card title="No Lock-in">
                        <p>Retain full control with no dependencies on specific cloud providers or third-party tools.</p>
                        <div className="card-highlight">Best tools</div>
                    </Card>
                    <Card title="Start and scale quickly">
                        <p>Get started in minutes, not days, with our fully configured environment.</p>
                        <div className="card-highlight">Flexible</div>
                    </Card>
                </div>
            </Section>
        </div>
    );
};

export default DeveloperPortal;
