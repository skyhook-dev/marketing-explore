import React from 'react';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';

const Run = () => {
    return (
        <div className="page run">
            <Section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">Runtime & Orchestration</div>
                    <h1 className="hero-title">
                        Run with <span className="text-gradient">Skyhook</span>
                    </h1>
                    <p className="hero-subtitle">
                        Keep your applications healthy, performant, and secure once they’re deployed.
                        Skyhook’s Kubernetes-native runtime ensures your containers are managed by battle-tested orchestration logic.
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
                        <h3>Kubernetes Orchestration</h3>
                        <p>Skyhook creates Kubernetes resources (Deployments, Pods, Services, etc.) on the cluster. Kubernetes schedules your pods on available nodes, taking into account resource needs and optimizing binpacking.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">2</div>
                        <h3>Health Management</h3>
                        <p>Each service can be configured with health checks (readiness and liveness probes). Skyhook will use these to let Kubernetes monitor the app’s health.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">3</div>
                        <h3>Scaling & Load Balancing</h3>
                        <p>The platform distributes traffic across multiple instances of your service using Kubernetes Services or Ingress. You can also define autoscaling policies.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">4</div>
                        <h3>Secure Separation</h3>
                        <p>Each service runs in its own isolated environment, enforcing limits on CPU, memory, and network as you specified. Skyhook uses Kubernetes security best practices out of the box.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">5</div>
                        <h3>Continuous Monitoring</h3>
                        <p>The runtime constantly collects metrics and status from your applications. Skyhook surfaces this information (like CPU usage, memory, restart counts) in the dashboard.</p>
                    </div>
                </div>
            </Section>

            <Section className="features">
                <div className="section-header">
                    <h2>Runtime Features</h2>
                </div>
                <div className="comparison-grid">
                    <Card title="Self-Healing">
                        If a container crashes or a node goes offline, the container will restart or reschedule automatically.
                    </Card>
                    <Card title="Traffic Management">
                        Built-in load balancing ensures even distribution. Compatible with Istio, Linkerd, or any service mesh.
                    </Card>
                    <Card title="Secrets & ConfigMaps">
                        Manage configuration and secrets securely. Inject sensitive values at runtime without baking them into images.
                    </Card>
                    <Card title="High Availability">
                        Deployments can be spread across multiple nodes for resilience. Apps remain available during maintenance.
                    </Card>
                    <Card title="Resource Quotas & Limits">
                        Prevent any single service from hogging resources. Set CPU and memory limits for each application.
                    </Card>
                    <Card title="Rolling Maintenance">
                        Perform cluster or application maintenance with minimal disruption using rolling updates.
                    </Card>
                </div>
            </Section>
        </div>
    );
};

export default Run;
