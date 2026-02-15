import React from 'react';
import { Link } from 'react-router-dom';
import { routes } from '../data/routes';
import { operators } from '../data/operators';
import { AdinkraDivider } from '../components/ghana/AdinkraSymbols';
import { formatCurrency, formatDuration } from '../utils/helpers';
import Button from '../components/common/Button';

const RoutesPage = () => {
    return (
        <div className="routes-page">
            <div className="page-hero">
                <div className="container">
                    <h1>Popular Routes</h1>
                    <p>Explore bus routes connecting cities across Ghana</p>
                </div>
            </div>

            <div className="container">
                <AdinkraDivider symbol="nkyinkyim" />

                <div className="routes-grid-full">
                    {routes.map((route) => (
                        <div key={route.id} className="route-card-full">
                            <div className="route-visual">
                                <div className="route-from">
                                    <span className="city-code">{route.from.code}</span>
                                    <span className="city-name">{route.from.city}</span>
                                    <span className="terminal">{route.from.terminal}</span>
                                </div>

                                <div className="route-connection">
                                    <div className="connection-line">
                                        <span className="dot"></span>
                                        <span className="line"></span>
                                        <i className="fas fa-bus"></i>
                                        <span className="line"></span>
                                        <span className="dot"></span>
                                    </div>
                                    <div className="route-meta">
                                        <span className="distance">{route.distance} {route.distanceUnit}</span>
                                        <span className="duration">{formatDuration(route.duration)}</span>
                                    </div>
                                </div>

                                <div className="route-to">
                                    <span className="city-code">{route.to.code}</span>
                                    <span className="city-name">{route.to.city}</span>
                                    <span className="terminal">{route.to.terminal}</span>
                                </div>
                            </div>

                            <div className="route-info">
                                <div className="price-range">
                                    <span className="label">Price Range</span>
                                    <span className="value">
                                        {route.priceRange ? (
                                            `${formatCurrency(route.priceRange.min)} - ${formatCurrency(route.priceRange.max)}`
                                        ) : (
                                            'Price varies'
                                        )}
                                    </span>
                                </div>

                                <div className="frequency">
                                    <span className="label">Frequency</span>
                                    <span className="value">{route.frequency}</span>
                                </div>

                                <div className="operators-list">
                                    <span className="label">Operators</span>
                                    <div className="operator-tags">
                                        {route.operatorIds.map(opId => {
                                            const op = operators.find(o => o.id === opId);
                                            return op ? (
                                                <span
                                                    key={op.id}
                                                    className="operator-tag"
                                                    style={{ backgroundColor: op.color }}
                                                >
                                                    {op.shortName}
                                                </span>
                                            ) : null;
                                        })}
                                    </div>
                                </div>
                            </div>

                            <Link
                                to="/search"
                                state={{ from: route.from.city, to: route.to.city }}
                            >
                                <Button variant="primary" fullWidth>
                                    Search This Route
                                </Button>
                            </Link>

                            {route.popular && (
                                <div className="popular-badge">
                                    <i className="fas fa-fire"></i>
                                    Popular
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RoutesPage;