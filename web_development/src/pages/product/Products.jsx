import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = useNavigate();
  const { addToCart, cartItems } = useContext(ShopContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/products');
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const getCategorizedProducts = () => {
    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase();
      const filtered = products.filter(p => 
        p.name.toLowerCase().includes(search) || 
        p.brand?.toLowerCase().includes(search)
      );
      return { "Search Results": filtered };
    }

    const groups = {
      "Hair Products": products.filter(p => p.category === "Hair" || p.category === "Hair Care"),
      "Skin Products": products.filter(p => p.category === "Skin" || p.category === "Skin Care"),
      "Nail Products": products.filter(p => p.category === "Nail" || p.category === "Nail Care"),
      "Cosmetics": products.filter(p => p.category === "Makeup" || p.category === "Cosmetics"),
      "Other": products.filter(p => !["Hair", "Hair Care", "Skin", "Skin Care", "Nail", "Nail Care", "Makeup", "Cosmetics"].includes(p.category))
    };

    Object.keys(groups).forEach(key => {
      if (groups[key].length === 0) delete groups[key];
    });

    return groups;
  };

  const productSections = getCategorizedProducts();

  if (loading) return <div className="product-page" style={{padding:'50px', textAlign:'center'}}><h2>Loading Products...</h2></div>;

  return (
    <div className="product-page">
      
      {/* Search & Cart Bar */}
      <section className="product-tools-bar">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search for hair, skin, or nail products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="cart-icon-wrapper" onClick={() => navigate('/cart')}>
             <img src="/cart-icon.png" alt="Cart" /> 
             <span className="cart-count-bubble">{cartItems.length}</span>
        </div>
      </section>

      {/* Categories */}
      <div className="all-sections-container">
        {Object.keys(productSections).map((categoryName) => (
          <div key={categoryName} className="category-section">
            
            {/* 1. Category Title */}
            <h2 className="section-title">{categoryName}</h2>
            
            {/* 2. HORIZONTAL SCROLL ROW */}
            <div className="products-row">
              {productSections[categoryName].map((product) => (
                <div key={product._id} className="product-card">
                  <div className="image-wrapper">
                     <img 
                        src={product.image.startsWith('http') ? product.image : `/${product.image}`} 
                        alt={product.name}
                        onError={(e) => {e.target.src = "/placeholder.jpg"}}
                     />
                  </div>
                  
                  <div className="product-info">
                    <div className="product-cat-label">{product.category}</div>
                    <h3 className="product-name">{product.name}</h3>
                    <div className="brand-name">{product.brand}</div>
                    <div className="price">LKR {product.price.toLocaleString()}</div>
                    
                    <button 
                        className="buy-btn" 
                        onClick={() => addToCart({
                            id: product._id,
                            name: product.name,
                            price: product.price,
                            image: product.image
                        })}
                    >
                        BUY
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Optional Divider Line */}
            <hr className="section-divider" />
          </div>
        ))}

        {Object.keys(productSections).length === 0 && (
            <div className="no-results">
                <h3>No products found.</h3>
            </div>
        )}
      </div>
    </div>
  );
};

export default Products;