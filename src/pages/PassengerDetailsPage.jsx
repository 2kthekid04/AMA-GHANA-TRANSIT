import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { PassengerForm, BookingSummary } from '../components/booking';
import { Adinkrahene } from '../components/ghana/AdinkraSymbols';

const PassengerDetailsPage = () => {
    const navigate = useNavigate();
    const { state } = useBooking();
    const { selectedSchedule, selectedSeats } = state;
    
    // Redirect if no seats selected
    React.useEffect(() => {
        if (!selectedSchedule || selectedSeats.length === 0) {
            navigate('/search');
        }
    }, [selectedSchedule, selectedSeats, navigate]);
    
    if (!selectedSchedule || selectedSeats.length === 0) {
        return null;
    }
    
    const handleSubmit = (passengers) => {
        navigate('/payment');
    };
    
    const handleBack = () => {
        navigate('/seats');
    };
    
    return (
        <div className="passenger-details-page">
            <div className="container">
                {/* Page Header */}
                <div className="page-header">
                    <div className="header-content">
                        <Adinkrahene size={40} color="#006B3F" />
                        <div>
                            <h1>Passenger Details</h1>
                            <p>Enter details for all {selectedSeats.length} passenger{selectedSeats.length > 1 ? 's' : ''}</p>
                        </div>
                    </div>
                </div>
                
                {/* Progress Steps */}
                <div className="booking-progress">
                    <div className="progress-step completed">
                        <div className="step-icon">
                            <i className="fas fa-check"></i>
                        </div>
                        <span>Search</span>
                    </div>
                    <div className="progress-line completed"></div>
                    <div className="progress-step completed">
                        <div className="step-icon">
                            <i className="fas fa-check"></i>
                        </div>
                        <span>Select Seats</span>
                    </div>
                    <div className="progress-line active"></div>
                    <div className="progress-step active">
                        <div className="step-icon">
                            <span>3</span>
                        </div>
                        <span>Passenger Info</span>
                    </div>
                    <div className="progress-line"></div>
                    <div className="progress-step">
                        <div className="step-icon">
                            <span>4</span>
                        </div>
                        <span>Payment</span>
                    </div>
                    <div className="progress-line"></div>
                    <div className="progress-step">
                        <div className="step-icon">
                            <span>5</span>
                        </div>
                        <span>Confirmation</span>
                    </div>
                </div>
                
                {/* Main Content */}
                <div className="passenger-details-content">
                    <div className="passenger-details-main">
                        <PassengerForm 
                            onSubmit={handleSubmit}
                            onBack={handleBack}
                        />
                    </div>
                    
                    {/* Booking Summary Sidebar */}
                    <aside className="passenger-details-sidebar">
                        <BookingSummary showPromoCode={false} />
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default PassengerDetailsPage;