import React from 'react';
import { Link } from 'react-router-dom';
import { SearchForm } from '../components/booking';
import { BlackStar } from '../components/ghana/BlackStar';
import { GyeNyame, Sankofa, Adinkrahene, Nkyinkyim, AdinkraDivider } from '../components/ghana/AdinkraSymbols';
import { AmaGhanaLogoFull } from '../components/logo';
import { operators, getVerifiedOperators } from '../data/operators';
import { routes, getPopularRoutes } from '../data/routes';
import { formatCurrency, formatDuration } from '../utils/helpers';
import Button from '../components/common/Button';

const HomePage = () => {
    const popularRoutes = getPopularRoutes();
    const verifiedOperators = getVerifiedOperators().slice(0, 6);

    const features = [
        {
            icon: 'fa-search',
            title: 'Smart Search',
            description: 'Compare prices from 50+ operators instantly. Find the best deals.',
            adinkra: <Nkyinkyim size={30} color="#006B3F" />
        },
        {
            icon: 'fa-clock',
            title: 'Real-Time Updates',
            description: 'Live seat availability and departure times. No more guessing.',
            adinkra: <GyeNyame size={30} color="#006B3F" />
        },
        {
            icon: 'fa-shield-alt',
            title: 'Verified Operators',
            description: 'All operators are licensed and verified. Travel with confidence.',
            adinkra: <Adinkrahene size={30} color="#006B3F" />
        },
        {
            icon: 'fa-mobile-alt',
            title: 'Mobile Tickets',
            description: 'Digital tickets with QR verification. No printing needed.',
            adinkra: <Sankofa size={30} color="#006B3F" />
        },
        {
            icon: 'fa-wallet',
            title: 'Flexible Payments',
            description: 'Mobile Money, Cards, Bank Transfer, or pay at terminal.',
            adinkra: <GyeNyame size={30} color="#006B3F" />
        },
        {
            icon: 'fa-headset',
            title: '24/7 Support',
            description: 'Round-the-clock customer support in English, Twi, and Ga.',
            adinkra: <Sankofa size={30} color="#006B3F" />
        }
    ];

    const stats = [
        { number: '50+', label: 'Bus Operators' },
        { number: '200+', label: 'Routes' },
        { number: '1M+', label: 'Happy Travelers' },
        { number: '16', label: 'Regions Covered' }
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-background">
                    <div className="hero-pattern"></div>
                </div>

                <div className="hero-container">
                    <div className="hero-content">
                        <div className="hero-badge">
                            <BlackStar size={20} color="#FCD116" />
                            <span>Ghana's #1 Transport Platform</span>
                        </div>

                        <h1 className="hero-title">
                            Travel Across <span className="highlight">Ghana</span> With Ease
                        </h1>

                        <p className="hero-subtitle">
                            Book bus tickets from VIP, STC, Metro Mass and 50+ verified operators.
                            Compare prices, check real-time availability, and travel smart.
                        </p>

                        <div className="hero-stats">
                            {stats.map((stat, index) => (
                                <div key={index} className="stat-item">
                                    <span className="stat-number">{stat.number}</span>
                                    <span className="stat-label">{stat.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="hero-search">
                        <SearchForm />
                    </div>
                </div>

                {/* Floating Elements */}
                <div className="hero-decorations">
                    <div className="decoration bus-icon">
                        <i className="fas fa-bus"></i>
                    </div>
                    <div className="decoration star-1">
                        <BlackStar size={40} color="rgba(252, 209, 22, 0.3)" />
                    </div>
                    <div className="decoration star-2">
                        <BlackStar size={25} color="rgba(252, 209, 22, 0.2)" />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Why Choose AMA GHANA TRANSIT?</h2>
                        <p>Experience the smartest way to travel across Ghana</p>
                    </div>

                    <AdinkraDivider symbol="adinkrahene" />

                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="feature-card"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="feature-icon">
                                    <i className={`fas ${feature.icon}`}></i>
                                </div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                                <div className="feature-adinkra">
                                    {feature.adinkra}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Operators Section */}
            <section className="operators-section">
                <div className="container">
                    <div className="section-header light">
                        <h2>Trusted Bus Operators</h2>
                        <p>Travel with Ghana's most reliable transport companies</p>
                    </div>

                    <div className="operators-grid">
                        {verifiedOperators.map((operator) => (
                            <Link
                                key={operator.id}
                                to={`/operators/${operator.shortName.toLowerCase()}`}
                                className="operator-card"
                            >
                                <div
                                    className="operator-logo"
                                    style={{ backgroundColor: operator.color }}
                                >
                                    {operator.shortName}
                                </div>
                                <div className="operator-info">
                                    <h4>{operator.name}</h4>
                                    <p>{operator.busTypes.length} bus types</p>
                                </div>
                                <div className="operator-rating">
                                    <i className="fas fa-star"></i>
                                    <span>{operator.rating}</span>
                                </div>
                                {operator.verified && (
                                    <div className="verified-badge">
                                        <i className="fas fa-check-circle"></i>
                                    </div>
                                )}
                            </Link>
                        ))}
                    </div>

                    <div className="section-footer">
                        <Link to="/operators">
                            <Button variant="outline-light">
                                View All Operators
                                <i className="fas fa-arrow-right"></i>
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Popular Routes Section */}
            <section className="routes-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Popular Routes</h2>
                        <p>Most traveled routes across Ghana</p>
                    </div>

                    <AdinkraDivider symbol="nkyinkyim" />

                    <div className="routes-grid">
                        {popularRoutes.map((route) => (
                            <div key={route.id} className="route-card">
                                <div className="route-header">
                                    <div className="route-cities">
                                        <div className="city">
                                            <span className="city-code">{route.from.code}</span>
                                            <span className="city-name">{route.from.city}</span>
                                        </div>
                                        <div className="route-arrow">
                                            <i className="fas fa-arrow-right"></i>
                                        </div>
                                        <div className="city">
                                            <span className="city-code">{route.to.code}</span>
                                            <span className="city-name">{route.to.city}</span>
                                        </div>
                                    </div>
                                    <div className="route-duration">
                                        <i className="fas fa-clock"></i>
                                        {formatDuration(route.duration)}
                                    </div>
                                </div>

                                <div className="route-body">
                                    <div className="route-info">
                                        <div className="route-price">
                                            {route.priceRange ? (
                                                <>
                                                    {formatCurrency(route.priceRange.min)}
                                                    <span className="price-range">
                                                        - {formatCurrency(route.priceRange.max)}
                                                    </span>
                                                </>
                                            ) : (
                                                <span className="price-range">Price varies</span>
                                            )}
                                        </div>
                                        <div className="route-distance">
                                            {route.distance} {route.distanceUnit}
                                        </div>
                                    </div>

                                    <div className="route-operators">
                                        {route.operatorIds.slice(0, 3).map((opId) => {
                                            const op = operators.find(o => o.id === opId);
                                            return op ? (
                                                <span key={op.id} className="operator-tag">
                                                    {op.shortName}
                                                </span>
                                            ) : null;
                                        })}
                                        {route.operatorIds.length > 3 && (
                                            <span className="operator-more">
                                                +{route.operatorIds.length - 3}
                                            </span>
                                        )}
                                    </div>

                                    <Link
                                        to="/search"
                                        state={{ from: route.from.city, to: route.to.city }}
                                    >
                                        <Button variant="primary" fullWidth>
                                            View Schedules
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="section-footer">
                        <Link to="/routes">
                            <Button variant="outline-primary">
                                View All Routes
                                <i className="fas fa-arrow-right"></i>
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <BlackStar size={60} color="#000" />
                        <h2>Ready to Travel Smart?</h2>
                        <p>
                            Join over 1 million Ghanaians who have discovered a better way to travel.
                            Book your next journey today!
                        </p>
                        <Link to="/search">
                            <Button variant="primary" size="lg">
                                <i className="fas fa-rocket"></i>
                                Get Started Now
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* App Download Section */}
            <section className="app-section">
                <div className="container">
                    <div className="app-content">
                        <div className="app-info">
                            <h2>Get the Mobile App</h2>
                            <p>
                                Download our app for a seamless booking experience.
                                Available on Android and iOS.
                            </p>
                            <ul className="app-features">
                                <li>
                                    <i className="fas fa-check"></i>
                                    Book tickets on the go
                                </li>
                                <li>
                                    <i className="fas fa-check"></i>
                                    Offline ticket access
                                </li>
                                <li>
                                    <i className="fas fa-check"></i>
                                    Real-time notifications
                                </li>
                                <li>
                                    <i className="fas fa-check"></i>
                                    Exclusive app-only discounts
                                </li>
                            </ul>
                            <div className="app-buttons">
                                <a href="#" className="app-store-btn">
                                    <i className="fab fa-apple"></i>
                                    <div>
                                        <span>Download on the</span>
                                        <strong>App Store</strong>
                                    </div>
                                </a>
                                <a href="#" className="app-store-btn">
                                    <i className="fab fa-google-play"></i>
                                    <div>
                                        <span>Get it on</span>
                                        <strong>Google Play</strong>
                                    </div>
                                </a>
                            </div>
                        </div>
                        <div className="app-mockup">
                            <div className="phone-frame">
                                <div className="phone-screen">
                                    <AmaGhanaLogoFull width={200} height={200} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;