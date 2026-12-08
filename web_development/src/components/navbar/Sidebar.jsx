import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext'; // 1. Import Context

const Sidebar = ({ isActive, hideSidebar }) => {
    // 2. Get Token and Logout function
    const { token, logout } = useContext(ShopContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();        // Clear session
        hideSidebar();   // Close sidebar
        navigate('/');   // Go Home
    };

    return (
        <aside className={`menu_sidebar ${isActive ? 'active' : ''}`}>
            <button className="close-button" onClick={hideSidebar}>✕</button>
            
            <ul className="sidebar-list"> 
                <li><Link to="/" onClick={hideSidebar}>HOME</Link></li>
                <li><Link to="/about" onClick={hideSidebar}>ABOUT</Link></li>
                <li><Link to="/services" onClick={hideSidebar}>SERVICES</Link></li>
                <li><Link to="/product" onClick={hideSidebar}>PRODUCTS</Link></li>
                <li><Link to="/contact" onClick={hideSidebar}>CONTACT</Link></li>
                
                {/* New Cart Link for Mobile */}
                <li><Link to="/cart" onClick={hideSidebar}>CART</Link></li>

                <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '15px 20px' }} />

                {/* --- AUTH LINKS --- */}
                {token ? (
                    // IF LOGGED IN: Show Profile, Orders, Logout
                    <>
                        <li><Link to="/profile" onClick={hideSidebar}>PROFILE</Link></li>
                        <li><Link to="/orders" onClick={hideSidebar}>MY ORDERS</Link></li>
                        <li>
                            <button 
                                onClick={handleLogout} 
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: '#ff6b6b', // Reddish color for logout
                                    fontSize: '1.1em',
                                    fontWeight: '500',
                                    padding: '10px 20px',
                                    cursor: 'pointer',
                                    textAlign: 'left',
                                    width: '100%',
                                    fontFamily: 'inherit'
                                }}
                            >
                                LOGOUT
                            </button>
                        </li>
                    </>
                ) : (
                    // IF LOGGED OUT: Show Login
                    <li><Link to="/login" onClick={hideSidebar}>LOGIN / REGISTER</Link></li>
                )}
            </ul>
        </aside>
    );
};

export default Sidebar;