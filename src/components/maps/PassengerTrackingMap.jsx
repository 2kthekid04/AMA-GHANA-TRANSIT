
import React from 'react';

const PassengerTrackingMap = ({ bookingId, ...props }) => {
    return (
        <div className="tracking-map" style={{ width: '100%', height: '400px', background: '#e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
            <div style={{ textAlign: 'center' }}>
                <h3>Bus Tracking Map</h3>
                <p>Booking ID: {bookingId || 'N/A'}</p>
                <p>Map integration coming soon...</p>
            </div>
        </div>
    );
};

export default PassengerTrackingMap;
