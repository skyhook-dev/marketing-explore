import React from 'react';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';

const Deploy = () => {
    return (
        <div className="page deploy">
            <Section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">Release & Rollout</div>
                    <h1 className="hero-title">
                        Deploy with <span className="text-gradient">Skyhook</span>
                    </h1>
                    <p className="hero-subtitle">
                        Release your applications in a fast, repeatable, and worry-free process.
                        Skyhook takes container images from the Build stage and launches them onto your Kubernetes cluster.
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
                        <h3>Select an Image</h3>
                        <p>Choose the container image you want. Skyhook supports images from public or private registries, giving you full flexibility.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">2</div>
                        <h3>Define Deployment Settings</h3>
                        <p>Specify how your application should run – number of replicas, CPU/memory limits, environment variables, and any required services.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">3</div>
                        <h3>One-Click or CI-triggered Deploy</h3>
                        <p>Hit deploy in the dashboard or let Skyhook auto-deploy new images when they pass tests. Skyhook will create or update the Kubernetes Deployment.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">4</div>
                        <h3>Rolling Updates</h3>
                        <p>Skyhook updates your application using rolling updates by default. New pods come up before old ones are terminated.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">5</div>
                        <h3>Access & Networking</h3>
                        <p>Once running, your service is reachable via a stable endpoint. Skyhook can provision a DNS name and TLS certificate automatically.</p>
                    </div>
                </div>
            </Section>

            <Section className="features">
                <div className="section-header">
                    <h2>Deployment Features</h2>
                </div>
                <Card title="Zero-Downtime Deployments">
                    Uses Kubernetes rollout mechanisms to update applications without interrupting service. Updates are applied gradually, and only healthy pods receive traffic.
                </Card>
                <Card title="Declarative Configuration">
                    Everything about your deployment (replicas, environment vars, configs) can be defined in declarative files. Skyhook can sync with Git.
                </Card>
                <Card title="Canary & Blue-Green Support">
                    Gradually shift traffic between old and new versions or run two versions in parallel for testing.
                </Card>
                <Card title="Configurable Environments">
                    Deploy to multiple environments (dev, staging, prod) with the same process. You can promote a build through environments with one click.
                </Card>
                <Card title="Integration Hooks">
                    Integrate with external CI/CD systems or pipelines. For example, use a GitHub Action or ArgoCD to trigger Skyhook deployments via API.
                </Card>
            </Section>
        </div>
    );
};

export default Deploy;
