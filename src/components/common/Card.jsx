
import React from 'react';

const Card = ({ children, className = '', ...props }) => (
    <div className={`card ${className}`} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', background: '#fff' }} {...props}>
        {children}
    </div>
);

export default Card;
