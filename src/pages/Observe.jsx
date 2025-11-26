import React from 'react';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';

const Observe = () => {
    return (
        <div className="page observe">
            <Section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">Monitoring & Insights</div>
                    <h1 className="hero-title">
                        Observe with <span className="text-gradient">Skyhook</span>
                    </h1>
                    <p className="hero-subtitle">
                        Skyhook has built-in observability from day one, so you can monitor, trace, and troubleshoot your applications with ease.
                        Through a single pane of glass, you get live logs, metrics, and health checks.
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
                        <h3>Centralized Logging</h3>
                        <p>Skyhook aggregates logs from all your application pods. View real-time streaming logs in the web console or CLI, filtered by service or severity.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">2</div>
                        <h3>Metrics & Dashboards</h3>
                        <p>The platform collects key metrics from Kubernetes and your containers (CPU, memory, requests, etc.). It presents these on intuitive dashboards.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">3</div>
                        <h3>Alerts & Notifications</h3>
                        <p>Define thresholds for critical metrics or error rates. Skyhook can integrate with alerting systems to notify your team when something’s amiss.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">4</div>
                        <h3>Audit and History</h3>
                        <p>Every deployment, configuration change, and alert is recorded. Get an audit trail, so you can review who changed what and when.</p>
                    </div>
                </div>
            </Section>

            <Section className="features">
                <div className="section-header">
                    <h2>Observability Features</h2>
                </div>
                <div className="comparison-grid">
                    <Card title="Live Log Stream">
                        Access stdout/stderr logs from all pods in real time. Search and filter logs by keywords or service name.
                    </Card>
                    <Card title="Custom Metrics Support">
                        Expose custom business or application metrics via endpoints. Skyhook will scrape and display these metrics.
                    </Card>
                    <Card title="Third-Party Integration">
                        Pipe data to external systems. Send logs to an ELK stack, or feed metrics into Datadog.
                    </Card>
                    <Card title="Built-in Monitoring Stack">
                        Skyhook comes pre-integrated with Prometheus and Grafana, so you have instant observability out-of-the-box.
                    </Card>
                    <Card title="Alert Rules Engine">
                        Use a flexible rules engine to define alert conditions and route them to the right team.
                    </Card>
                    <Card title="Secure and Compliant">
                        All telemetry data is transmitted securely. Role-based access ensures sensitive logs are protected.
                    </Card>
                </div>
            </Section>
        </div>
    );
};

export default Observe;
