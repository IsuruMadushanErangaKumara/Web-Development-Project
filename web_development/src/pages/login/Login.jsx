import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext'; // Import Global State
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { login, adminLogin } = useContext(ShopContext); 

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.email === "Salonglowin" && formData.password === "Glowin@2026") {
        adminLogin();
        navigate('/admin');
        return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        login(data.token, data.user);
        navigate('/'); 
      } else {
        console.error(data.error || "Invalid Email or Password");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };
  return (
    <div>
      <div className="container">
        <div className="form-box" id="login-form">
          <h2>Login</h2>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email or Username</label>
            <input
              type="text" // Changed from 'email' to 'text' to allow usernames
              id="email"
              placeholder="glowinsalon@gmail.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button type="submit" className="submit-btn" name="login">
              Login
            </button>

            <p className="switch-link">
              Don't have an account?{" "}
              <Link to="/register">Register</Link>
            </p>
            
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;