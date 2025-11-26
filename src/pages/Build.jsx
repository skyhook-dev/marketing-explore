import React from 'react';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';

const Build = () => {
    return (
        <div className="page build">
            <Section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">CI & Artifacts</div>
                    <h1 className="hero-title">
                        Build with <span className="text-gradient">Skyhook</span>
                    </h1>
                    <p className="hero-subtitle">
                        Take your code from repository to container image with unmatched speed and reliability.
                        Leverage a Kubernetes-native pipeline that scales on demand.
                    </p>
                </div>
            </Section>

            <Section className="how-it-works" dark>
                <div className="section-header">
                    <h2>How It Works</h2>
                </div>
                <div className="steps-grid">
                    <div className="step-card">
                        <div className="step-number">1</div>
                        <h3>Connect Your Repo</h3>
                        <p>Link your Git repository (GitHub, GitLab, etc.) to Skyhook. Commits can automatically trigger the build pipeline.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">2</div>
                        <h3>Containerized Build Process</h3>
                        <p>Skyhook ensures the process end-to-end: compile code, run tests, and package your application with consistency across environments.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">3</div>
                        <h3>Flexible Build Configuration</h3>
                        <p>Use your own Dockerfile or use the Skyhook defaults. Customize environment variables and dependencies as needed.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">4</div>
                        <h3>Optimized Artifacts</h3>
                        <p>The pipeline produces an OCI-compliant container image (and other artifacts if configured) ready for deployment.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">5</div>
                        <h3>Feedback & Logs</h3>
                        <p>Developers get immediate feedback. Real-time logs and notifications inform you of success or failure.</p>
                    </div>
                </div>
            </Section>

            <Section className="features">
                <div className="section-header">
                    <h2>Powerful Build Features</h2>
                </div>
                <div className="comparison-grid">
                    <Card title="Bulletproof CI">
                        The system can run multiple builds in parallel, auto-scaling build agents to meet your team’s demand.
                    </Card>
                    <Card title="Layer Caching">
                        Intelligent caching speeds up repeat builds by reusing unchanged layers, dramatically cutting down build times.
                    </Card>
                    <Card title="Security Scanning">
                        Integrate container scanning tools in the pipeline. Plug in vulnerability scanners or linters easily.
                    </Card>
                    <Card title="Multi-Language Support">
                        Build applications in Node, Python, Java, Go, or any language. If it can run in a container, Skyhook can build it.
                    </Card>
                    <Card title="Configuration as Code">
                        Define build steps and environment in a YAML config. Your build process lives alongside your code.
                    </Card>
                    <Card title="Artifact Management">
                        Store build outputs and track build history. Every build is tagged and timestamped for full traceability.
                    </Card>
                </div>
            </Section>
        </div>
    );
};

export default Build;
