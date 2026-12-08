import React, { useEffect, useState, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import './Payment_gateway.css';

const payhere = window.payhere;

const Payment_gateway = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart, user, showModal } = useContext(ShopContext);

  const { total, items, customer, type, bookingDetails } = location.state || {};
  const [loading, setLoading] = useState(false);

  // 1. Safety Check: Redirect if missing data
  useEffect(() => {
    if (!total || !customer) {
        if (showModal) showModal("No order data found. Redirecting to home.", "Error");
        setTimeout(() => navigate('/'), 1500);
    }
  }, [total, customer, navigate, showModal]);

  // 2. Initialize Payment
  const handlePayHerePayment = async () => {
    setLoading(true);

    const orderId = `ORDER_${Date.now()}`;
    const amount = parseFloat(total).toFixed(2);
    const currency = "LKR";

    try {
        const response = await fetch('http://localhost:5000/api/generate-hash', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                order_id: orderId, 
                amount: amount, 
                currency: currency 
            })
        });

        if (!response.ok) {
            throw new Error(`Server Error: ${response.statusText}`);
        }

        const data = await response.json();
        const hash = data.hash;

        const payment = {
            sandbox: true,
            merchant_id: "1233510",
            return_url: "http://localhost:3000/orders",
            cancel_url: "http://localhost:3000/cart",
            notify_url: "http://localhost:5000/api/notify",
            order_id: orderId,
            items: items || "General Order",
            amount: amount,
            currency: currency,
            hash: hash,
            first_name: customer.firstName,
            last_name: customer.lastName,
            email: customer.email,
            phone: customer.phone,
            address: customer.address,
            city: customer.city,
            country: "Sri Lanka",
        };

        payhere.startPayment(payment);

    } catch (error) {
        console.error("Payment Error:", error);
        if (showModal) showModal("Payment initialization failed.", "Error");
    } finally {
        setLoading(false);
    }
  };

  // 3. Handle PayHere Events (Fixed Syntax)
  useEffect(() => {
    if (!payhere) return;

    payhere.onCompleted = async function onCompleted(orderId) {
        console.log("Payment completed. OrderID:" + orderId);
        
        try {
            if (type === 'booking') {
                await fetch('http://localhost:5000/api/bookings', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        bookingId: orderId,
                        email: customer.email,
                        customerName: `${customer.firstName} ${customer.lastName}`,
                        phone: customer.phone,
                        service: bookingDetails?.service || items,
                        date: bookingDetails?.date || new Date().toISOString(),
                        time: bookingDetails?.time || "N/A",
                        amount: total,
                        paymentMethod: "PayHere (Online)"
                    })
                });
                if (showModal) showModal("Appointment Booked Successfully!", "Success");
            } else {
                await fetch('http://localhost:5000/api/orders', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        orderId: orderId,
                        userId: user ? user.id : null,
                        email: customer.email,
                        name: `${customer.firstName} ${customer.lastName}`,
                        items: items,
                        amount: total,
                        status: "Paid",
                        paymentMethod: "PayHere (Online)"
                    })
                });
                clearCart();
                if (showModal) showModal("Order Placed Successfully!", "Success");
            }
            navigate(type === 'booking' ? '/' : '/orders');

        } catch (err) {
            console.error("Database Save Failed:", err);
            if (showModal) showModal("Payment success, but save failed.", "Error");
        }
    };

    payhere.onDismissed = function onDismissed() {
        console.log("Payment dismissed");
        setLoading(false);
    };

    payhere.onError = function onError(error) {
        console.log("Error:" + error);
        if (showModal) showModal("Payment Error: " + error, "Error");
        setLoading(false);
    };
  }, [items, total, customer, navigate, clearCart, type, bookingDetails, user, showModal]);

  if (!total) return null; 

  return (
    <div className="payment-container">
      <div className="payment-box">
        <h2>Confirm Payment</h2>
        <div className="payment-summary">
            <p><strong>Customer:</strong> {customer.firstName} {customer.lastName}</p>
            <p><strong>Total Amount:</strong> <span className="total-price">LKR {parseFloat(total).toFixed(2)}</span></p>
            <p><strong>Items:</strong> {items}</p>
        </div>
        
        <button 
            className="payhere-btn" 
            onClick={handlePayHerePayment} 
            disabled={loading}
        >
            {loading ? "Processing..." : "Pay with PayHere"}
        </button>
      </div>
    </div>
  );
};

export default Payment_gateway;