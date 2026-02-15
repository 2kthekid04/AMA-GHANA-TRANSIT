import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { AmaGhanaIcon } from '../../components/logo';
import '../../styles/passenger.css';

const PassengerDashboard = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    const navItems = [
        { path: '/passenger', icon: 'fa-home', label: 'Home', exact: true },
        { path: '/passenger/search', icon: 'fa-search', label: 'Search' },
        { path: '/passenger/bookings', icon: 'fa-ticket-alt', label: 'Bookings' },
        { path: '/passenger/track', icon: 'fa-map-marker-alt', label: 'Track' },
        { path: '/passenger/profile', icon: 'fa-user', label: 'Profile' }
    ];

    const isActive = (path, exact = false) => {
        if (exact) return location.pathname === path;
        return location.pathname.startsWith(path) && path !== '/passenger';
    };

    const handleLogout = () => {
        logout();
        navigate('/auth');
    };

    return (
        <div className="passenger-dashboard">
            {/* Header */}
            <header className="passenger-header">
                <div className="header-left">
                    <Link to="/passenger" className="header-logo">
                        <AmaGhanaIcon size={35} />
                        <span>AMA Transit</span>
                    </Link>
                </div>
                
                <div className="header-right">
                    <button className="header-btn notification-btn">
                        <i className="fas fa-bell"></i>
                        <span className="badge">3</span>
                    </button>
                    
                    <div className="profile-dropdown">
                        <button 
                            className="profile-trigger"
                            onClick={() => setShowProfileMenu(!showProfileMenu)}
                        >
                            <div className="user-avatar">
                                {user?.firstName?.[0]}{user?.lastName?.[0]}
                            </div>
                            <span className="user-name">{user?.firstName}</span>
                            <i className={`fas fa-chevron-${showProfileMenu ? 'up' : 'down'}`}></i>
                        </button>
                        
                        {showProfileMenu && (
                            <div className="dropdown-menu">
                                <div className="dropdown-header">
                                    <div className="user-avatar lg">
                                        {user?.firstName?.[0]}{user?.lastName?.[0]}
                                    </div>
                                    <div className="user-info">
                                        <span className="name">{user?.firstName} {user?.lastName}</span>
                                        <span className="email">{user?.email}</span>
                                    </div>
                                </div>
                                <div className="dropdown-body">
                                    <Link to="/passenger/profile" className="dropdown-item">
                                        <i className="fas fa-user"></i>
                                        My Profile
                                    </Link>
                                    <Link to="/passenger/bookings" className="dropdown-item">
                                        <i className="fas fa-ticket-alt"></i>
                                        My Bookings
                                    </Link>
                                    <Link to="/passenger/rewards" className="dropdown-item">
                                        <i className="fas fa-gift"></i>
                                        Loyalty Points
                                        <span className="points-badge">{user?.loyaltyPoints || 0}</span>
                                    </Link>
                                    <Link to="/passenger/settings" className="dropdown-item">
                                        <i className="fas fa-cog"></i>
                                        Settings
                                    </Link>
                                    <div className="dropdown-divider"></div>
                                    <button className="dropdown-item logout" onClick={handleLogout}>
                                        <i className="fas fa-sign-out-alt"></i>
                                        Logout
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="passenger-main">
                <Outlet />
            </main>

            {/* Bottom Navigation (Mobile) */}
            <nav className="passenger-bottom-nav">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`nav-item ${isActive(item.path, item.exact) || (item.exact && location.pathname === item.path) ? 'active' : ''}`}
                    >
                        <i className={`fas ${item.icon}`}></i>
                        <span>{item.label}</span>
                    </Link>
                ))}
            </nav>
        </div>
    );
};

export default PassengerDashboard;