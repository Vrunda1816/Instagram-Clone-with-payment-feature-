import React, { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { Button, Form, Alert } from 'react-bootstrap'; // Import necessary Bootstrap components
import QRCode from 'qrcode.react'; // A library to generate QR codes

const PaymentForm = ({ amount, onPaymentSuccess }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('card'); // Default payment method
    const [upiId] = useState('example@upi'); // Simulated UPI ID

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setError(null);
        setSuccessMessage('');

        try {
            if (paymentMethod === 'card') {
                const cardElement = elements.getElement(CardElement);

                const { paymentMethod: pm, error: stripeError } = await stripe.createPaymentMethod({
                    type: 'card',
                    card: cardElement,
                });

                if (stripeError) {
                    setError(stripeError.message);
                    return;
                }

                // Simulate a payment success (Replace this with real backend call)
                setSuccessMessage('Payment successful! (simulated)');

                // Collect payment details and send them to the parent component (OrderForm)
                const paymentDetails = {
                    method: paymentMethod,
                    amount,
                    status: 'success',
                    message: 'Payment processed successfully.',
                };
                onPaymentSuccess(paymentDetails); // Trigger success callback
            } else if (paymentMethod === 'upi') {
                // Simulate UPI Payment Success
                setSuccessMessage('Payment method selected successfully. Use the UPI ID or scan the QR code for payment.');

                const paymentDetails = {
                    method: paymentMethod,
                    amount,
                    status: 'pending',
                };
                onPaymentSuccess(paymentDetails); // Trigger success callback
            } else {
                // Handle cash payments if necessary
                setSuccessMessage('Cash payment method selected.');
                onPaymentSuccess({
                    method: paymentMethod,
                    amount,
                    status: 'pending',
                });
            }
        } catch (error) {
            setError('An error occurred during the payment. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const sendToWhatsapp = () => {
        const message = `
UPI Payment Details:
UPI ID: ${upiId}
Scan the QR code for payment: [QR Code Image or URL]
Amount: ${amount}
`;

        const whatsappLink = `https://wa.me/?text=${encodeURIComponent(message)}`;
        window.open(whatsappLink, '_blank');
    };

    return (
        <div className="container mt-3">
            <h2 className="mb-4 text-center">Payment Form</h2>
            <Form onSubmit={handleSubmit} className="payment-form shadow p-4 rounded border">
                {/* Payment Method Selection */}
                <Form.Group className="mb-3">
                    <Form.Label>Select Payment Method:</Form.Label>
                    <Form.Control as="select" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                        <option value="card">Credit/Debit Card</option>
                        <option value="cash">Cash</option>
                        <option value="upi">UPI</option>
                    </Form.Control>
                </Form.Group>

                {/* Card Payment */}
                {paymentMethod === 'card' && (
                    <div className="mb-3">
                        <CardElement options={{ style: { base: { fontSize: '16px' } } }} />
                    </div>
                )}

                {/* UPI Payment */}
                {paymentMethod === 'upi' && (
                    <div className="mb-3">
                        <h5>UPI Payment</h5>
                        <p>Use the UPI ID below or scan the QR code to make the payment:</p>
                        <p><strong>UPI ID: {upiId}</strong></p>
                        <QRCode value={`upi://pay?pa=${upiId}&pn=MyStore&mc=123456&tid=1234567890&url=https://www.mystore.com`} />
                    </div>
                )}

                {/* Error and Success Messages */}
                {error && <Alert variant="danger">{error}</Alert>}
                {successMessage && <Alert variant="success">{successMessage}</Alert>}

                {/* Submit Button */}
                <Button type="submit" variant="primary" className="w-100" disabled={loading}>
                    {loading ? 'Processing...' : 'Pay Now'}
                </Button>
            </Form>

            {/* WhatsApp Share Button */}
            {paymentMethod === 'upi' && (
                <Button
                    variant="success"
                    className="mt-3 w-100"
                    onClick={sendToWhatsapp}
                >
                    Share Payment Details on WhatsApp
                </Button>
            )}
        </div>
    );
};

export default PaymentForm;
