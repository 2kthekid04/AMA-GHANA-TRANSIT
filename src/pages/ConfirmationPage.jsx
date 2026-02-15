import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { Ticket } from '../components/booking';
import { BlackStar } from '../components/ghana/BlackStar';
import Button from '../components/common/Button';

const ConfirmationPage = () => {
    const navigate = useNavigate();
    const { state, resetBooking } = useBooking();
    
    // Redirect if no booking data
    React.useEffect(() => {
        if (!state.ticketId) {
            navigate('/');
        }
    }, [state.ticketId, navigate]);
    
    if (!state.ticketId) {
        return null;
    }
    
    const handleNewBooking = () => {
        resetBooking();
        navigate('/');
    };
    
    return (
        <div className="confirmation-page">
            <div className="container">
                {/* Success Header */}
                <div className="confirmation-header">
                    <div className="success-animation">
                        <div className="success-circle">
                            <i className="fas fa-check"></i>
                        </div>
                        <div className="success-stars">
                            <BlackStar size={15} color="#FCD116" />
                            <BlackStar size={25} color="#FCD116" />
                            <BlackStar size={15} color="#FCD116" />
                        </div>
                    </div>
                    <h1>Booking Confirmed!</h1>
                    <p>Your ticket has been booked successfully</p>
                </div>
                
                {/* Ticket */}
                <Ticket />
                
                {/* Actions */}
                <div className="confirmation-actions">
                    <Button variant="primary" onClick={handleNewBooking}>
                        <i className="fas fa-plus"></i>
                        Book Another Trip
                    </Button>
                    <Link to="/">
                        <Button variant="outline-primary">
                            <i className="fas fa-home"></i>
                            Back to Home
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationPage;