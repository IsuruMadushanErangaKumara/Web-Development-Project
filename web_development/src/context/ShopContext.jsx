import React, { createContext, useState } from "react";

export const ShopContext = createContext(null);

export const ShopContextProvider = (props) => {
  const [modal, setModal] = useState({ isOpen: false, message: '', title: 'Message' });

  const showModal = (message, title = 'Message') => {
    setModal({ isOpen: true, message, title });
  };

  const closeModal = () => {
    setModal({ isOpen: false, message: '', title: 'Message' });
  };

  const [token, setToken] = useState(localStorage.getItem('auth-token') || "");
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user-data')) || null);

  const login = (authToken, userData) => {
    setToken(authToken);
    setUser(userData);
    localStorage.setItem('auth-token', authToken);
    localStorage.setItem('user-data', JSON.stringify(userData));
  };

  const logout = () => {
    setToken("");
    setUser(null);
    localStorage.removeItem('auth-token');
    localStorage.removeItem('user-data');
    window.location.replace('/');
  };

  const [isAdmin, setIsAdmin] = useState(localStorage.getItem('is-admin') === 'true');

  const adminLogin = () => {
    setIsAdmin(true);
    localStorage.setItem('is-admin', 'true');
  };

  const adminLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('is-admin');
    window.location.replace('/login');
  };

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
    showModal(`${product.name} added to cart!`, 'Success');
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, amount) => {
    setCartItems((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          const newQuantity = item.quantity + amount;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      });
    });
  };

  const getTotalCartAmount = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const contextValue = { 
    modal, showModal, closeModal,
    cartItems, addToCart, removeFromCart, updateQuantity, getTotalCartAmount, clearCart,
    token, user, login, logout,
    isAdmin, adminLogin, adminLogout
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};