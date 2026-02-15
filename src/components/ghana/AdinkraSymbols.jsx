
import React from 'react';

export const GyeNyame = ({ size = 24, ...props }) => (
    <div style={{ width: size, height: size, background: 'gold', borderRadius: '5px' }} {...props} />
);

export const AdinkraDivider = () => (
    <hr style={{ borderTop: '2px solid gold', margin: '20px 0' }} />
);

export const Sankofa = ({ size = 24, ...props }) => (
    <div style={{ width: size, height: size, background: '#FEC107', borderRadius: '50%' }} {...props} />
);

export const Adinkrahene = ({ size = 24, ...props }) => (
    <div style={{ width: size, height: size, background: '#FF9800', borderRadius: '5px' }} {...props} />
);

export const Funtunfunefu = ({ size = 24, ...props }) => (
    <div style={{ width: size, height: size, background: '#FF5722', borderRadius: '50%' }} {...props} />
);

export const Nkyinkyim = ({ size = 24, ...props }) => (
    <div style={{ width: size, height: size, background: '#9C27B0', borderRadius: '5px' }} {...props} />
);
