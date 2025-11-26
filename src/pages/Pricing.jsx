import React, { useState } from 'react';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const CheckIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="check-icon">
        <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const Pricing = () => {
    const [billingCycle, setBillingCycle] = useState('monthly');
    const [openFaqIndex, setOpenFaqIndex] = useState(null);
    const isYearly = billingCycle === 'yearly';

    const toggleBilling = () => setBillingCycle(isYearly ? 'monthly' : 'yearly');

    return (
        <div className="page pricing">
            {/* Hero Section */}
            <Section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">Transparent Pricing</div>
                    <h1 className="hero-title">
                        Pricing plans that <span className="text-gradient">grow with you</span>
                    </h1>
                    <p className="hero-subtitle">
                        Fully transparent and scalable pricing plans that adapt to your business needs. Start free, then grow with us.
                    </p>
                    <div className="pricing-toggle-container">
                        <span className={`toggle-label ${!isYearly ? 'active' : ''}`}>Monthly</span>
                        <button
                            className={`pricing-toggle ${isYearly ? 'yearly' : ''}`}
                            onClick={toggleBilling}
                            aria-label="Toggle billing cycle"
                        >
                            <div className="toggle-handle" />
                        </button>
                        <span className={`toggle-label ${isYearly ? 'active' : ''}`}>
                            Yearly <span className="discount-badge">-20%</span>
                        </span>
                    </div>
                </div>
            </Section>

            {/* Pricing Cards */}
            <Section className="pricing-tiers">
                <div className="pricing-grid">
                    {/* Free Plan */}
                    <Card className="pricing-card">
                        <div className="plan-header">
                            <h3>Free</h3>
                            <div className="price">$0</div>
                            <p className="period">No payment method required</p>
                        </div>
                        <ul className="features-list">
                            <li><CheckIcon /> Deploy on Your Own Cloud</li>
                            <li><CheckIcon /> Up to 3 Git-Connected Users</li>
                            <li><CheckIcon /> Up to 3 Services</li>
                            <li><CheckIcon /> 1 Cluster</li>
                            <li><CheckIcon /> Self-onboarding</li>
                        </ul>
                        <div className="plan-action">
                            <Button variant="secondary" to="/signup">Get Started</Button>
                        </div>
                    </Card>

                    {/* Premium Plan */}
                    <Card className="pricing-card popular">
                        <div className="popular-badge">Perfect for Startups</div>
                        <div className="plan-header">
                            <h3>Premium</h3>
                            <div className="price">{isYearly ? '$800' : '$1k'}<span className="price-period">/mo</span></div>
                            <p className="period">{isYearly ? 'Billed $9,600 yearly' : 'Billed monthly'}</p>
                        </div>
                        <ul className="features-list">
                            <li><CheckIcon /> Up to 10 Git-Connected Users</li>
                            <li><CheckIcon /> Up to 15 Services</li>
                            <li><CheckIcon /> Up to 5 Clusters</li>
                            <li><CheckIcon /> Professional Onboarding</li>
                            <li><CheckIcon /> 24/5 Support (Email &amp; Chat)</li>
                        </ul>
                        <div className="plan-action">
                            <Button variant="primary" to="/demo">Schedule a Demo</Button>
                        </div>
                    </Card>

                    {/* Enterprise Plan */}
                    <Card className="pricing-card">
                        <div className="plan-header">
                            <h3>Enterprise</h3>
                            <div className="price">Custom</div>
                            <p className="period">Tailored to your needs!</p>
                        </div>
                        <ul className="features-list">
                            <li><CheckIcon /> Unlimited Users</li>
                            <li><CheckIcon /> Unlimited Services &amp; Clusters</li>
                            <li><CheckIcon /> On-Premise Architecture Support</li>
                            <li><CheckIcon /> Role-Based Access Control (RBAC)</li>
                            <li><CheckIcon /> SSO</li>
                            <li><CheckIcon /> 24/7 Support</li>
                        </ul>
                        <div className="plan-action">
                            <Button variant="secondary" to="/demo">Schedule a Demo</Button>
                        </div>
                    </Card>
                </div>
            </Section>

            {/* Included Features */}
            <Section className="included-features">
                <div className="section-header">
                    <h2>Included with every plan</h2>
                </div>
                <div className="grid-3-col">
                    <Card title="Fully customizable environments">
                        We believe that you should have full control of your environment. You're always able to customize every part of your environment and easily add and switch between cloud providers.
                    </Card>
                    <Card title="Professional Support">
                        We're here for you every step of the way to make sure that you're able to fully utilize the most out of Skyhook.
                    </Card>
                    <Card title="Use your own cloud">
                        We support AWS, GCP and Azure in all available regions. Use Skyhook to quickly setup your Kubernetes deployment on your own cloud environment.
                    </Card>
                </div>
            </Section>

            {/* FAQ Accordion */}
            <Section className="faq">
                <div className="section-header">
                    <h2>Frequently Asked Questions</h2>
                </div>
                <div className="faq-grid">
                    {[{
                        question: "Is Skyhook Scalable?",
                        answer: "Yes, Skyhook is designed to scale with your needs, from small startups to large enterprises, supporting unlimited services and clusters on the Enterprise plan."
                    }, {
                        question: "Will I be locked-in with Skyhook?",
                        answer: "No. We believe in zero lock-in. You retain full control of your cloud environment and can migrate away at any time."
                    }, {
                        question: "Are my cloud service charges included in the pricing?",
                        answer: "No, Skyhook runs on your own cloud account (AWS, GCP, Azure), so you pay your cloud provider directly for the infrastructure usage."
                    }, {
                        question: "Can I use my AWS, GCP, or Azure Credits?",
                        answer: "Yes! Since Skyhook deploys into your own cloud account, you can fully utilize any credits you have with your cloud provider."
                    }, {
                        question: "Do OSS teams and startups in their initial stages receive a discount?",
                        answer: "We love supporting the community. Please get in touch with us to discuss special pricing for OSS projects and early-stage startups."
                    }].map((faq, index) => (
                        <div
                            key={index}
                            className={`faq-item ${openFaqIndex === index ? 'open' : ''}`}
                            onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                        >
                            <div className="faq-question">
                                <h3>{faq.question}</h3>
                                <span className="faq-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                            </div>
                            <div className="faq-answer">
                                <div className="faq-answer-content">
                                    <p>{faq.answer}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="faq-cta">
                    <p>Still have unanswered questions?</p>
                    <Button variant="ghost" to="mailto:contact@skyhook.io">Get in touch</Button>
                </div>
            </Section>
        </div>
    );
};

export default Pricing;
