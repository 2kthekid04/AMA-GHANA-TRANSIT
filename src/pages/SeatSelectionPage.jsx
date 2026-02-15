import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { SeatMap, BookingSummary } from '../components/booking';
import { GyeNyame } from '../components/ghana/AdinkraSymbols';
import Button from '../components/common/Button';
import { formatTime, formatDate } from '../utils/helpers';

const SeatSelectionPage = () => {
    const navigate = useNavigate();
    const { state } = useBooking();
    const { selectedSchedule, selectedSeats } = state;
    
    // Redirect if no schedule selected
    React.useEffect(() => {
        if (!selectedSchedule) {
            navigate('/search');
        }
    }, [selectedSchedule, navigate]);
    
    if (!selectedSchedule) {
        return null;
    }
    
    // Generate random booked seats
    const generateBookedSeats = () => {
        const booked = [];
        const totalSeats = selectedSchedule.seatsTotal;
        const bookedCount = totalSeats - selectedSchedule.seatsAvailable;
        
        while (booked.length < bookedCount) {
            const row = Math.floor(Math.random() * Math.ceil(totalSeats / 4)) + 1;
            const col = Math.floor(Math.random() * 4) + 1;
            const seatId = `${row}${String.fromCharCode(64 + col)}`;
            
            if (!booked.includes(seatId)) {
                booked.push(seatId);
            }
        }
        
        return booked;
    };
    
    const bookedSeats = React.useMemo(() => generateBookedSeats(), [selectedSchedule]);
    
    const handleContinue = () => {
        if (selectedSeats.length === 0) {
            alert('Please select at least one seat');
            return;
        }
        navigate('/passenger-details');
    };
    
    const handleBack = () => {
        navigate('/search');
    };
    
    return (
        <div className="seat-selection-page">
            <div className="container">
                {/* Page Header */}
                <div className="page-header">
                    <div className="header-content">
                        <GyeNyame size={40} color="#006B3F" />
                        <div>
                            <h1>Select Your Seats</h1>
                            <p>
                                {selectedSchedule.operator?.name} • {selectedSchedule.from} to {selectedSchedule.to}
                            </p>
                        </div>
                    </div>
                    <div className="header-info">
                        <div className="info-item">
                            <i className="fas fa-calendar"></i>
                            <span>{formatDate(selectedSchedule.date)}</span>
                        </div>
                        <div className="info-item">
                            <i className="fas fa-clock"></i>
                            <span>{formatTime(selectedSchedule.departureTime)}</span>
                        </div>
                    </div>
                </div>
                
                {/* Main Content */}
                <div className="seat-selection-content">
                    <div className="seat-selection-main">
                        {/* Bus Info Card */}
                        <div className="bus-info-card">
                            <div className="bus-details">
                                <div 
                                    className="operator-logo"
                                    style={{ backgroundColor: selectedSchedule.operator?.color }}
                                >
                                    {selectedSchedule.operator?.shortName}
                                </div>
                                <div className="bus-info">
                                    <h3>{selectedSchedule.operator?.name}</h3>
                                    <p>{selectedSchedule.busType}</p>
                                </div>
                            </div>
                            <div className="bus-amenities">
                                {selectedSchedule.operator?.amenities?.slice(0, 4).map((amenity, index) => (
                                    <span key={index} className="amenity-badge">
                                        {amenity}
                                    </span>
                                ))}
                            </div>
                        </div>
                        
                        {/* Seat Map */}
                        <div className="seat-map-wrapper">
                            <SeatMap 
                                totalSeats={selectedSchedule.seatsTotal}
                                bookedSeats={bookedSeats}
                                maxSelect={10}
                            />
                        </div>
                        
                        {/* Instructions */}
                        <div className="seat-instructions">
                            <h4>
                                <i className="fas fa-info-circle"></i>
                                Seating Guide
                            </h4>
                            <ul>
                                <li>Click on an available seat to select it</li>
                                <li>Click again to deselect</li>
                                <li>You can select up to 10 seats per booking</li>
                                <li>Front seats may have limited legroom</li>
                                <li>Back row seats may not recline fully</li>
                            </ul>
                        </div>
                    </div>
                    
                    {/* Booking Summary Sidebar */}
                    <aside className="seat-selection-sidebar">
                        <BookingSummary showPromoCode={false} />
                        
                        <div className="sidebar-actions">
                            <Button 
                                variant="outline-primary"
                                fullWidth
                                onClick={handleBack}
                                icon="arrow-left"
                            >
                                Back to Results
                            </Button>
                            <Button 
                                variant="primary"
                                fullWidth
                                onClick={handleContinue}
                                disabled={selectedSeats.length === 0}
                                icon="arrow-right"
                                iconPosition="right"
                            >
                                Continue ({selectedSeats.length} seat{selectedSeats.length !== 1 ? 's' : ''})
                            </Button>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default SeatSelectionPage;