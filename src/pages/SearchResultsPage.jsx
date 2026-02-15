import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { SearchForm, BusCard } from '../components/booking';
import { AdinkraDivider } from '../components/ghana/AdinkraSymbols';
import { routes, searchRoutes } from '../data/routes';
import { schedules, searchSchedules } from '../data/schedules';
import { operators } from '../data/operators';
import Loader from '../components/common/Loader';
import Button from '../components/common/Button';

const SearchResultsPage = () => {
    const location = useLocation();
    const { state: bookingState, setSearchParams } = useBooking();
    const searchParams = location.state || bookingState.searchParams;
    
    const [results, setResults] = useState([]);
    const [filteredResults, setFilteredResults] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [sortBy, setSortBy] = useState('price');
    const [filters, setFilters] = useState({
        operators: [],
        priceRange: { min: 0, max: 500 },
        departureTime: 'all',
        busType: 'all'
    });
    const [showFilters, setShowFilters] = useState(false);
    
    // Fetch results
    useEffect(() => {
        const fetchResults = async () => {
            setIsLoading(true);
            
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Find matching route
            const matchingRoutes = routes.filter(route => 
                route.from.city.toLowerCase() === searchParams.from?.toLowerCase() &&
                route.to.city.toLowerCase() === searchParams.to?.toLowerCase()
            );
            
            if (matchingRoutes.length > 0) {
                // Get schedules for the route
                const routeSchedules = schedules.filter(s => 
                    matchingRoutes.some(r => r.id === s.routeId)
                );
                
                // Enrich with operator and route data
                const enrichedResults = routeSchedules.map(schedule => {
                    const route = matchingRoutes.find(r => r.id === schedule.routeId);
                    const operator = operators.find(o => o.id === schedule.operatorId);
                    return {
                        ...schedule,
                        route,
                        operator
                    };
                });
                
                setResults(enrichedResults);
                setFilteredResults(enrichedResults);
            } else {
                setResults([]);
                setFilteredResults([]);
            }
            
            setIsLoading(false);
        };
        
        if (searchParams.from && searchParams.to) {
            fetchResults();
        }
    }, [searchParams]);
    
    // Apply sorting and filtering
    useEffect(() => {
        let sorted = [...results];
        
        // Apply filters
        if (filters.operators.length > 0) {
            sorted = sorted.filter(r => filters.operators.includes(r.operatorId));
        }
        
        if (filters.departureTime !== 'all') {
            sorted = sorted.filter(r => {
                const hour = parseInt(r.departureTime.split(':')[0]);
                switch (filters.departureTime) {
                    case 'morning': return hour >= 5 && hour < 12;
                    case 'afternoon': return hour >= 12 && hour < 17;
                    case 'evening': return hour >= 17 && hour < 21;
                    case 'night': return hour >= 21 || hour < 5;
                    default: return true;
                }
            });
        }
        
        // Apply sorting
        switch (sortBy) {
            case 'price':
                sorted.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                sorted.sort((a, b) => b.price - a.price);
                break;
            case 'departure':
                sorted.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
                break;
            case 'rating':
                sorted.sort((a, b) => b.operator.rating - a.operator.rating);
                break;
            case 'seats':
                sorted.sort((a, b) => b.seatsAvailable - a.seatsAvailable);
                break;
            default:
                break;
        }
        
        setFilteredResults(sorted);
    }, [results, sortBy, filters]);
    
    const handleOperatorFilter = (operatorId) => {
        setFilters(prev => ({
            ...prev,
            operators: prev.operators.includes(operatorId)
                ? prev.operators.filter(id => id !== operatorId)
                : [...prev.operators, operatorId]
        }));
    };
    
    const clearFilters = () => {
        setFilters({
            operators: [],
            priceRange: { min: 0, max: 500 },
            departureTime: 'all',
            busType: 'all'
        });
    };
    
    const uniqueOperators = [...new Set(results.map(r => r.operatorId))].map(
        id => operators.find(o => o.id === id)
    );
    
    return (
        <div className="search-results-page">
            {/* Search Header */}
            <div className="search-header">
                <div className="container">
                    <SearchForm variant="compact" />
                </div>
            </div>
            
            <div className="search-content">
                <div className="container">
                    {/* Results Header */}
                    <div className="results-header">
                        <div className="results-info">
                            <h2>
                                <i className="fas fa-bus"></i>
                                {searchParams.from} <i className="fas fa-long-arrow-alt-right"></i> {searchParams.to}
                            </h2>
                            <p>
                                {isLoading ? 'Searching...' : `${filteredResults.length} buses found`}
                                {searchParams.date && ` for ${new Date(searchParams.date).toLocaleDateString('en-GB', {
                                    weekday: 'short',
                                    day: 'numeric',
                                    month: 'short'
                                })}`}
                            </p>
                        </div>
                        
                        <div className="results-actions">
                            {/* Sort Dropdown */}
                            <div className="sort-dropdown">
                                <label>Sort by:</label>
                                <select 
                                    value={sortBy} 
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="form-select"
                                >
                                    <option value="price">Price: Low to High</option>
                                    <option value="price-desc">Price: High to Low</option>
                                    <option value="departure">Departure Time</option>
                                    <option value="rating">Rating</option>
                                    <option value="seats">Available Seats</option>
                                </select>
                            </div>
                            
                            {/* Filter Toggle (Mobile) */}
                            <button 
                                className="filter-toggle"
                                onClick={() => setShowFilters(!showFilters)}
                            >
                                <i className="fas fa-filter"></i>
                                Filters
                                {(filters.operators.length > 0 || filters.departureTime !== 'all') && (
                                    <span className="filter-count">
                                        {filters.operators.length + (filters.departureTime !== 'all' ? 1 : 0)}
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>
                    
                    <div className="results-layout">
                        {/* Filters Sidebar */}
                        <aside className={`filters-sidebar ${showFilters ? 'open' : ''}`}>
                            <div className="filters-header">
                                <h3>
                                    <i className="fas fa-sliders-h"></i>
                                    Filters
                                </h3>
                                <button onClick={clearFilters} className="clear-filters">
                                    Clear All
                                </button>
                            </div>
                            
                            {/* Operators Filter */}
                            <div className="filter-group">
                                <h4>Operators</h4>
                                <div className="filter-options">
                                    {uniqueOperators.map(operator => operator && (
                                        <label key={operator.id} className="filter-checkbox">
                                            <input
                                                type="checkbox"
                                                checked={filters.operators.includes(operator.id)}
                                                onChange={() => handleOperatorFilter(operator.id)}
                                            />
                                            <span className="checkmark"></span>
                                            <span className="label-text">
                                                {operator.name}
                                                <span className="count">
                                                    ({results.filter(r => r.operatorId === operator.id).length})
                                                </span>
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                            
                            {/* Departure Time Filter */}
                            <div className="filter-group">
                                <h4>Departure Time</h4>
                                <div className="filter-options">
                                    {[
                                        { value: 'all', label: 'Any Time' },
                                        { value: 'morning', label: 'Morning (5am - 12pm)' },
                                        { value: 'afternoon', label: 'Afternoon (12pm - 5pm)' },
                                        { value: 'evening', label: 'Evening (5pm - 9pm)' },
                                        { value: 'night', label: 'Night (9pm - 5am)' }
                                    ].map(option => (
                                        <label key={option.value} className="filter-radio">
                                            <input
                                                type="radio"
                                                name="departureTime"
                                                value={option.value}
                                                checked={filters.departureTime === option.value}
                                                onChange={(e) => setFilters(prev => ({
                                                    ...prev,
                                                    departureTime: e.target.value
                                                }))}
                                            />
                                            <span className="radio-mark"></span>
                                            <span className="label-text">{option.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                            
                            {/* Close button for mobile */}
                            <button 
                                className="close-filters"
                                onClick={() => setShowFilters(false)}
                            >
                                Apply Filters
                            </button>
                        </aside>
                        
                        {/* Results List */}
                        <div className="results-list">
                            {isLoading ? (
                                <div className="loading-state">
                                    <Loader size="lg" text="Searching for buses..." showAdinkra />
                                </div>
                            ) : filteredResults.length === 0 ? (
                                <div className="empty-state">
                                    <div className="empty-icon">
                                        <i className="fas fa-bus"></i>
                                    </div>
                                    <h3>No buses found</h3>
                                    <p>
                                        We couldn't find any buses for this route. 
                                        Try adjusting your filters or search for a different date.
                                    </p>
                                    <Button variant="primary" onClick={clearFilters}>
                                        Clear Filters
                                    </Button>
                                </div>
                            ) : (
                                <>
                                    <AdinkraDivider symbol="nkyinkyim" />
                                    
                                    {filteredResults.map((schedule, index) => (
                                        <BusCard 
                                            key={schedule.id}
                                            schedule={schedule}
                                            route={schedule.route}
                                        />
                                    ))}
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchResultsPage;