import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext'; // Import the Global State
import './Cart.css';

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, getTotalCartAmount, showModal } = useContext(ShopContext);
  const totalAmount = getTotalCartAmount();

  const handleCheckout = () => {
    if (totalAmount === 0) {
      showModal("Your cart is empty!", "Warning");
      return;
    }

    const itemNames = cartItems.map(item => `${item.name} (x${item.quantity})`).join(', ');

    navigate('/checkout', { 
      state: { 
        total: totalAmount, 
        items: itemNames 
      } 
    });
  };

  return (
    <div className="cart-section">
      <h1>Your Shopping Cart</h1>
      
      {/* Empty Cart State */}
      {totalAmount === 0 ? (
        <div className="empty-cart">
          <p>Your cart is currently empty.</p>
          <button onClick={() => navigate('/product')} className="continue-btn">
            Go Shopping
          </button>
        </div>
      ) : (
        <div className="cart-container">
          
          {/* LEFT: Cart Items List */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                {/* Image */}
                <img src={item.image} alt={item.name} className="item-image" />
                
                {/* Details */}
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-price">LKR {item.price.toFixed(2)}</p>
                </div>

                {/* Quantity Controls */}
                <div className="item-quantity">
                  <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                </div>

                {/* Subtotal per item */}
                <div className="item-total">
                  <p>LKR {(item.price * item.quantity).toFixed(2)}</p>
                </div>

                {/* Remove Button */}
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                  🗑️
                </button>
              </div>
            ))}
          </div>

          {/* RIGHT: Order Summary */}
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>LKR {totalAmount.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <hr />
            <div className="summary-row total">
              <span>Total</span>
              <span>LKR {totalAmount.toFixed(2)}</span>
            </div>

            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;