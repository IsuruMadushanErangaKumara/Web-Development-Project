import React, { useState, useContext } from 'react';
import './Navbar.css';
import Sidebar from './Sidebar.jsx';
import { Link, useNavigate } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext'; 

const Navbar = () => { 
    const [isSidebarActive, setIsSidebarActive] = useState(false);
    
    // Dropdown State
    const [isDropdownOpen, setIsDropdownOpen] = useState(false); 

    // Get Token and Logout function
    const { token, logout } = useContext(ShopContext); 
    const navigate = useNavigate();

    const showSidebar = () => setIsSidebarActive(true);
    const hideSidebar = () => setIsSidebarActive(false);

    // Logout Function
    const handleLogout = () => {
        logout(); // Clear token
        setIsDropdownOpen(false); // Close menu
        navigate('/'); // Go to Home
    };

    return (
        <>
            <header className="navigation_header">
                <div className="image-container">
                    <img 
                        src="/logo.png" 
                        alt="Glowin Salon Logo" 
                        className="responsive-image"
                    />
                </div>

                <nav className="main-nav">
                    <ul className="menu">
                        <li><Link to="/">HOME</Link></li>
                        <li><Link to="/about">ABOUT</Link></li>
                        <li><Link to="/services">SERVICES</Link></li>
                        <li><Link to="/product">PRODUCTS</Link></li>
                        <li><Link to="/contact">CONTACT</Link></li>

                        {/* Cart Link */}
                        <li><Link to="/cart">CART</Link></li>

                        {/* Book Now Button */}
                        <li className="nav-action">
                            <Link to="/services">
                                <button className="book-now-btn">BOOK NOW</button>
                            </Link>
                        </li>

                        {/* --- USER DROPDOWN LOGIC --- */}
                        <li className="nav-action user-dropdown-container" 
                            onMouseEnter={() => setIsDropdownOpen(true)} 
                            onMouseLeave={() => setIsDropdownOpen(false)}
                        >
                            {token ? (
                                // A. IF LOGGED IN: Show Dropdown Menu
                                <div className="user-profile-wrapper">
                                    <img 
                                        src="/user-icon.png" 
                                        alt="User Profile" 
                                        className="user-icon-image"
                                    />
                                    
                                    {isDropdownOpen && (
                                        <div className="dropdown-menu">
                                            <Link to="/profile" className="dropdown-item">Profile</Link>
                                            <Link to="/orders" className="dropdown-item">My Orders</Link>
                                            
                                            {/* Note: Admin Panel link removed as requested */}
                                            
                                            <button onClick={handleLogout} className="dropdown-item logout-btn">
                                                Logout
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                // B. IF LOGGED OUT: Show Normal Login Link
                                <Link to="/login" className="user-login-link">
                                    <img 
                                        src="/user-icon.png" 
                                        alt="User Login" 
                                        className="user-icon-image"
                                    />
                                </Link>
                            )}
                        </li>
                    </ul>
                </nav>

                <button className="menu-toggle" onClick={showSidebar}>☰</button>  
            </header>

            <Sidebar isActive={isSidebarActive} hideSidebar={hideSidebar} />
        </>
    );
};

export default Navbar;