import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { operators } from '../data/operators';
import { AdinkraDivider } from '../components/ghana/AdinkraSymbols';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

const OperatorsPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('all');
    
    const filteredOperators = operators.filter(operator => {
        const matchesSearch = operator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             operator.shortName.toLowerCase().includes(searchTerm.toLowerCase());
        
        if (filter === 'all') return matchesSearch;
        if (filter === 'verified') return matchesSearch && operator.verified;
        if (filter === 'top-rated') return matchesSearch && operator.rating >= 4.5;
        return matchesSearch;
    });
    
    return (
        <div className="operators-page">
            <div className="page-hero">
                <div className="container">
                    <h1>Bus Operators</h1>
                    <p>Discover Ghana's most trusted transport companies</p>
                </div>
            </div>
            
            <div className="container">
                {/* Search and Filters */}
                <div className="operators-toolbar">
                    <div className="search-box">
                        <Input
                            type="text"
                            placeholder="Search operators..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon="search"
                        />
                    </div>
                    
                    <div className="filter-buttons">
                        <button 
                            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                            onClick={() => setFilter('all')}
                        >
                            All Operators
                        </button>
                        <button 
                            className={`filter-btn ${filter === 'verified' ? 'active' : ''}`}
                            onClick={() => setFilter('verified')}
                        >
                            <i className="fas fa-check-circle"></i>
                            Verified
                        </button>
                        <button 
                            className={`filter-btn ${filter === 'top-rated' ? 'active' : ''}`}
                            onClick={() => setFilter('top-rated')}
                        >
                            <i className="fas fa-star"></i>
                            Top Rated
                        </button>
                    </div>
                </div>
                
                <AdinkraDivider symbol="dwennimmen" />
                
                {/* Operators Grid */}
                <div className="operators-grid-full">
                    {filteredOperators.map((operator) => (
                        <div key={operator.id} className="operator-card-full">
                            <div className="operator-header">
                                <div 
                                    className="operator-logo-large"
                                    style={{ backgroundColor: operator.color }}
                                >
                                    {operator.shortName}
                                </div>
                                <div className="operator-title">
                                    <h3>{operator.name}</h3>
                                    <div className="operator-badges">
                                        {operator.verified && (
                                            <span className="badge badge-success">
                                                <i className="fas fa-check-circle"></i>
                                                Verified
                                            </span>
                                        )}
                                        <span className="badge badge-secondary">
                                            <i className="fas fa-star"></i>
                                            {operator.rating}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            
                            <p className="operator-description">{operator.description}</p>
                            
                            <div className="operator-details">
                                <div className="detail-item">
                                    <span className="label">Reviews</span>
                                    <span className="value">{operator.totalReviews.toLocaleString()}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="label">Bus Types</span>
                                    <span className="value">{operator.busTypes.length}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="label">Terminals</span>
                                    <span className="value">{operator.terminals.length}</span>
                                </div>
                            </div>
                            
                            <div className="operator-amenities">
                                {operator.amenities.map((amenity, index) => (
                                    <span key={index} className="amenity-tag">{amenity}</span>
                                ))}
                            </div>
                            
                            <div className="operator-actions">
                                <Link to={`/search?operator=${operator.id}`}>
                                    <Button variant="primary" fullWidth>
                                        <i className="fas fa-bus"></i>
                                        View Schedules
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
                
                {filteredOperators.length === 0 && (
                    <div className="empty-state">
                        <i className="fas fa-bus"></i>
                        <h3>No operators found</h3>
                        <p>Try adjusting your search or filters</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OperatorsPage;