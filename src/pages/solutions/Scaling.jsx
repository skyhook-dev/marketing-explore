import React from 'react';
import Section from '../../components/ui/Section';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const Scaling = () => {
    return (
        <div className="page scaling">
            <Section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">Auto-Scaling</div>
                    <h1 className="hero-title">
                        Right size your platform <br />
                        <span className="text-gradient">Scale up or down, seamlessly</span>
                    </h1>
                    <p className="hero-subtitle">
                        Handle traffic surges and evolving workloads with automated scaling solutions.
                        Optimize resources and get rid of underutilization, without the toil.
                    </p>
                    <div className="hero-actions">
                        <Button variant="primary" to="/signup">Start Now</Button>
                        <Button variant="secondary" to="/demo">See a Demo</Button>
                    </div>
                </div>
            </Section>

            <Section className="intro-text" dark>
                <div className="section-header">
                    <h2>Autoscale efficiently</h2>
                    <p>
                        Skyhook lets you easily define your replica counts, so you can sit back and watch auto-scaling work.
                        You can define the guardrails to ensure that your platform scales according to your policies and processes.
                    </p>
                </div>
                <div className="grid-2-col">
                    <div>
                        <h3>Horizontal, vertical and event-driven</h3>
                        <p>
                            Using Skyhook, you can add or remove instances based on workload demands, adjust resources like CPU and memory dynamically
                            and scale based on real-time triggers like queue depth or incoming requests.
                        </p>
                    </div>
                    <div>
                        <h3>Cost Optimization</h3>
                        <p>
                            Schedule jobs to run when compute costs are more favorable.
                            You can also ensure automatic scale down during off-peak hours to save costs.
                        </p>
                    </div>
                </div>
            </Section>

            <Section className="benefits">
                <div className="split-layout">
                    <div className="split-content">
                        <h2>Your scaling needs, without the work</h2>
                        <p>
                            Instead of connecting tools and dealing with the cognitive load of Kubernetes and cloud platform,
                            Skyhook lets you scale seamlessly with the devops effort.
                        </p>
                        <h3 style={{ marginTop: '2rem' }}>A self-serve interface for a great developer experience</h3>
                        <p>
                            Skyhook doesn’t just provide the platform and guardrails, it also provides the developer self-service interface
                            that frees developers to code instead of struggling with platform issues.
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
                                            <div className="ui-row" style={{ width: '100%' }}></div>
                                            <div className="ui-row" style={{ width: '100%' }}></div>
                                            <div className="ui-row" style={{ width: '100%' }}></div>
                                            <div className="ui-row" style={{ width: '100%' }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            <Section className="why-choose" dark>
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

export default Scaling;
