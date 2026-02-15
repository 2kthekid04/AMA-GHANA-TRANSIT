import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { BookingSummary } from '../components/booking';
import {
    PaymentMethods,
    MobileMoneyForm,
    CardPaymentForm,
    BankTransferForm,
    USSDPayment,
    QRPayment,
    CashPayment,
    PaymentSuccess
} from '../components/payment';
import { BlackStar } from '../components/ghana/BlackStar';
import { GyeNyame } from '../components/ghana/AdinkraSymbols';
import { formatCurrency, generateBookingRef } from '../utils/helpers';

const PaymentPage = () => {
    const navigate = useNavigate();
    const { state, confirmBooking } = useBooking();
    const { selectedSchedule, selectedSeats, passengerDetails, totalAmount } = state;
    
    const [paymentCategory, setPaymentCategory] = useState(null);
    const [selectedProvider, setSelectedProvider] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentStatus, setPaymentStatus] = useState('pending'); // pending, processing, success, failed
    const [bookingRef] = useState(generateBookingRef());
    
    // Redirect if no booking data
    React.useEffect(() => {
        if (!selectedSchedule || selectedSeats.length === 0 || passengerDetails.length === 0) {
            navigate('/search');
        }
    }, [selectedSchedule, selectedSeats, passengerDetails, navigate]);
    
    if (!selectedSchedule || selectedSeats.length === 0) {
        return null;
    }
    
    const handlePaymentSubmit = async (paymentData) => {
        setIsProcessing(true);
        setPaymentStatus('processing');
        
        try {
            // Simulate payment processing
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Confirm booking
            confirmBooking();
            
            setPaymentStatus('success');
        } catch (error) {
            setPaymentStatus('failed');
        } finally {
            setIsProcessing(false);
        }
    };
    
    const handleBack = () => {
        if (selectedProvider) {
            setSelectedProvider(null);
        } else if (paymentCategory) {
            setPaymentCategory(null);
        } else {
            navigate('/passenger-details');
        }
    };
    
    const handleContinueToTicket = () => {
        navigate('/confirmation');
    };
    
    const renderPaymentForm = () => {
        switch (paymentCategory) {
            case 'mobile-money':
                return selectedProvider && (
                    <MobileMoneyForm
                        provider={selectedProvider}
                        amount={totalAmount}
                        onSubmit={handlePaymentSubmit}
                        onBack={handleBack}
                        isProcessing={isProcessing}
                    />
                );
            
            case 'bank-card':
                return (
                    <CardPaymentForm
                        provider={selectedProvider}
                        amount={totalAmount}
                        onSubmit={handlePaymentSubmit}
                        onBack={handleBack}
                        isProcessing={isProcessing}
                    />
                );
            
            case 'bank-transfer':
                return (
                    <BankTransferForm
                        amount={totalAmount}
                        onSubmit={handlePaymentSubmit}
                        onBack={handleBack}
                        isProcessing={isProcessing}
                        bookingRef={bookingRef}
                    />
                );
            
            case 'ussd':
                return (
                    <USSDPayment
                        amount={totalAmount}
                        onSubmit={handlePaymentSubmit}
                        onBack={handleBack}
                        isProcessing={isProcessing}
                        bookingRef={bookingRef}
                    />
                );
            
            case 'qr-pay':
                return (
                    <QRPayment
                        amount={totalAmount}
                        onSubmit={handlePaymentSubmit}
                        onBack={handleBack}
                        isProcessing={isProcessing}
                        bookingRef={bookingRef}
                    />
                );
            
            case 'cash':
                return (
                    <CashPayment
                        amount={totalAmount}
                        schedule={selectedSchedule}
                        seats={selectedSeats}
                        onSubmit={handlePaymentSubmit}
                        onBack={handleBack}
                        isProcessing={isProcessing}
                    />
                );
            
            default:
                return null;
        }
    };
    
    // Payment Success View
    if (paymentStatus === 'success') {
        return (
            <div className="payment-page payment-success-page">
                <PaymentSuccess
                    ticketId={state.ticketId}
                    amount={totalAmount}
                    onContinue={handleContinueToTicket}
                />
            </div>
        );
    }
    
    return (
        <div className="payment-page">
            {/* Payment Header */}
            <div className="payment-header">
                <div className="container">
                    <div className="payment-header-content">
                        <div className="header-left">
                            <BlackStar size={40} color="#FCD116" />
                            <div>
                                <h1>Secure Payment</h1>
                                <p>Choose your preferred payment method</p>
                            </div>
                        </div>
                        <div className="header-right">
                            <div className="amount-badge">
                                <span className="label">Total Amount</span>
                                <span className="amount">{formatCurrency(totalAmount)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="payment-content">
                <div className="container">
                    <div className="payment-layout">
                        {/* Main Payment Area */}
                        <div className="payment-main">
                            {!paymentCategory ? (
                                <PaymentMethods
                                    selectedCategory={paymentCategory}
                                    selectedProvider={selectedProvider}
                                    onCategoryChange={setPaymentCategory}
                                    onProviderChange={setSelectedProvider}
                                />
                            ) : paymentCategory === 'mobile-money' && !selectedProvider ? (
                                <PaymentMethods
                                    selectedCategory={paymentCategory}
                                    selectedProvider={selectedProvider}
                                    onCategoryChange={setPaymentCategory}
                                    onProviderChange={setSelectedProvider}
                                />
                            ) : paymentCategory === 'digital-wallet' && !selectedProvider ? (
                                <PaymentMethods
                                    selectedCategory={paymentCategory}
                                    selectedProvider={selectedProvider}
                                    onCategoryChange={setPaymentCategory}
                                    onProviderChange={setSelectedProvider}
                                />
                            ) : (
                                <div className="payment-form-container">
                                    {renderPaymentForm()}
                                </div>
                            )}
                            
                            {/* Security Notice */}
                            <div className="security-notice">
                                <GyeNyame size={30} color="#006B3F" />
                                <div>
                                    <strong>Secure & Protected</strong>
                                    <p>Your payment is encrypted with 256-bit SSL. We never store your full payment details.</p>
                                </div>
                            </div>
                        </div>
                        
                        {/* Booking Summary Sidebar */}
                        <aside className="payment-sidebar">
                            <BookingSummary showPromoCode={true} showPassengers={true} />
                        </aside>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;