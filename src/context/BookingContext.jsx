import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

// Initial State
const initialState = {
    searchParams: {
        from: '',
        to: '',
        date: '',
        passengers: 1,
        returnDate: '',
        isRoundTrip: false
    },
    selectedSchedule: null,
    selectedSeats: [],
    passengerDetails: [],
    paymentMethod: null,
    paymentDetails: {},
    bookingId: null,
    ticketId: null,
    totalAmount: 0,
    serviceFee: 0,
    discount: 0,
    promoCode: '',
    bookingStatus: 'idle', // idle, searching, selecting, payment, confirmed, failed
    error: null
};

// Action Types
const ACTIONS = {
    SET_SEARCH_PARAMS: 'SET_SEARCH_PARAMS',
    SET_SELECTED_SCHEDULE: 'SET_SELECTED_SCHEDULE',
    SET_SELECTED_SEATS: 'SET_SELECTED_SEATS',
    ADD_SEAT: 'ADD_SEAT',
    REMOVE_SEAT: 'REMOVE_SEAT',
    SET_PASSENGER_DETAILS: 'SET_PASSENGER_DETAILS',
    SET_PAYMENT_METHOD: 'SET_PAYMENT_METHOD',
    SET_PAYMENT_DETAILS: 'SET_PAYMENT_DETAILS',
    SET_PROMO_CODE: 'SET_PROMO_CODE',
    CALCULATE_TOTAL: 'CALCULATE_TOTAL',
    CONFIRM_BOOKING: 'CONFIRM_BOOKING',
    SET_BOOKING_STATUS: 'SET_BOOKING_STATUS',
    SET_ERROR: 'SET_ERROR',
    RESET_BOOKING: 'RESET_BOOKING'
};

// Reducer
function bookingReducer(state, action) {
    switch (action.type) {
        case ACTIONS.SET_SEARCH_PARAMS:
            return { ...state, searchParams: { ...state.searchParams, ...action.payload } };
            
        case ACTIONS.SET_SELECTED_SCHEDULE:
            return { ...state, selectedSchedule: action.payload };
            
        case ACTIONS.SET_SELECTED_SEATS:
            return { ...state, selectedSeats: action.payload };
            
        case ACTIONS.ADD_SEAT:
            if (state.selectedSeats.find(s => s.id === action.payload.id)) {
                return state;
            }
            return { ...state, selectedSeats: [...state.selectedSeats, action.payload] };
            
        case ACTIONS.REMOVE_SEAT:
            return { 
                ...state, 
                selectedSeats: state.selectedSeats.filter(s => s.id !== action.payload) 
            };
            
        case ACTIONS.SET_PASSENGER_DETAILS:
            return { ...state, passengerDetails: action.payload };
            
        case ACTIONS.SET_PAYMENT_METHOD:
            return { ...state, paymentMethod: action.payload };
            
        case ACTIONS.SET_PAYMENT_DETAILS:
            return { ...state, paymentDetails: { ...state.paymentDetails, ...action.payload } };
            
        case ACTIONS.SET_PROMO_CODE:
            return { ...state, promoCode: action.payload };
            
        case ACTIONS.CALCULATE_TOTAL:
            const subtotal = state.selectedSchedule?.price * state.selectedSeats.length || 0;
            const serviceFee = Math.round(subtotal * 0.02); // 2% service fee
            const discount = state.promoCode ? Math.round(subtotal * 0.1) : 0; // 10% discount with promo
            return { 
                ...state, 
                totalAmount: subtotal + serviceFee - discount,
                serviceFee,
                discount
            };
            
        case ACTIONS.CONFIRM_BOOKING:
            return { 
                ...state, 
                bookingId: uuidv4(),
                ticketId: `AGT-${Date.now().toString(36).toUpperCase()}`,
                bookingStatus: 'confirmed'
            };
            
        case ACTIONS.SET_BOOKING_STATUS:
            return { ...state, bookingStatus: action.payload };
            
        case ACTIONS.SET_ERROR:
            return { ...state, error: action.payload };
            
        case ACTIONS.RESET_BOOKING:
            return initialState;
            
        default:
            return state;
    }
}

// Create Context
const BookingContext = createContext(null);

// Provider Component
export function BookingProvider({ children }) {
    const [state, dispatch] = useReducer(bookingReducer, initialState);
    
    // Recalculate total when seats or schedule change
    useEffect(() => {
        if (state.selectedSchedule && state.selectedSeats.length > 0) {
            dispatch({ type: ACTIONS.CALCULATE_TOTAL });
        }
    }, [state.selectedSchedule, state.selectedSeats, state.promoCode]);
    
    // Action Creators
    const actions = {
        setSearchParams: (params) => dispatch({ type: ACTIONS.SET_SEARCH_PARAMS, payload: params }),
        setSelectedSchedule: (schedule) => dispatch({ type: ACTIONS.SET_SELECTED_SCHEDULE, payload: schedule }),
        setSelectedSeats: (seats) => dispatch({ type: ACTIONS.SET_SELECTED_SEATS, payload: seats }),
        addSeat: (seat) => dispatch({ type: ACTIONS.ADD_SEAT, payload: seat }),
        removeSeat: (seatId) => dispatch({ type: ACTIONS.REMOVE_SEAT, payload: seatId }),
        setPassengerDetails: (details) => dispatch({ type: ACTIONS.SET_PASSENGER_DETAILS, payload: details }),
        setPaymentMethod: (method) => dispatch({ type: ACTIONS.SET_PAYMENT_METHOD, payload: method }),
        setPaymentDetails: (details) => dispatch({ type: ACTIONS.SET_PAYMENT_DETAILS, payload: details }),
        setPromoCode: (code) => dispatch({ type: ACTIONS.SET_PROMO_CODE, payload: code }),
        confirmBooking: () => dispatch({ type: ACTIONS.CONFIRM_BOOKING }),
        setBookingStatus: (status) => dispatch({ type: ACTIONS.SET_BOOKING_STATUS, payload: status }),
        setError: (error) => dispatch({ type: ACTIONS.SET_ERROR, payload: error }),
        resetBooking: () => dispatch({ type: ACTIONS.RESET_BOOKING })
    };
    
    return (
        <BookingContext.Provider value={{ state, ...actions }}>
            {children}
        </BookingContext.Provider>
    );
}

// Custom Hook
export function useBooking() {
    const context = useContext(BookingContext);
    if (!context) {
        throw new Error('useBooking must be used within a BookingProvider');
    }
    return context;
}

export default BookingContext;