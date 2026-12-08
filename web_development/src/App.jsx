import React, { useContext } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ShopContext } from './context/ShopContext';
import Navbar from './components/navbar/Navbar';
import Modal from './components/Modal/Modal';
import './index.css';

import Home from './pages/home/Home'
import Products from './pages/product/Products' 
import About from './pages/about/About'
import Contact from './pages/contact/Contact'
import Services from './pages/services/Services'
import Login from './pages/login/Login'
import Register from './pages/register/Register'
import Checkout from './pages/checkout/Checkout';
import Payment_gateway from './pages/payment_gateway/Payment_gateway' 
import Cart from './pages/cart/Cart'; 
import Profile from './pages/profile/Profile';
import Orders from './pages/orders/Orders';
import AdminPanel from './pages/admin/AdminPanel';
import AdminProductManager from './components/AdminProductManager/AdminProductManager'; 
import Footer from './components/footer/Footer'

const App = () => {
  const { modal, closeModal } = useContext(ShopContext);

  return (
    <>
      <Modal 
        isOpen={modal.isOpen} 
        message={modal.message} 
        title={modal.title}
        onClose={closeModal}
      />
      <Navbar/>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/payment" element={<Payment_gateway />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/admin/products" element={<AdminProductManager />} />
      </Routes>
    
      <Footer/>
    </>
  ); 
}

export default App;