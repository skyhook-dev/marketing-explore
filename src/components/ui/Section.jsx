import React from 'react';

const Section = ({
    children,
    className = '',
    id = '',
    dark = false,
    ...props
}) => {
    return (
        <section
            id={id}
            className={`section ${dark ? 'section-dark' : ''} ${className}`}
            {...props}
        >
            <div className="container">
                {children}
            </div>
        </section>
    );
};

export default Section;
