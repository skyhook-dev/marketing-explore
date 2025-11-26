import React from 'react';
import Section from './ui/Section';
import Button from './ui/Button';

const ComingSoon = ({ title, description }) => {
    return (
        <Section className="coming-soon" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
            <div>
                <h1 className="hero-title">{title}</h1>
                <p className="hero-subtitle" style={{ maxWidth: '600px', margin: '1rem auto' }}>
                    {description || "We're working hard to bring you this page. Stay tuned!"}
                </p>
                <Button variant="primary" to="/">Back to Home</Button>
            </div>
        </Section>
    );
};

export default ComingSoon;
