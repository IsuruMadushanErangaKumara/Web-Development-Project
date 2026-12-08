import React, { useState, useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import './Checkout.css'; 

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, clearCart, showModal } = useContext(ShopContext);

  const cartTotal = location.state?.total || 0;
  const cartItems = location.state?.items || "";

  useEffect(() => {
    if (cartTotal === 0) {
        navigate('/cart');
    }
  }, [cartTotal, navigate]);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: user?.email || '', 
    phone: user?.phone || '',
    address: user?.address || '',
    city: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('card'); 

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!formData.firstName || !formData.address || !formData.phone || !formData.email) {
      showModal("Please fill in all required fields (Name, Phone, Address, Email).", "Error");
      return;
    }

    if (paymentMethod === 'cod') {
      try {
        const response = await fetch('http://localhost:5000/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                orderId: "COD_" + Date.now(),
                email: formData.email, 
                name: `${formData.firstName} ${formData.lastName}`,
                items: cartItems,
                amount: cartTotal,
                status: 'Processing (COD)',
                paymentMethod: 'Cash on Delivery'
            })
        });

        if (response.ok) {
            // 2. CLEAR CART ON SUCCESS
            clearCart();
            
            showModal("Order Placed Successfully! check 'My Orders' for details.", "Success");
            setTimeout(() => navigate('/'), 1500);
        } else {
            console.error("Server Error:", response.status);
            showModal("Failed to place order. Is the backend running?", "Error");
        }
      } catch (error) {
        console.error("Order Error:", error);
        showModal("Server Error. Check your console.", "Error");
      }

    } else {
      // --- CARD / PAYHERE FLOW ---
      navigate('/payment', { 
        state: { 
          total: cartTotal, 
          items: cartItems, 
          customer: formData 
        } 
      });
    }
  };

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>
      
      <div className="checkout-grid">
        {/* LEFT: Billing Details Form */}
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          <h2>Billing Details</h2>
          
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input type="text" name="firstName" value={formData.firstName} required onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input type="text" name="lastName" value={formData.lastName} required onChange={handleInputChange} />
            </div>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" name="email" value={formData.email} required onChange={handleInputChange} />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" name="phone" value={formData.phone} required onChange={handleInputChange} />
          </div>

          <div className="form-group">
            <label>Address</label>
            <input type="text" name="address" value={formData.address} required onChange={handleInputChange} />
          </div>

          <div className="form-group">
            <label>City</label>
            <input type="text" name="city" value={formData.city} required onChange={handleInputChange} />
          </div>
        </form>

        {/* RIGHT: Order Summary & Payment Method */}
        <div className="order-summary-box">
          <h2>Your Order</h2>
          <div className="summary-details">
            <p><strong>Product:</strong> {cartItems}</p>
            <p><strong>Total:</strong> <span className="highlight">LKR {cartTotal.toFixed(2)}</span></p>
          </div>

          <div className="payment-methods">
            <h3>Select Payment Method</h3>
            
            <div className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`} 
                 onClick={() => setPaymentMethod('card')}>
              <input 
                type="radio" 
                name="payment" 
                checked={paymentMethod === 'card'} 
                onChange={() => setPaymentMethod('card')} 
              />
              <label>PayHere (Visa/Master)</label>
            </div>

            <div className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}
                 onClick={() => setPaymentMethod('cod')}>
              <input 
                type="radio" 
                name="payment" 
                checked={paymentMethod === 'cod'} 
                onChange={() => setPaymentMethod('cod')} 
              />
              <label>Cash on Delivery</label>
            </div>
          </div>

          <button className="place-order-btn" onClick={handlePlaceOrder}>
            {paymentMethod === 'cod' ? 'Place Order (COD)' : 'Proceed to Payment'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;