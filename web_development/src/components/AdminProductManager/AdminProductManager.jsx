import React, { useState, useEffect, useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import './AdminProductManager.css';

const INITIAL_PRODUCTS = [
  { id: 1, name: "Striped Flutter Sleeve Top", category: "women", old_price: 1200, new_price: 850, image: "p1_product.png" },
  { id: 2, name: "Men's Bomber Jacket", category: "men", old_price: 5000, new_price: 4500, image: "p2_product.png" },
  { id: 3, name: "Kid's Teddy Bear", category: "kid", old_price: 1500, new_price: 1200, image: "p3_product.png" },
];

const CATEGORIES = ["women", "men", "kid", "electronics", "cosmetics"];

const AdminProductManager = () => {
  const { showModal } = useContext(ShopContext);
  const [allProducts, setAllProducts] = useState(INITIAL_PRODUCTS);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const [productDetails, setProductDetails] = useState({
    name: "",
    image: "",
    category: "women",
    new_price: "",
    old_price: ""
  });

  const changeHandler = (e) => {
    setProductDetails({ ...productDetails, [e.target.name]: e.target.value });
  };

  const addProduct = () => {
    if (!productDetails.name || !productDetails.new_price) {
        if (showModal) {
            showModal("Please fill in required fields", "Error");
        } else {
            alert("Please fill in required fields");
        }
        return;
    }

    const newId = allProducts.length > 0 ? allProducts[allProducts.length - 1].id + 1 : 1;
    
    const newProduct = {
        id: newId,
        ...productDetails,
        new_price: Number(productDetails.new_price),
        old_price: Number(productDetails.old_price)
    };

    setAllProducts([...allProducts, newProduct]);
    resetForm();
    
    // FIX: Correctly call showModal on success
    if (showModal) showModal("Product Added!", "Success");
  };

  const handleEditClick = (product) => {
    setProductDetails({
        name: product.name,
        image: product.image,
        category: product.category,
        new_price: product.new_price,
        old_price: product.old_price
    });
    setEditId(product.id);
    setIsEditing(true);
  };

  const updateProduct = () => {
    const updatedProducts = allProducts.map((prod) => {
        if (prod.id === editId) {
            return { ...prod, ...productDetails };
        }
        return prod;
    });

    setAllProducts(updatedProducts);
    resetForm();
    showModal("Product Updated!", "Success");
  };

  const removeProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
        const filteredProducts = allProducts.filter(prod => prod.id !== id);
        setAllProducts(filteredProducts);
    }
  };

  const resetForm = () => {
    setProductDetails({
        name: "",
        image: "",
        category: "women",
        new_price: "",
        old_price: ""
    });
    setIsEditing(false);
    setEditId(null);
  };

  // --- RENDER ---
  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Product Management</h1>
        {!isEditing && (
            <button className="add-btn-main" onClick={() => setIsEditing(true)}>+ Add New Product</button>
        )}
      </div>

      <div className="admin-content">
        {/* VIEW 1: FORM (ADD / EDIT) */}
        {isEditing ? (
            <div className="product-form-container">
                <h2>{editId ? "Edit Product" : "Add Product"}</h2>
                
                <div className="form-group">
                    <label>Product Title</label>
                    <input value={productDetails.name} onChange={changeHandler} type="text" name="name" placeholder="Type here" />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Price (LKR)</label>
                        <input value={productDetails.old_price} onChange={changeHandler} type="number" name="old_price" placeholder="Old Price" />
                    </div>
                    <div className="form-group">
                        <label>Offer Price (LKR)</label>
                        <input value={productDetails.new_price} onChange={changeHandler} type="number" name="new_price" placeholder="New Price" />
                    </div>
                </div>

                <div className="form-group">
                    <label>Product Category</label>
                    {/* DROPDOWN LOGIC HERE */}
                    <select value={productDetails.category} onChange={changeHandler} name="category" className="add-product-selector">
                        {CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Image URL / Filename</label>
                    <input value={productDetails.image} onChange={changeHandler} type="text" name="image" placeholder="e.g., p1_product.png" />
                </div>

                <div className="form-actions">
                    <button className="add-btn" onClick={editId ? updateProduct : addProduct}>
                        {editId ? "Update Product" : "Add Product"}
                    </button>
                    <button className="cancel-btn" onClick={resetForm}>Cancel</button>
                </div>
            </div>
        ) : (
        /* VIEW 2: LIST TABLE */
            <div className="list-product-container">
                <div className="listproduct-format-main">
                    <p>Image</p>
                    <p>Title</p>
                    <p>Old Price</p>
                    <p>New Price</p>
                    <p>Category</p>
                    <p>Actions</p>
                </div>
                <hr />
                {allProducts.length === 0 ? <p className="no-data">No Products Found.</p> : null}
                
                {allProducts.map((product) => (
                    <div key={product.id} className="listproduct-format-main listproduct-format">
                        <img src={product.image || 'https://via.placeholder.com/50'} alt="" className="listproduct-product-icon" />
                        <p>{product.name}</p>
                        <p>${product.old_price}</p>
                        <p>${product.new_price}</p>
                        <p className="category-tag">{product.category}</p>
                        <div className="action-buttons">
                            <button onClick={() => handleEditClick(product)} className="edit-btn">Edit</button>
                            <button onClick={() => removeProduct(product.id)} className="remove-btn">X</button>
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default AdminProductManager;