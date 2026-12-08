import React, { useState } from 'react';
import './Contact.css'; 

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Sending...' });

    try {
      // Ensure your backend is running on this port!
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ type: 'success', message: 'Message sent successfully!' });
        setFormData({ name: '', email: '', message: '' }); 
        setTimeout(() => setStatus({ type: '', message: '' }), 5000);
      } else {
        setStatus({ type: 'error', message: 'Failed to send message.' });
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus({ type: 'error', message: 'Server error. Is the backend running?' });
    }
  };

  return (
    <div className="contact-section">
      <h1>Contact Us</h1>
      <p className="contact-subtitle">Have a question? We'd love to hear from you.</p>

      <div className="contact-grid">
        
        {/* LEFT COLUMN: Info & Map */}
        <div className="contact-details-map">
          
          <div className="contact-info">
            <h2>Contact Information</h2>
            <div className="info-item">
              <span className="icon">📍</span>
              <p>123 Beauty Lane, Colombo 7, Sri Lanka</p>
            </div>
            <div className="info-item">
              <span className="icon">📞</span>
              <p>+94 77 123 4567</p>
            </div>
            <div className="info-item">
              <span className="icon">✉️</span>
              <p>support@nailcareproject.com</p>
            </div>
          </div>

          <div className="map-container">
            <h2>Find Us</h2>
            {/* FIXED: Working Google Map Embed */}
            <iframe 
              title="location-map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63371.80392126027!2d79.82118595!3d6.9218374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk"
              width="100%" 
              height="300" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade">
            </iframe>
          </div>

        </div>

        {/* RIGHT COLUMN: Contact Form */}
        <div className="contact-form-box">
          <h2>Send a Message</h2>
          
          <form onSubmit={handleSubmit}>
            <label>Name</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              required 
            />

            <label>Email</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
            />

            <label>Message</label>
            <textarea 
              name="message" 
              rows="5"
              value={formData.message} 
              onChange={handleChange} 
              required 
            />

            <button type="submit" className="submit-contact-btn" disabled={status.type === 'loading'}>
              {status.type === 'loading' ? 'Sending...' : 'Send Message'}
            </button>
          </form>

          {/* Status Messages */}
          {status.message && (
            <div style={{ 
              marginTop: '15px', 
              padding: '10px', 
              borderRadius: '5px', 
              textAlign: 'center',
              color: status.type === 'error' ? '#721c24' : '#155724',
              backgroundColor: status.type === 'error' ? '#f8d7da' : '#d4edda',
              border: status.type === 'error' ? '1px solid #f5c6cb' : '1px solid #c3e6cb'
            }}>
              {status.message}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Contact;