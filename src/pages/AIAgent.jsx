import React from 'react';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';

const AIAgent = () => {
    return (
        <div className="page ai-agent">
            <Section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">AI-Ready Platform</div>
                    <h1 className="hero-title">
                        The context you need for <span className="text-gradient">AI-readiness</span>
                    </h1>
                    <p className="hero-subtitle">
                        Skyhook’s platform is set up to provide the right context to be used by the Skyhook agent or your MCP server,
                        so you can set up AI-driven developer self-service quickly and easily.
                    </p>
                </div>
            </Section>

            <Section className="ai-capabilities" dark>
                <div className="section-header">
                    <h2>Get AI-ready with the context needed for self-service</h2>
                    <p>Skyhook’s agent knows your stack, your standards and the golden paths enabled through your platform.</p>
                </div>
                <div className="comparison-grid">
                    <Card title="Proactive Identification">
                        Identifies potential issues or optimization opportunities before they occur.
                    </Card>
                    <Card title="Instant Troubleshooting">
                        Instantly troubleshoot and resolve incidents with AI-powered recommendations.
                    </Card>
                    <Card title="Automated Tasks">
                        Automates repetitive tasks like log analysis, query execution, and deployment approvals.
                    </Card>
                </div>
            </Section>

            <Section className="ai-chat">
                <div className="split-layout">
                    <div className="split-content">
                        <h2>Chat with an agent, in context</h2>
                        <p>
                            Skyhook’s agent provides developers and DevOps with the data they need.
                            It’s an agent that already knows your entire environment.
                            You don’t need to explain the architecture, the ports, the configurations.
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
                                <div className="placeholder-ui-chat">
                                    <div className="chat-message user">Why is the payment service slow?</div>
                                    <div className="chat-message agent">
                                        I found high CPU usage on the payment-service-v2 pod.
                                        It correlates with a spike in database latency.
                                        Would you like me to scale it up?
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            <Section className="ai-actions" dark>
                <div className="split-layout reverse">
                    <div className="split-content">
                        <h2>Agents can do work, too</h2>
                        <p>
                            Within the context provided by Skyhook, your standards and guardrails, agents can also perform actions,
                            such as autoscaling, resolving incidents or optimizing resources.
                        </p>
                        <p style={{ marginTop: '1rem' }}>
                            AI agent actions go through GitHub and are managed by GitHub permissions -
                            meaning that you know that RBAC and an audit trail are dealt with.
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
                                <div className="placeholder-ui-actions">
                                    <div className="action-card">
                                        <div className="action-icon">⚡</div>
                                        <div className="action-details">
                                            <div className="action-title">Autoscale Service</div>
                                            <div className="action-status">Pending Approval</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default AIAgent;
