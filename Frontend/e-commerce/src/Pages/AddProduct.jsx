import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../Services/productService";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./AddProduct.css";

function AddProduct() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    productImage: "",
    productName: "",
    category: "",
    description: "",
    price: "",
    ratings: "",
    isFreeDelivery: true,
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login first to add a product!");
      navigate("/");
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Authentication token missing. Please login again.");
      return;
    }

    try {
      const formattedData = {
        ...formData,
        price: parseFloat(formData.price),
        ratings: parseFloat(formData.ratings),
      };

      await addProduct(formattedData, token);
      toast.success("Product Added Successfully!");
      setFormData({
        productImage: "",
        productName: "",
        category: "",
        description: "",
        price: "",
        ratings: "",
        isFreeDelivery: true,
      });
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.msg || "Product Add Failed");
    }
  };

  return (
    <div className="add-product-container">
      <h2>Add New Product 🛒</h2>
      <form onSubmit={handleSubmit} className="add-product-form">
        <input
          type="text"
          name="productImage"
          placeholder="Product Image URL"
          value={formData.productImage}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="productName"
          placeholder="Product Name"
          value={formData.productName}
          onChange={handleChange}
          required
        />
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="electronics">Electronics</option>
          <option value="clothing">Clothing</option>
          <option value="food">Food</option>
          <option value="books">Books</option>
          <option value="furniture">Furniture</option>
        </select>
        <textarea
          name="description"
          placeholder="Product Description"
          value={formData.description}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price (₹)"
          value={formData.price}
          onChange={handleChange}
          min="0"
          step="0.01"
          required
        />
        <input
          type="number"
          name="ratings"
          placeholder="Ratings (0-5)"
          value={formData.ratings}
          onChange={handleChange}
          min="0"
          max="5"
          step="0.1"
          required
        />
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="isFreeDelivery"
            checked={formData.isFreeDelivery}
            onChange={handleChange}
          />
          Free Delivery
        </label>
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

export default AddProduct;
