import React from 'react';
import Section from '../../components/ui/Section';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const Rollout = () => {
    return (
        <div className="page rollout">
            <Section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">Safe Deployments</div>
                    <h1 className="hero-title">
                        Minimize Deployment Risk with <span className="text-gradient">Rollout Strategies</span>
                    </h1>
                    <p className="hero-subtitle">
                        Control rollouts to minimize risk and ensure stability. Use traffic splitting to gradually increase traffic to new versions.
                    </p>
                    <div className="hero-actions">
                        <Button variant="primary" to="/signup">Start Now</Button>
                        <Button variant="secondary" to="/demo">See a Demo</Button>
                    </div>
                </div>
            </Section>

            <Section className="intro-text" dark>
                <div className="section-header">
                    <h2>Rollouts made easy</h2>
                    <p>
                        Skyhook uses traffic splitting to gradually increase traffic to new versions based on your requirements and user feedback.
                        It also leverages automated rollbacks to instantly revert to the previous version if predefined thresholds are breached.
                    </p>
                </div>
                <div className="grid-2-col">
                    <div>
                        <h3>Quick and controlled</h3>
                        <p>
                            Skyhook lets you define rollout rules and policies for different environments and service types.
                            It works seamlessly with tools like Argo Rollouts and Istio.
                        </p>
                    </div>
                    <div>
                        <h3>Automated Safety</h3>
                        <p>
                            If error rates spike or latency increases, Skyhook automatically halts the rollout and rolls back traffic,
                            ensuring your users aren't impacted by bad deployments.
                        </p>
                    </div>
                </div>
            </Section>

            <Section className="benefits">
                <div className="split-layout">
                    <div className="split-content">
                        <h2>The rollout strategy you need, without the work</h2>
                        <p>
                            Gradual, targeted and safe deployments are crucial for success, but actually doing this requires devops effort you may not be able to support.
                            Free your platform and ops people to focus on what matters most and leverage Skyhook’s rollout strategies support.
                        </p>
                        <h3 style={{ marginTop: '2rem' }}>A developer interface for easy canary deployments</h3>
                        <p>
                            Skyhook is an easy way to abstract and simplify self-service for developers.
                            Using it you can build the internal developer platform that will let developers focus on writing code rather than struggle rollout.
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
                                            <div className="ui-row" style={{ width: '100%', background: 'linear-gradient(90deg, var(--primary) 20%, #2a2a30 20%)' }}></div>
                                            <div className="ui-row" style={{ width: '100%', background: 'linear-gradient(90deg, var(--primary) 50%, #2a2a30 50%)' }}></div>
                                            <div className="ui-row" style={{ width: '100%', background: 'linear-gradient(90deg, var(--primary) 100%, #2a2a30 100%)' }}></div>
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

export default Rollout;
