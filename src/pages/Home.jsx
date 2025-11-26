import React, { useEffect, useRef, useState } from 'react';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import ScrollReveal from '../components/ui/ScrollReveal';
import serviceCatalog from '../assets/images/service_catalog.svg';
import aiAgentConcept from '../assets/images/ai_agent_concept.svg';
import Playground from '../components/Playground';
import looraLogo from '../assets/images/logos/loora.png';
import ganksterLogo from '../assets/images/logos/gankster.png';
import blitzLogo from '../assets/images/logos/blitz.png';
import rioLogo from '../assets/images/logos/rio.png';
import brandbowLogo from '../assets/images/logos/brandbow.png';
import fullpathLogo from '../assets/images/logos/fullpath.svg?url';
import unixiLogo from '../assets/images/logos/unixi.svg?url';
import novia101Logo from '../assets/images/logos/novia101.svg?url';
import qualifireLogo from '../assets/images/logos/qualifire.svg?url';
import webrixLogo from '../assets/images/logos/webrix.svg?url';
import quackLogo from '../assets/images/logos/quack.svg?url';

const Home = () => {
    const [assembled, setAssembled] = useState(false);
    const stepsRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setAssembled(true);
                }
            },
            { threshold: 0.3 }
        );

        const currentStepsRef = stepsRef.current;
        if (currentStepsRef) {
            observer.observe(currentStepsRef);
        }

        return () => {
            if (currentStepsRef) {
                observer.unobserve(currentStepsRef);
            }
        };
    }, []);

    return (
        <div className="page home">
            {/* Hero Section */}
            <Section className="hero">
                <div className="hero-blob hero-blob-1"></div>
                <div className="hero-blob hero-blob-2"></div>
                <div className="hero-content">
                    <div className="hero-badge animate-fade-in">One-click Kubernetes Platform</div>
                    <h1 className="hero-title animate-fade-in" style={{ animationDelay: '0.1s' }}>
                        Developer platform <br />
                        <span className="text-gradient">without the hassle</span>
                    </h1>
                    <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        Build, run and release applications on a best-in-class platform.
                        Skyhook automatically orchestrates, customizes and configures all the leading tools,
                        and is as simple as checking a box.
                    </p>
                    <div className="hero-actions animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        <div className="animate-pulse-glow" style={{ borderRadius: 'var(--radius-md)' }}>
                            <Button variant="primary" to="/signup">Get Started</Button>
                        </div>
                        <Button variant="secondary" to="/demo">Request Demo</Button>
                    </div>
                </div>
            </Section>

            <Section className="social-proof" dark>
                <div className="container">
                    <ScrollReveal>
                        <div className="social-proof-text">
                            <p className="quote">"It's like Vercel for Kubernetes"</p>
                            <p className="used-by">Used daily by:</p>
                        </div>
                    </ScrollReveal>
                    <div className="logos-scroll-container">
                        <div className="logos-scroll">
                            {/* Duplicate the logos array twice for seamless infinite scroll */}
                            {[...Array(2)].map((_, setIndex) => (
                                <div key={setIndex} className="logos-set">
                                    {[
                                        { name: 'Loora', logo: looraLogo },
                                        { name: 'Gankster', logo: ganksterLogo },
                                        { name: 'Rio Digital Assets', logo: rioLogo },
                                        { name: 'Blitz', logo: blitzLogo },
                                        { name: 'Brandbow', logo: brandbowLogo },
                                        { name: 'Novia101', logo: novia101Logo },
                                        { name: 'Qualifire', logo: qualifireLogo },
                                        { name: 'UNIXi', logo: unixiLogo },
                                        { name: 'Quack', logo: quackLogo },
                                        { name: 'Fullpath', logo: fullpathLogo },
                                        { name: 'Webrix', logo: webrixLogo }
                                    ].map((company, index) => (
                                        <div key={`${setIndex}-${company.name}`} className="logo-placeholder has-logo">
                                            <img src={company.logo} alt={company.name} className="company-logo" />
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Section>

            {/* Demo Video Placeholder */}
            <Section className="demo-video-section">
                <ScrollReveal>
                    <div className="video-wrapper">
                        <video
                            src="https://storage.googleapis.com/koala-site-video/koala-website-demo-v2-7.mp4"
                            controls
                            playsInline
                            className="main-video"
                        >
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </ScrollReveal>
            </Section>

            {/* Value Prop 1 */}
            <Section className="value-prop">
                <ScrollReveal>
                    <div className="section-header">
                        <h2>Instant developer platform with <span className="text-gradient">no lock-in</span> or PaaS tradeoff</h2>
                        <p>
                            You’re one click away from the automation, infrastructure, rollout and dev tools you need.
                            Deliver reusable, standardized actions and views, instantly and without the lock-in of Platform-as-a-Service.
                        </p>
                    </div>
                </ScrollReveal>
                <div className="features-grid">
                    <ScrollReveal delay={0.1}>
                        <Card title="You own the stack">
                            The Skyhook approach: You own the platform stack. We build, orchestrate and manage it for you.
                        </Card>
                    </ScrollReveal>
                    <ScrollReveal delay={0.2}>
                        <Card title="Total Flexibility">
                            You retain the flexibility to change/extend any of the tools that make up the platform.
                        </Card>
                    </ScrollReveal>
                    <ScrollReveal delay={0.3}>
                        <Card title="Mix & Match">
                            Mix and match the tools you love. Works on AWS, Azure or GCP, or your own cloud.
                        </Card>
                    </ScrollReveal>
                </div>
            </Section>

            {/* For Developers */}
            <Section className="for-developers">
                <div className="split-layout">
                    <div className="split-content">
                        <ScrollReveal>
                            <div className="section-label">FOR DEVELOPERS</div>
                            <h2>A self-service interface for developers</h2>
                            <p className="subtitle">Like an internal developer portal without the K8s platform setup</p>
                            <ul className="feature-list">
                                <li>A simple interface that meets developers where they are - CLI, API or UI.</li>
                                <li>Leverage the K8s ecosystem, from preview environments to canary deployments.</li>
                                <li>Set easy to follow golden paths, for best practices and standards alignment.</li>
                            </ul>
                        </ScrollReveal>
                    </div>
                    <div className="split-media">
                        <ScrollReveal delay={0.2} className="h-full">
                            <div className="mockup-window animate-float">
                                <div className="mockup-header">
                                    <span className="dot red"></span>
                                    <span className="dot yellow"></span>
                                    <span className="dot green"></span>
                                </div>
                                <div className="mockup-body mockup-content">
                                    <div className="code-block terminal-text">
                                        <div className="terminal-line">
                                            <span className="terminal-prompt-success">➜</span> <span className="terminal-prompt-info">~</span> skyhook init
                                        </div>
                                        <div className="terminal-line terminal-output">
                                            Initializing Skyhook project...
                                        </div>
                                        <div className="terminal-line terminal-output">
                                            ✓ Detected Kubernetes cluster
                                        </div>
                                        <div className="terminal-line terminal-output">
                                            ✓ Configured CI/CD pipelines
                                        </div>
                                        <div className="terminal-line">
                                            <span className="terminal-prompt-success">➜</span> <span className="terminal-prompt-info">~</span> skyhook deploy <span className="cursor-blink">|</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </Section>

            {/* For DevOps */}
            <Section className="for-devops" dark>
                <div className="split-layout reverse">
                    <div className="split-content">
                        <ScrollReveal>
                            <div className="section-label">FOR DEVOPS</div>
                            <h2>Your DevOps dreams come true</h2>
                            <p className="subtitle">The platform and tools you never had the time to set up. With all the control you need.</p>
                            <div className="grid-2-col">
                                <ul className="feature-list">
                                    <li>Great DevOps, ready to roll</li>
                                    <li>Integrates with the best tools you know and love</li>
                                    <li>Supports any language or framework</li>
                                    <li>An end to TicketOps</li>
                                    <li>Under the hood K8s for easy extensibility</li>
                                </ul>
                                <ul className="feature-list">
                                    <li>No vendor lock-in - your cloud, your code</li>
                                    <li>Reusable self-service actions and visibility</li>
                                    <li>Stay in control with Kyverno or OPA</li>
                                    <li>Security code scanning</li>
                                    <li>Monitor, analyze and reduce cloud costs</li>
                                </ul>
                            </div>
                        </ScrollReveal>
                    </div>
                    <div className="split-media">
                        <ScrollReveal delay={0.2}>
                            <div className="mockup-window animate-float" style={{ animationDelay: '-2s' }}>
                                <div className="mockup-header">
                                    <span className="dot red"></span>
                                    <span className="dot yellow"></span>
                                    <span className="dot green"></span>
                                </div>
                                <div className="mockup-body">
                                    <img src={serviceCatalog} alt="Service Catalog Interface" className="feature-image" />
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </Section>

            {/* Why Choose Skyhook */}
            <Section className="why-choose">
                <ScrollReveal>
                    <div className="section-header">
                        <h2>Why Choose Skyhook?</h2>
                        <p>It’s easy to try, easy to get running and comes without the lock-in risk that’s inherent to PaaS or non-Kubernetes platforms.</p>
                    </div>
                </ScrollReveal>
                <div className="comparison-grid">
                    <ScrollReveal delay={0.1}>
                        <Card title="Best Practices Out-of-the-Box">
                            <p>Start strong with monitoring, rollout strategies, ephemeral environments and secret management.</p>
                            <div className="card-highlight">Kubernetes-based</div>
                            <p className="small">Simplify Kubernetes for developers and make management easy for DevOps.</p>
                        </Card>
                    </ScrollReveal>
                    <ScrollReveal delay={0.2}>
                        <Card title="No Lock-in">
                            <p>Stay in control without being dependent on specific cloud providers or third-party tools. Unlike PaaS, you can easily migrate away.</p>
                            <div className="card-highlight">The Best Tools</div>
                            <p className="small">Skyhook has built-in support for the top tools in the Kubernetes ecosystem.</p>
                        </Card>
                    </ScrollReveal>
                    <ScrollReveal delay={0.3}>
                        <Card title="Start and Scale Quickly">
                            <p>Get started in minutes, not days, with our fully configured environment. Grows with your needs, regardless of engineering group size.</p>
                            <div className="card-highlight">Flexible</div>
                            <p className="small">With Kubernetes under the hood, all the ecosystem and advanced functionality is readily available when you need it.</p>
                        </Card>
                    </ScrollReveal>
                </div>
            </Section>

            {/* AI Ready */}
            <Section className="ai-ready" dark>
                <div className="ai-content">
                    <div className="ai-text">
                        <ScrollReveal>
                            <h2>Get AI-ready with the context needed for self-service</h2>
                            <p>Skyhook’s platform is set up to provide the right context, so you can set up AI-driven developer self-service quickly and easily.</p>
                        </ScrollReveal>
                    </div>
                    <div className="ai-visual">
                        <ScrollReveal delay={0.2}>
                            <img src={aiAgentConcept} alt="AI Agent Context" className="ai-image animate-float" style={{ animationDelay: '-4s' }} />
                        </ScrollReveal>
                    </div>
                </div>
            </Section>

            {/* SDLC */}
            <Section className="sdlc">
                <ScrollReveal>
                    <div className="section-header">
                        <h2>Powering the software development lifecycle, together</h2>
                        <p>Scale your applications with zero infrastructure friction and full observability</p>
                    </div>
                </ScrollReveal>
                <div className="sdlc-grid">
                    {['Build', 'Deploy', 'Run', 'Grow', 'Observe'].map((step, index) => (
                        <ScrollReveal key={step} delay={index * 0.1}>
                            <div className="sdlc-item">
                                <h3>{step}</h3>
                                <p>
                                    {step === 'Build' && 'Spin up services, environments, and infrastructure in seconds. Skyhook wires in your preferred dev tools.'}
                                    {step === 'Deploy' && 'Ship code with confidence using built-in CI/CD flows, preview environments, and automated rollouts.'}
                                    {step === 'Run' && 'Skyhook handles the underlying platform operations so your apps stay healthy and performant.'}
                                    {step === 'Grow' && "Whether you're launching a side project or managing enterprise workloads, Skyhook grows with you."}
                                    {step === 'Observe' && 'Get instant access to logs, metrics, traces, and more. Skyhook connects observability tools out of the box.'}
                                </p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </Section>

            {/* Abstracted Kubernetes */}
            <Section className="abstracted-k8s" dark>
                <ScrollReveal>
                    <div className="section-header">
                        <h2>Kubernetes inside, abstracted</h2>
                        <p>Skyhook has the right balance between simplicity and flexibility.</p>
                    </div>
                </ScrollReveal>
                <div className={`steps-grid ${assembled ? 'assembled' : ''}`} ref={stepsRef}>
                    <div className="step-connector"></div>
                    <div className="step-card">
                        <div className="step-number">1</div>
                        <h3>Connect to your cloud</h3>
                        <p>Connect your existing clusters, or use skyhook to spin up production-grade clusters for you.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">2</div>
                        <h3>Automate deployments</h3>
                        <p>Deploy quickly and with confidence. Modern CI/CD best practices, with GitOps support.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">3</div>
                        <h3>Scale and Optimize</h3>
                        <p>Effortlessly scale and optimize cost, incorporating advanced monitoring.</p>
                    </div>
                </div>
            </Section>

            {/* Interactive Playground */}
            <Section className="playground-section">
                <div className="section-header">
                    <h2>Build Your Ideal Platform</h2>
                    <p>See how Skyhook orchestrates your entire stack with a single click.</p>
                </div>
                <Playground />
            </Section>

            {/* CTA */}
            <Section className="cta-section">
                <ScrollReveal>
                    <div className="cta-content">
                        <h2>Ready to roll?</h2>
                        <p>It’s quick and easy to get started</p>
                        <div className="cta-actions">
                            <div className="animate-pulse-glow" style={{ borderRadius: 'var(--radius-md)' }}>
                                <Button variant="primary" to="/signup">Get Started</Button>
                            </div>
                            <Button variant="secondary" to="/demo">Request Demo</Button>
                        </div>
                    </div>
                </ScrollReveal>
            </Section>
        </div>
    );
};

export default Home;
