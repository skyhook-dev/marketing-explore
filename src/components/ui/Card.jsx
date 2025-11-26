import React from 'react';

const Card = ({ title, children, className = '', ...props }) => {
    const handleMouseMove = (e) => {
        const { currentTarget: target } = e;
        const rect = target.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        target.style.setProperty("--mouse-x", `${x}px`);
        target.style.setProperty("--mouse-y", `${y}px`);
    };

    return (
        <div
            className={`card spotlight-card ${className}`}
            onMouseMove={handleMouseMove}
            {...props}
        >
            <div className="spotlight-overlay"></div>
            {title && <h3 className="card-title">{title}</h3>}
            <div className="card-content">
                {children}
            </div>
        </div>
    );
};

export default Card;
