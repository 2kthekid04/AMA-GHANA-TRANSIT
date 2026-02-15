import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PassengerTrackingMap from '../../components/maps/PassengerTrackingMap';
import { GyeNyame } from '../../components/ghana/AdinkraSymbols';
import Button from '../../components/common/Button';
import '../../styles/passenger.css';

const TrackMyBus = () => {
    const { bookingId } = useParams();
    
    const [activeBookings, setActiveBookings] = useState([
        {
            id: 'BKG001',
            route: 'Accra → Kumasi',
            from: { city: 'Accra', terminal: 'Circle Station', lat: 5.5560, lng: -0.2057 },
            to: { city: 'Kumasi', terminal: 'Kejetia Station', lat: 6.6884, lng: -1.6244 },
            bus: {
                id: 'VIP-2045',
                operator: 'VIP Jeoun',
                currentLocation: { lat: 6.2123, lng: -1.1456 },
                speed: 72,
                heading: 45
            },
            driver: {
                name: 'Kwame Asante',
                phone: '+233 24 123 4567',
                rating: 4.8
            },
            departure: '08:00',
            eta: '12:30',
            status: 'in-transit',
            seat: '3A',
            progress: 65,
            nextStop: 'Nkawkaw',
            distanceRemaining: '120 km',
            timeRemaining: '1h 45m'
        }
    ]);

    const [selectedBooking, setSelectedBooking] = useState(null);
    const [showDriverInfo, setShowDriverInfo] = useState(false);

    useEffect(() => {
        if (bookingId) {
            const booking = activeBookings.find(b => b.id === bookingId);
            setSelectedBooking(booking);
        } else if (activeBookings.length > 0) {
            setSelectedBooking(activeBookings[0]);
        }
    }, [bookingId, activeBookings]);

    // Simulate real-time updates
    useEffect(() => {
        if (!selectedBooking) return;

        const interval = setInterval(() => {
            setActiveBookings(prev => prev.map(booking => ({
                ...booking,
                bus: {
                    ...booking.bus,
                    currentLocation: {
                        lat: booking.bus.currentLocation.lat + (Math.random() - 0.3) * 0.01,
                        lng: booking.bus.currentLocation.lng + (Math.random() - 0.3) * 0.01
                    },
                    speed: Math.max(0, booking.bus.speed + (Math.random() * 10 - 5))
                },
                progress: Math.min(100, booking.progress + Math.random() * 0.5)
            })));
        }, 5000);

        return () => clearInterval(interval);
    }, [selectedBooking]);

    const handleCallDriver = () => {
        if (selectedBooking?.driver?.phone) {
            window.location.href = `tel:${selectedBooking.driver.phone}`;
        }
    };

    const handleShareLocation = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'My Bus Location',
                    text: `Track my bus: ${selectedBooking?.bus?.id} on route ${selectedBooking?.route}`,
                    url: window.location.href
                });
            } catch (err) {
                console.log('Share cancelled');
            }
        }
    };

    if (!selectedBooking) {
        return (
            <div className="track-my-bus no-trips">
                <div className="empty-state">
                    <i className="fas fa-bus"></i>
                    <h2>No Active Trips</h2>
                    <p>You don't have any trips to track right now.</p>
                    <Link to="/passenger/search">
                        <Button variant="primary">
                            <i className="fas fa-search"></i>
                            Book a Trip
                        </Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="track-my-bus">
            {/* Map Section */}
            <div className="tracking-map-container">
                <PassengerTrackingMap
                    booking={selectedBooking}
                    height="100%"
                />
                
                {/* Map Overlay Controls */}
                <div className="map-overlay-controls">
                    <button className="map-control-btn" onClick={handleShareLocation}>
                        <i className="fas fa-share-alt"></i>
                    </button>
                    <button className="map-control-btn">
                        <i className="fas fa-expand"></i>
                    </button>
                </div>
            </div>

            {/* Tracking Info Panel */}
            <div className="tracking-info-panel">
                {/* Trip Header */}
                <div className="trip-header">
                    <div className="route-info">
                        <h2>{selectedBooking.route}</h2>
                        <span className={`status-badge ${selectedBooking.status}`}>
                            <i className="fas fa-circle"></i>
                            {selectedBooking.status === 'in-transit' ? 'On the way' : selectedBooking.status}
                        </span>
                    </div>
                    <div className="bus-info">
                        <span className="bus-id">{selectedBooking.bus.id}</span>
                        <span className="operator">{selectedBooking.bus.operator}</span>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="trip-progress">
                    <div className="progress-bar">
                        <div 
                            className="progress-fill"
                            style={{ width: `${selectedBooking.progress}%` }}
                        >
                            <div className="bus-indicator">
                                <i className="fas fa-bus"></i>
                            </div>
                        </div>
                    </div>
                    <div className="progress-labels">
                        <span>{selectedBooking.from.city}</span>
                        <span>{selectedBooking.to.city}</span>
                    </div>
                </div>

                {/* Live Stats */}
                <div className="live-stats">
                    <div className="stat-card">
                        <i className="fas fa-clock"></i>
                        <div className="stat-content">
                            <span className="value">{selectedBooking.timeRemaining}</span>
                            <span className="label">Time Remaining</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <i className="fas fa-road"></i>
                        <div className="stat-content">
                            <span className="value">{selectedBooking.distanceRemaining}</span>
                            <span className="label">Distance Left</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <i className="fas fa-tachometer-alt"></i>
                        <div className="stat-content">
                            <span className="value">{selectedBooking.bus.speed.toFixed(0)} km/h</span>
                            <span className="label">Current Speed</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <i className="fas fa-map-pin"></i>
                        <div className="stat-content">
                            <span className="value">{selectedBooking.nextStop}</span>
                            <span className="label">Next Stop</span>
                        </div>
                    </div>
                </div>

                {/* ETA Card */}
                <div className="eta-card">
                    <div className="eta-content">
                        <GyeNyame size={30} color="#006B3F" />
                        <div className="eta-info">
                            <span className="eta-label">Estimated Arrival</span>
                            <span className="eta-time">{selectedBooking.eta}</span>
                        </div>
                    </div>
                    <div className="eta-destination">
                        <i className="fas fa-map-marker-alt"></i>
                        <span>{selectedBooking.to.terminal}</span>
                    </div>
                </div>

                {/* Driver Card */}
                <div className="driver-card">
                    <div className="driver-header" onClick={() => setShowDriverInfo(!showDriverInfo)}>
                        <div className="driver-avatar">
                            {selectedBooking.driver.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="driver-info">
                            <span className="driver-name">{selectedBooking.driver.name}</span>
                            <div className="driver-rating">
                                <i className="fas fa-star"></i>
                                <span>{selectedBooking.driver.rating}</span>
                            </div>
                        </div>
                        <i className={`fas fa-chevron-${showDriverInfo ? 'up' : 'down'}`}></i>
                    </div>
                    
                    {showDriverInfo && (
                        <div className="driver-actions">
                            <button className="driver-action-btn" onClick={handleCallDriver}>
                                <i className="fas fa-phone"></i>
                                Call Driver
                            </button>
                            <button className="driver-action-btn">
                                <i className="fas fa-comment"></i>
                                Send Message
                            </button>
                        </div>
                    )}
                </div>

                {/* Trip Details */}
                <div className="trip-details-card">
                    <h3>Trip Details</h3>
                    <div className="details-grid">
                        <div className="detail-item">
                            <span className="label">Booking ID</span>
                            <span className="value">{selectedBooking.id}</span>
                        </div>
                        <div className="detail-item">
                            <span className="label">Seat Number</span>
                            <span className="value">{selectedBooking.seat}</span>
                        </div>
                        <div className="detail-item">
                            <span className="label">Departure</span>
                            <span className="value">{selectedBooking.departure}</span>
                        </div>
                        <div className="detail-item">
                            <span className="label">From</span>
                            <span className="value">{selectedBooking.from.terminal}</span>
                        </div>
                    </div>
                </div>

                {/* Emergency Actions */}
                <div className="emergency-actions">
                    <button className="emergency-btn">
                        <i className="fas fa-exclamation-triangle"></i>
                        Report Issue
                    </button>
                    <button className="emergency-btn danger">
                        <i className="fas fa-phone-alt"></i>
                        Emergency
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TrackMyBus;