import React from 'react';
import './Home.css';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <section className="hero-video-section">
                <video autoPlay muted loop id="video-bg" className="video-bg">
                    <source src="/bg video.mp4" type="video/mp4" />
                    <source src="/bg video.webm" type="video/webm" />
                    Your browser does not support the video tag.
                </video>
                <div className="hero-content">
                    <h1>Experience the Elegance</h1>
                    <p>The Pinnacle of Beauty and Luxury. Your transformation begins here.</p>
                    <Link to="/services">
                    <button className="book-now-btn large"><span>BOOK APPOINTMENT</span></button>
                    </Link>
                </div>
            </section>

     
    </div>
    
  );
};

export default Home