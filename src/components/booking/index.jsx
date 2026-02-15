
import React from 'react';

const Booking = () => <div>Booking Component</div>;

export const BusCard = ({ bus, ...props }) => (
    <div className="bus-card" style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px' }}>
        <h4>{bus?.name || 'Bus Name'}</h4>
        <p>Bus Details Placeholder</p>
        <button {...props}>Select</button>
    </div>
);

export const SeatMap = ({ onSelect, ...props }) => (
    <div className="seat-map" style={{ padding: '20px', background: '#f9f9f9' }}>
        <h4>Select Your Seat</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
            {[...Array(20)].map((_, i) => (
                <div key={i} style={{ padding: '10px', background: '#ccc', textAlign: 'center' }}>
                    {i + 1}
                </div>
            ))}
        </div>
    </div>
);

export const BookingSummary = ({ booking }) => (
    <div className="booking-summary" style={{ padding: '15px', background: '#f0f0f0' }}>
        <h4>Booking Summary</h4>
        <p>Summary details here...</p>
    </div>
);

export const SearchForm = ({ onSearch, ...props }) => (
    <div className="search-form" style={{ padding: '20px', background: '#fff', border: '1px solid #ddd' }}>
        <h4>Search Buses</h4>
        <form onSubmit={(e) => { e.preventDefault(); onSearch && onSearch(); }}>
            <input type="text" placeholder="From" style={{ display: 'block', margin: '10px 0' }} />
            <input type="text" placeholder="To" style={{ display: 'block', margin: '10px 0' }} />
            <button type="submit">Search</button>
        </form>
    </div>
);

export const Ticket = ({ booking, ...props }) => (
    <div className="ticket" style={{ padding: '20px', background: '#fff', border: '2px dashed #333' }}>
        <h3>Ticket</h3>
        <p>Booking details here...</p>
    </div>
);

export const PassengerForm = ({ onSubmit, ...props }) => (
    <form className="passenger-form" onSubmit={onSubmit} style={{ padding: '20px' }}>
        <h4>Passenger Details</h4>
        <input type="text" placeholder="Full Name" style={{ display: 'block', margin: '10px 0', width: '100%' }} />
        <input type="email" placeholder="Email" style={{ display: 'block', margin: '10px 0', width: '100%' }} />
        <button type="submit">Continue</button>
    </form>
);

export default Booking;
