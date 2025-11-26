import React from 'react';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Platform = () => {
    return (
        <div className="page platform">
            {/* Hero */}
            <Section className="hero">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Great DevOps, <br />
                        <span className="text-gradient">ready to roll</span>
                    </h1>
                    <p className="hero-subtitle">
                        A Kubernetes platform that’s all set. Today Skyhook supports all your internal developer platform needs,
                        from platform set-up through migration and large scale deployments.
                        It’s the DevOps automation you’ve always needed.
                    </p>
                    <div className="hero-actions">
                        <Button variant="primary" to="/signup">Start Now</Button>
                        <Button variant="secondary" to="/demo">Get a Demo</Button>
                    </div>
                </div>
            </Section>

            {/* What is Skyhook */}
            <Section className="what-is-skyhook" dark>
                <div className="section-header">
                    <h2>What is Skyhook?</h2>
                    <p>
                        Skyhook is all the automation and work you would do to deliver a kubernetes-based platform,
                        available immediately, right in your cloud, on your terms, together with a developer interface.
                    </p>
                    <p style={{ marginTop: '1rem' }}>
                        It's a modern k8s-based internal developer platform that implements best practices and golden paths,
                        by orchestrating the best-of-breed open source and enterprise tools in the industry.
                    </p>
                </div>
            </Section>

            {/* Why Choose Skyhook (Reused) */}
            <Section className="why-choose">
                <div className="section-header">
                    <h2>Why Choose Skyhook?</h2>
                    <p>It’s easy to try, easy to get running and doesn’t present the lock-in risk that’s inherent to PaaS or non-Kubernetes platforms.</p>
                </div>
                <div className="comparison-grid">
                    <Card title="Best Practices Out-of-the-Box">
                        <p>Start strong with monitoring, rollout strategies, ephemeral environments and secret management.</p>
                        <div className="card-highlight">Kubernetes-based</div>
                        <p className="small">Simplify Kubernetes for developers and make management easy for DevOps.</p>
                    </Card>
                    <Card title="No Lock-in">
                        <p>Stay in control without being dependent on specific cloud providers or third-party tools. Unlike PaaS, you can easily migrate away.</p>
                        <div className="card-highlight">The Best Tools</div>
                        <p className="small">Skyhook has built-in support for the top tools in the Kubernetes ecosystem.</p>
                    </Card>
                    <Card title="Start and Scale Quickly">
                        <p>Get started in minutes, not days, with our fully configured environment. Grows with your needs, regardless of engineering group size.</p>
                        <div className="card-highlight">Flexible</div>
                        <p className="small">With Kubernetes under the hood, all the ecosystem and advanced functionality is readily available when you need it.</p>
                    </Card>
                </div>
            </Section>

            {/* SDLC Coverage */}
            <Section className="sdlc-coverage" dark>
                <div className="section-header">
                    <h2>Our platform covers the entire SDLC</h2>
                    <p>Easy to get started and to migrate from. It’s easy to start using Skyhook and it’s also easy to stop using it since there is no PaaS lock-in.</p>
                </div>
                <div className="sdlc-grid">
                    <div className="sdlc-item">
                        <h3>Build</h3>
                        <p>Automated container builds</p>
                    </div>
                    <div className="sdlc-item">
                        <h3>Deploy</h3>
                        <p>GitOps & Rollouts</p>
                    </div>
                    <div className="sdlc-item">
                        <h3>Run</h3>
                        <p>K8s Orchestration</p>
                    </div>
                    <div className="sdlc-item">
                        <h3>Grow</h3>
                        <p>Scaling & Multi-cloud</p>
                    </div>
                    <div className="sdlc-item">
                        <h3>Observe</h3>
                        <p>Metrics & Logs</p>
                    </div>
                </div>
            </Section>

            {/* AI Ready */}
            <Section className="ai-ready">
                <div className="section-header">
                    <h2>AI-ready</h2>
                    <p>
                        Skyhook’s platform is set up to provide the right context to be used by your MCP server,
                        so you can set up ai-driven developer self-service quickly and easily.
                    </p>
                </div>
            </Section>

            {/* Integrations */}
            <Section className="integrations">
                <div className="section-header">
                    <h2>Integrates with the tools you love</h2>
                    <p>Skyhook works with your existing stack, not against it.</p>
                </div>
                <div className="integrations-grid">
                    <div className="integration-category">
                        <h3>Cloud Providers</h3>
                        <div className="logos-row">
                            <span>AWS</span>
                            <span>GCP</span>
                            <span>Azure</span>
                        </div>
                    </div>
                    <div className="integration-category">
                        <h3>Version Control</h3>
                        <div className="logos-row">
                            <span>GitHub</span>
                            <span>GitLab</span>
                            <span>Bitbucket</span>
                        </div>
                    </div>
                    <div className="integration-category">
                        <h3>Kubernetes Ecosystem</h3>
                        <div className="logos-row">
                            <span>ArgoCD</span>
                            <span>Helm</span>
                            <span>Kustomize</span>
                            <span>Istio</span>
                        </div>
                    </div>
                    <div className="integration-category">
                        <h3>Observability</h3>
                        <div className="logos-row">
                            <span>Prometheus</span>
                            <span>Grafana</span>
                            <span>Datadog</span>
                            <span>OpenTelemetry</span>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default Platform;
