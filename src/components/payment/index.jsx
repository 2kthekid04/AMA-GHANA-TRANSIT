
import React from 'react';

export const PaymentMethod = ({ onSelect, ...props }) => (
    <div className="payment-method" style={{ padding: '20px', border: '1px solid #ddd' }}>
        <h4>Select Payment Method</h4>
        <button onClick={() => onSelect && onSelect('momo')}>Mobile Money</button>
        <button onClick={() => onSelect && onSelect('card')}>Card</button>
    </div>
);

export const MobileMoneyForm = ({ onSubmit, ...props }) => (
    <form onSubmit={onSubmit} style={{ padding: '20px' }}>
        <h4>Mobile Money Payment</h4>
        <input type="tel" placeholder="Phone Number" style={{ display: 'block', margin: '10px 0', width: '100%' }} />
        <button type="submit">Pay Now</button>
    </form>
);

export const CardPaymentForm = ({ onSubmit, ...props }) => (
    <form onSubmit={onSubmit} style={{ padding: '20px' }}>
        <h4>Card Payment</h4>
        <input type="text" placeholder="Card Number" style={{ display: 'block', margin: '10px 0', width: '100%' }} />
        <input type="text" placeholder="Expiry (MM/YY)" style={{ display: 'block', margin: '10px 0', width: '100%' }} />
        <input type="text" placeholder="CVV" style={{ display: 'block', margin: '10px 0', width: '100%' }} />
        <button type="submit">Pay Now</button>
    </form>
);

export const PaymentSummary = ({ amount, ...props }) => (
    <div className="payment-summary" style={{ padding: '15px', background: '#f0f0f0' }}>
        <h4>Payment Summary</h4>
        <p>Total: GHS {amount || '0.00'}</p>
    </div>
);

export const PaymentMethods = {
    MOBILE_MONEY: 'mobile_money',
    CARD: 'card',
    CASH: 'cash'
};

export const USSDPayment = ({ onSubmit, ...props }) => (
    <div className="ussd-payment" style={{ padding: '20px' }}>
        <h4>USSD Payment</h4>
        <p>Dial *123# to complete payment</p>
        <button onClick={onSubmit}>I've Dialed</button>
    </div>
);

export const QRPayment = ({ qrCode, ...props }) => (
    <div className="qr-payment" style={{ padding: '20px', textAlign: 'center' }}>
        <h4>Scan QR Code</h4>
        <div style={{ width: 200, height: 200, background: '#ddd', margin: '20px auto' }}>QR Code</div>
    </div>
);

export const CashPayment = ({ ...props }) => (
    <div className="cash-payment" style={{ padding: '20px' }}>
        <h4>Cash Payment</h4>
        <p>Please pay at the station counter before boarding.</p>
    </div>
);

export const PaymentSuccess = ({ booking, ...props }) => (
    <div className="payment-success" style={{ padding: '30px', textAlign: 'center', background: '#d4edda', borderRadius: '8px' }}>
        <h2>✓ Payment Successful!</h2>
        <p>Your booking has been confirmed.</p>
    </div>
);

export const BankTransferForm = ({ onSubmit, ...props }) => (
    <form onSubmit={onSubmit} style={{ padding: '20px' }}>
        <h4>Bank Transfer</h4>
        <p>Account Name: AMA Ghana Transit</p>
        <p>Account Number: 1234567890</p>
        <p>Bank: Ghana Commercial Bank</p>
        <button type="submit">I've Transferred</button>
    </form>
);
