import React from 'react';
import Section from '../../components/ui/Section';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const PreviewEnvironments = () => {
    return (
        <div className="page preview-environments">
            <Section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">One-click Ephemeral Environments</div>
                    <h1 className="hero-title">
                        Preview Environments with <span className="text-gradient">Skyhook</span>
                    </h1>
                    <p className="hero-subtitle">
                        Test, iterate and collaborate using pre-production environments for every specific code branch or pull request.
                    </p>
                    <div className="hero-actions">
                        <Button variant="primary" to="/signup">Start Now</Button>
                        <Button variant="secondary" to="/demo">See a Demo</Button>
                    </div>
                </div>
            </Section>

            <Section className="intro-text" dark>
                <div className="section-header">
                    <h2>Preview environments made easy</h2>
                    <p>
                        Skyhook automatically spins up a production-like environment for every pull request – no scripts, no waiting and full environment parity.
                        It’s a Kubernetes-native approach solution that fits right into your workflow.
                    </p>
                </div>
                <div className="grid-2-col">
                    <div>
                        <h3>Quick testing, feedback and collaboration</h3>
                        <p>
                            Every feature branch or PR gets its own live environment in minutes for quick testing, feedback and collaboration.
                            Each skyhook preview environment is an isolated clone of production and includes all the necessary apps, and services.
                        </p>
                    </div>
                    <div>
                        <h3>Kubernetes-native & flexible</h3>
                        <p>
                            Skyhook runs on your Kubernetes clusters (any cloud or on-prem), tapping into the full power of K8s without the steep learning curve.
                            Under the hood it provisions environments on Kubernetes, without any need for Kubernetes expertise.
                        </p>
                    </div>
                </div>
            </Section>

            <Section className="how-it-works">
                <div className="section-header">
                    <h2>How it works</h2>
                </div>
                <div className="steps-grid">
                    <div className="step-card">
                        <div className="step-number">1</div>
                        <h3>Open a pull request or spin a new env through the UI</h3>
                        <p>It’s as simple as that to kick off a new isolated environment with your required set of services.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">2</div>
                        <h3>Your preview environment is deployed</h3>
                        <p>Skyhook automatically builds and deploys a complete, isolated environment for that PR on your Kubernetes cluster.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">3</div>
                        <h3>Test, share, and merge</h3>
                        <p>Each preview environment gets a unique URL. When you merge or close the PR, Skyhook tears down the environment automatically.</p>
                    </div>
                </div>
            </Section>

            <Section className="benefits" dark>
                <div className="split-layout">
                    <div className="split-content">
                        <h2>The preview environments you need, without the work</h2>
                        <p>
                            Preview environments means that workflows can be easily promoted, but actually doing this requires devops effort you may not be able to support.
                            Free your platform and ops people to focus on what matters most.
                        </p>
                        <h3 style={{ marginTop: '2rem' }}>The developer interface that makes it easy</h3>
                        <p>
                            Skyhook is an easy way to abstract and simplify self-service for developers.
                            Using it you can build the internal developer platform that developers need.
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
                                <div className="placeholder-ui-deploy">
                                    <div className="ui-sidebar"></div>
                                    <div className="ui-main">
                                        <div className="ui-header"></div>
                                        <div className="ui-content-rows">
                                            <div className="ui-row" style={{ width: '80%' }}></div>
                                            <div className="ui-row" style={{ width: '60%' }}></div>
                                        </div>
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
                    <p>It’s easy to try, easy to get to work and doesn’t pose the lock-in risk that’s inherent in PaaS or non Kubernetes platforms.</p>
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

export default PreviewEnvironments;
