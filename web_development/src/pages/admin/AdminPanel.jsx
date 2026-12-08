import React, { useState, useEffect, useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import { useNavigate } from 'react-router-dom';
import './AdminPanel.css';

const PRODUCT_CATEGORIES = [
  "Hair Care",
  "Skin Care",
  "Makeup & Cosmetics",
  "Nail Care",
  "Body Care",
  "Fragrances",
  "Men's Grooming",
  "Tools & Accessories",
  "Gift Sets"
];

const AdminPanel = () => {
  const { isAdmin, adminLogout, showModal } = useContext(ShopContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');

  useEffect(() => {
    if (!isAdmin) navigate('/login');
  }, [isAdmin, navigate]);

  const [products, setProducts] = useState([]);
  const [services, setServices] = useState([]);
  const [orders, setOrders] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);

  const [newProduct, setNewProduct] = useState({ 
      name: '', 
      price: '', 
      category: PRODUCT_CATEGORIES[0], 
      brand: '', 
      image: '' 
  });
  
  const [newService, setNewService] = useState({ name: '', price: '', stylist: '', image: '' });

  const fetchData = async () => {
    try {
        const prodRes = await fetch('http://localhost:5000/api/products');
        setProducts(await prodRes.json());

        const servRes = await fetch('http://localhost:5000/api/services');
        setServices(await servRes.json());

        const ordRes = await fetch('http://localhost:5000/api/all-orders');
        setOrders(await ordRes.json());

        const bookRes = await fetch('http://localhost:5000/api/all-bookings');
        setBookings(await bookRes.json());

        const userRes = await fetch('http://localhost:5000/api/users');
        setUsers(await userRes.json());
    } catch (err) { console.error("Admin Fetch Error", err); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleAddProduct = async (e) => {
      e.preventDefault();
      await fetch('http://localhost:5000/api/products', {
          method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(newProduct)
      });
      showModal("Product Added", "Success");
      setNewProduct({ name: '', price: '', category: PRODUCT_CATEGORIES[0], brand: '', image: '' });
      fetchData();
  };

  const handleDeleteProduct = async (id) => {
      if(window.confirm("Delete this product?")) {
          await fetch(`http://localhost:5000/api/products/${id}`, { method: 'DELETE' });
          fetchData();
      }
  };

  const handleAddService = async (e) => {
      e.preventDefault();
      await fetch('http://localhost:5000/api/services', {
          method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(newService)
      });
      showModal("Service Added", "Success");
      setNewService({ name: '', price: '', stylist: '', image: '' });
      fetchData();
  };

  const handleDeleteService = async (id) => {
      if(window.confirm("Delete this service?")) {
          await fetch(`http://localhost:5000/api/services/${id}`, { method: 'DELETE' });
          fetchData();
      }
  };

  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2>Admin Panel</h2>
        <button onClick={() => setActiveTab('orders')} className={activeTab==='orders'?'active':''}>Orders</button>
        <button onClick={() => setActiveTab('bookings')} className={activeTab==='bookings'?'active':''}>Bookings</button>
        <button onClick={() => setActiveTab('products')} className={activeTab==='products'?'active':''}>Manage Products</button>
        <button onClick={() => setActiveTab('services')} className={activeTab==='services'?'active':''}>Manage Services</button>
        <button onClick={() => setActiveTab('users')} className={activeTab==='users'?'active':''}>Customers</button>
        <button onClick={adminLogout} className="logout-btn">Logout</button>
      </aside>

      <main className="admin-content">
        {activeTab === 'orders' && (
            <div>
                <h1>Manage Orders</h1>
                <table className="admin-table">
                    <thead><tr><th>ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
                    <tbody>
                        {orders.map(o => (
                            <tr key={o._id}>
                                <td>{o.orderId}</td><td>{o.name}</td><td>{o.items}</td><td>{o.amount}</td>
                                <td><span className="status paid">{o.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}

        {activeTab === 'bookings' && (
            <div>
                <h1>Manage Bookings</h1>
                <table className="admin-table">
                    <thead><tr><th>ID</th><th>Customer</th><th>Service</th><th>Date</th><th>Time</th></tr></thead>
                    <tbody>
                        {bookings.map(b => (
                            <tr key={b._id}>
                                <td>{b.bookingId}</td><td>{b.customerName}</td><td>{b.service}</td><td>{b.date}</td><td>{b.time}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}

        {/* --- PRODUCTS TAB --- */}
        {activeTab === 'products' && (
            <div>
                <h1>Manage Products</h1>
                <div className="add-form">
                    <h3>Add New Product</h3>
                    <form onSubmit={handleAddProduct}>
                        <input 
                            placeholder="Name" 
                            value={newProduct.name} 
                            onChange={e=>setNewProduct({...newProduct, name:e.target.value})} 
                            required 
                        />
                        <input 
                            placeholder="Price" 
                            type="number" 
                            value={newProduct.price} 
                            onChange={e=>setNewProduct({...newProduct, price:e.target.value})} 
                            required 
                        />
                        <input 
                            placeholder="Image Filename (e.g. shampoo.jpg)" 
                            value={newProduct.image} 
                            onChange={e=>setNewProduct({...newProduct, image:e.target.value})} 
                            required 
                        />
                        
                        {/* 3. NEW DROPDOWN MENU */}
                        <select 
                            value={newProduct.category} 
                            onChange={e => setNewProduct({...newProduct, category:e.target.value})}
                            required
                            style={{ padding: '10px', margin: '10px 0', width: '100%', border: '1px solid #ddd', borderRadius: '4px' }}
                        >
                            {PRODUCT_CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>

                        <button type="submit">Add Product</button>
                    </form>
                </div>
                <div className="item-list">
                    {products.map(p => (
                        <div key={p._id} className="admin-item-card">
                            <p><strong>{p.name}</strong> - {p.category} - LKR {p.price}</p>
                            <button className="delete-btn" onClick={() => handleDeleteProduct(p._id)}>Delete</button>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* --- SERVICES TAB --- */}
        {activeTab === 'services' && (
            <div>
                <h1>Manage Services</h1>
                <div className="add-form">
                    <h3>Add New Service</h3>
                    <form onSubmit={handleAddService}>
                        <input placeholder="Service Name" value={newService.name} onChange={e=>setNewService({...newService, name:e.target.value})} required />
                        <input placeholder="Price" type="number" value={newService.price} onChange={e=>setNewService({...newService, price:e.target.value})} required />
                        <input placeholder="Stylist Name" value={newService.stylist} onChange={e=>setNewService({...newService, stylist:e.target.value})} />
                        <button type="submit">Add Service</button>
                    </form>
                </div>
                <div className="item-list">
                    {services.map(s => (
                        <div key={s._id} className="admin-item-card">
                            <p><strong>{s.name}</strong> ({s.stylist}) - LKR {s.price}</p>
                            <button className="delete-btn" onClick={() => handleDeleteService(s._id)}>Delete</button>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* --- USERS TAB --- */}
        {activeTab === 'users' && (
            <div>
                <h1>Registered Customers</h1>
                <table className="admin-table">
                    <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th></tr></thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u._id}>
                                <td>{u.name}</td><td>{u.email}</td><td>{u.phone}</td><td>{new Date(u.date).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}
      </main>
    </div>
  );
};

export default AdminPanel;