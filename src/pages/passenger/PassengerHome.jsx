import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { BlackStar } from '../../components/ghana/BlackStar';
import { GyeNyame } from '../../components/ghana/AdinkraSymbols';
import PassengerTrackingMap from '../../components/maps/PassengerTrackingMap';
import Button from '../../components/common/Button';
import '../../styles/passenger.css';

const PassengerHome = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    
    const [searchData, setSearchData] = useState({
        from: '',
        to: '',
        date: new Date().toISOString().split('T')[0]
    });

    const [upcomingTrips, setUpcomingTrips] = useState([
        {
            id: 'BKG001',
            route: 'Accra → Kumasi',
            date: '2024-02-15',
            time: '08:00',
            bus: 'VIP-2045',
            operator: 'VIP Jeoun',
            status: 'confirmed',
            seat: '3A',
            canTrack: true
        }
    ]);

    const [recentSearches] = useState([
        { from: 'Accra', to: 'Kumasi' },
        { from: 'Accra', to: 'Cape Coast' },
        { from: 'Accra', to: 'Tamale' }
    ]);

    const popularRoutes = [
        { from: 'Accra', to: 'Kumasi', price: 80, duration: '4h 30m' },
        { from: 'Accra', to: 'Tamale', price: 150, duration: '9h' },
        { from: 'Accra', to: 'Cape Coast', price: 50, duration: '2h 30m' },
        { from: 'Kumasi', to: 'Sunyani', price: 45, duration: '2h 15m' }
    ];

    const handleSearch = (e) => {
        e.preventDefault();
        navigate('/passenger/search', { state: searchData });
    };

    const handleQuickSearch = (from, to) => {
        setSearchData(prev => ({ ...prev, from, to }));
        navigate('/passenger/search', { state: { from, to, date: searchData.date } });
    };

    return (
        <div className="passenger-home">
            {/* Welcome Section */}
            <section className="welcome-section">
                <div className="welcome-content">
                    <div className="welcome-text">
                        <span className="greeting">
                            {getGreeting()}, {user?.firstName}! 👋
                        </span>
                        <h1>Where would you like to go?</h1>
                    </div>
                    <div className="loyalty-badge">
                        <i className="fas fa-star"></i>
                        <span>{user?.loyaltyPoints || 0} Points</span>
                    </div>
                </div>
            </section>

            {/* Search Section */}
            <section className="search-section">
                <form onSubmit={handleSearch} className="quick-search-form">
                    <div className="search-inputs">
                        <div className="input-group">
                            <i className="fas fa-map-marker-alt from-icon"></i>
                            <input
                                type="text"
                                placeholder="From"
                                value={searchData.from}
                                onChange={(e) => setSearchData({...searchData, from: e.target.value})}
                                list="cities-from"
                            />
                        </div>
                        
                        <button type="button" className="swap-btn">
                            <i className="fas fa-exchange-alt"></i>
                        </button>
                        
                        <div className="input-group">
                            <i className="fas fa-map-marker to-icon"></i>
                            <input
                                type="text"
                                placeholder="To"
                                value={searchData.to}
                                onChange={(e) => setSearchData({...searchData, to: e.target.value})}
                                list="cities-to"
                            />
                        </div>
                        
                        <div className="input-group date-input">
                            <i className="fas fa-calendar"></i>
                            <input
                                type="date"
                                value={searchData.date}
                                onChange={(e) => setSearchData({...searchData, date: e.target.value})}
                                min={new Date().toISOString().split('T')[0]}
                            />
                        </div>
                        
                        <Button type="submit" variant="primary">
                            <i className="fas fa-search"></i>
                            Search
                        </Button>
                    </div>
                </form>

                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                    <div className="recent-searches">
                        <span className="label">Recent:</span>
                        {recentSearches.map((search, index) => (
                            <button
                                key={index}
                                className="recent-search-btn"
                                onClick={() => handleQuickSearch(search.from, search.to)}
                            >
                                {search.from} → {search.to}
                            </button>
                        ))}
                    </div>
                )}

                {/* Datalist for cities */}
                <datalist id="cities-from">
                    <option value="Accra" />
                    <option value="Kumasi" />
                    <option value="Tamale" />
                    <option value="Cape Coast" />
                    <option value="Takoradi" />
                    <option value="Sunyani" />
                    <option value="Ho" />
                </datalist>
                <datalist id="cities-to">
                    <option value="Accra" />
                    <option value="Kumasi" />
                    <option value="Tamale" />
                    <option value="Cape Coast" />
                    <option value="Takoradi" />
                    <option value="Sunyani" />
                    <option value="Ho" />
                </datalist>
            </section>

            {/* Upcoming Trips */}
            {upcomingTrips.length > 0 && (
                <section className="upcoming-trips-section">
                    <div className="section-header">
                        <h2>
                            <i className="fas fa-clock"></i>
                            Upcoming Trip
                        </h2>
                        <Link to="/passenger/bookings" className="view-all">
                            View All <i className="fas fa-chevron-right"></i>
                        </Link>
                    </div>
                    
                    {upcomingTrips.map((trip) => (
                        <div key={trip.id} className="upcoming-trip-card">
                            <div className="trip-header">
                                <div className="trip-route">
                                    <span className="route-text">{trip.route}</span>
                                    <span className={`status-badge ${trip.status}`}>
                                        {trip.status}
                                    </span>
                                </div>
                                <div className="trip-date">
                                    <i className="fas fa-calendar"></i>
                                    {formatDate(trip.date)} at {trip.time}
                                </div>
                            </div>
                            
                            <div className="trip-details">
                                <div className="detail">
                                    <i className="fas fa-bus"></i>
                                    <span>{trip.operator}</span>
                                </div>
                                <div className="detail">
                                    <i className="fas fa-hashtag"></i>
                                    <span>{trip.bus}</span>
                                </div>
                                <div className="detail">
                                    <i className="fas fa-chair"></i>
                                    <span>Seat {trip.seat}</span>
                                </div>
                            </div>
                            
                            <div className="trip-actions">
                                <Link to={`/passenger/bookings/${trip.id}`} className="btn-outline">
                                    <i className="fas fa-ticket-alt"></i>
                                    View Ticket
                                </Link>
                                {trip.canTrack && (
                                    <Link to={`/passenger/track/${trip.id}`} className="btn-primary">
                                        <i className="fas fa-map-marker-alt"></i>
                                        Track Bus
                                    </Link>
                                )}
                            </div>
                        </div>
                    ))}
                </section>
            )}

            {/* Popular Routes */}
            <section className="popular-routes-section">
                <div className="section-header">
                    <h2>
                        <BlackStar size={20} color="#006B3F" />
                        Popular Routes
                    </h2>
                </div>
                
                <div className="routes-grid">
                    {popularRoutes.map((route, index) => (
                        <div
                            key={index}
                            className="route-card"
                            onClick={() => handleQuickSearch(route.from, route.to)}
                        >
                            <div className="route-info">
                                <div className="route-cities">
                                    <span className="from">{route.from}</span>
                                    <i className="fas fa-arrow-right"></i>
                                    <span className="to">{route.to}</span>
                                </div>
                                <div className="route-meta">
                                    <span className="duration">
                                        <i className="fas fa-clock"></i>
                                        {route.duration}
                                    </span>
                                </div>
                            </div>
                            <div className="route-price">
                                <span className="from-text">from</span>
                                <span className="price">GH₵{route.price}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Quick Actions */}
            <section className="quick-actions-section">
                <div className="section-header">
                    <h2>
                        <GyeNyame size={20} color="#006B3F" />
                        Quick Actions
                    </h2>
                </div>
                
                <div className="quick-actions-grid">
                    <Link to="/passenger/track" className="quick-action">
                        <div className="action-icon green">
                            <i className="fas fa-map-marked-alt"></i>
                        </div>
                        <span>Track My Bus</span>
                    </Link>
                    <Link to="/passenger/bookings" className="quick-action">
                        <div className="action-icon gold">
                            <i className="fas fa-ticket-alt"></i>
                        </div>
                        <span>My Bookings</span>
                    </Link>
                    <Link to="/passenger/rewards" className="quick-action">
                        <div className="action-icon red">
                            <i className="fas fa-gift"></i>
                        </div>
                        <span>Rewards</span>
                    </Link>
                    <Link to="/passenger/help" className="quick-action">
                        <div className="action-icon blue">
                            <i className="fas fa-headset"></i>
                        </div>
                        <span>Get Help</span>
                    </Link>
                </div>
            </section>

            {/* Offers Section */}
            <section className="offers-section">
                <div className="offer-card">
                    <div className="offer-content">
                        <span className="offer-badge">NEW USER OFFER</span>
                        <h3>Get 20% Off Your First Trip!</h3>
                        <p>Use code: <strong>WELCOME20</strong></p>
                    </div>
                    <div className="offer-action">
                        <Button variant="secondary" size="sm">
                            Book Now
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
};

// Helper functions
const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
};

const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'short'
    });
};

export default PassengerHome;