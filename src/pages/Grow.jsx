import React from 'react';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';

const Grow = () => {
    return (
        <div className="page grow">
            <Section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">Scale & Extend</div>
                    <h1 className="hero-title">
                        Grow with <span className="text-gradient">Skyhook</span>
                    </h1>
                    <p className="hero-subtitle">
                        Skyhook seamlessly scales your infrastructure and processes.
                        Because Skyhook builds on Kubernetes, you can scale out across clusters or clouds confidently.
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
                        <h3>Horizontal Scaling</h3>
                        <p>Increase the replica count of your services with a simple configuration change or let the system handle it automatically. When load drops, Skyhook can scale back down.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">2</div>
                        <h3>Vertical Scaling</h3>
                        <p>Adjust resources allotted to each application. Through Skyhook, you can bump up CPU or memory limits if a service needs more horsepower.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">3</div>
                        <h3>Cluster Scaling & Multi-Cluster</h3>
                        <p>If one cluster runs out of capacity, Skyhook adds more nodes (in cloud environments) or easily connecting additional clusters.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">4</div>
                        <h3>Service Discovery & Organization</h3>
                        <p>As you add more microservices or modules, Skyhook helps organize them. Built-in service discovery means new services can find each other without custom wiring.</p>
                    </div>
                </div>
            </Section>

            <Section className="features">
                <div className="section-header">
                    <h2>Scaling Features</h2>
                </div>
                <div className="comparison-grid">
                    <Card title="Automatic Pod Autoscaling">
                        Leverage Kubernetes autoscaling to handle varying workloads. Skyhook automatically adjusts pods to maintain performance.
                    </Card>
                    <Card title="Multi-Region Deployments">
                        Run your application closer to your users by deploying in multiple geographic regions.
                    </Card>
                    <Card title="Usage Analytics">
                        Track growth with built-in metrics on resource usage. Identify which services are nearing capacity.
                    </Card>
                    <Card title="Easy Cluster Expansion">
                        Deploy to multiple clusters from one control plane, allowing for hybrid or multi-cloud growth.
                    </Card>
                    <Card title="Extensible Architecture">
                        Plug in custom operators, service meshes, or other CNCF ecosystem tools as you grow.
                    </Card>
                    <Card title="Governance at Scale">
                        Manage growing complexity with policy enforcement and auditing. Ensure compliance across all environments.
                    </Card>
                </div>
            </Section>
        </div>
    );
};

export default Grow;
