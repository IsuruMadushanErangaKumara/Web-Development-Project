import React, { useEffect, useState, useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import './Orders.css';

const Orders = () => {
  const { token } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    if (!token) {
        setLoading(false);
        return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/myorders', {
          method: 'POST',
          headers: {
              'auth-token': token,
              'Content-Type': 'application/json',
          },
          body: JSON.stringify({}) 
      });
      
      const data = await response.json();
      
      if (Array.isArray(data)) {
          setOrders(data);
      } else {
          console.error("API returned non-array data:", data);
          setOrders([]); 
      }

    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [token]);

  if (!token) {
    return (
        <div className="orders-container">
            <div className="no-orders-message">
                <h2>Please login to view your orders.</h2>
            </div>
        </div>
    );
  }

  return (
    <div className="orders-container">
      <h1>My Past Orders</h1>
      
      {loading ? (
        <p>Loading orders...</p>
      ) : (
        <div className="orders-list">
            {orders.length === 0 ? (
                <div className="no-orders-message">
                    <p>No past orders found.</p>
                </div>
            ) : (
                <table className="orders-table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Date</th>
                            <th>Items</th>
                            <th>Method</th>
                            <th>Status</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order._id}>
                                <td style={{fontSize: "0.9em", color: "#666", fontFamily: "monospace"}}>
                                    {order.orderId}
                                </td>
                                <td>{new Date(order.date).toLocaleDateString()}</td>
                                
                                {/* Items Column logic (Handles Array vs String) */}
                                <td style={{maxWidth: "300px"}}>
                                    {Array.isArray(order.items) ? (
                                        order.items.map((item, index) => (
                                            <span key={index}>
                                                {item.name} x {item.quantity}
                                                {index !== order.items.length - 1 ? ", " : ""}
                                            </span>
                                        ))
                                    ) : (
                                        // Fallback for old string data
                                        order.items
                                    )}
                                </td>

                                <td>{order.paymentMethod}</td>
                                
                                <td>
                                    <span className={`status-badge ${order.status ? order.status.toLowerCase() : 'pending'}`}>
                                        {order.status || 'Pending'}
                                    </span>
                                </td>
                                
                                {/* Safety check for price */}
                                <td>LKR {(order.amount || 0).toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
      )}
    </div>
  );
};

export default Orders;