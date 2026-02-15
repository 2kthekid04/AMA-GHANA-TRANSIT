
import React from 'react';

export const AmaGhanaIcon = ({ size = 24, ...props }) => (
    <div style={{ width: size, height: size, background: 'green', borderRadius: '50%' }} {...props} />
);

export const AmaGhanaLogoFull = ({ width = 200, ...props }) => (
    <div style={{ width, height: width / 3, background: 'linear-gradient(90deg, #006B3F 0%, #FEC107 50%, #CE1126 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold' }} {...props}>
        AMA GHANA TRANSIT
    </div>
);
