import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';


const Footer = () => {
    return (
        <footer>
        <div class="footer-content">
            <div class="footer-info">
                <h4>Contact Us</h4>
                <p>10, Dharmapala Mawatha Colombo 00700</p>
                <p>Phone: 076-1770500</p>
                <p>Email: glowinsalon@gmail.com</p>
            </div>
            <div class="footer-hours">
                <h4>Hours</h4>
                <p>Tue - Sat: 10:00 AM - 7:00 PM</p>
                <p>Sun - Mon: Closed</p>
            </div>
            <div class="footer-links">
                <h4>Quick Links</h4>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/services">Services</Link></li>
                    <li><Link to="/product">Product</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>
            </div>
        </div>
        <div class="copyright">&copy; 2025 Salon Elegance. All rights reserved.</div>
    </footer>
    );
};

export default Footer;