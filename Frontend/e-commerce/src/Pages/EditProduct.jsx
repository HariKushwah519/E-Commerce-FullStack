import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById, updateProduct } from "../Services/productService";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./EditProduct.css";

const EditProduct = () => {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    productName: "",
    category: "",
    description: "",
    price: "",
    ratings: "",
    productImage: "",
    isFreeDelivery: false,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await getProductById(productId);
      setProduct(res.productData.product || {});
      console.log(res);
      
    } catch (error) {
      toast.error(
        error.response?.productData?.msg || "Failed to load product details"
      );
    }
  };

  const validate = () => {
    const newErrors = {};
    const { productName, category, description, price, ratings, productImage } =
      productData;

    if (!productName.trim()) newErrors.productName = "Product name is required";

    const validCategories = [
      "electronics",
      "clothing",
      "food",
      "books",
      "furniture",
    ];
    if (!category.trim()) {
      newErrors.category = "Category is required";
    } else if (!validCategories.includes(category.trim().toLowerCase())) {
      newErrors.category = "Invalid category";
    }

    if (!description.trim()) newErrors.description = "Description is required";

    if (!productImage.trim() || !isValidURL(productImage))
      newErrors.productImage = "Valid image URL is required (jpg, png, webp)";

    if (!price || Number(price) < 1)
      newErrors.price = "Price must be a number ≥ 1";

    if (ratings === "" || Number(ratings) < 0 || Number(ratings) > 5) {
      newErrors.ratings = "Ratings must be between 0 and 5";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidURL = (url) => {
    const pattern = /^https?:\/\/.*\.(png|jpg|jpeg|gif|webp)$/i;
    return pattern.test(url);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const res = await updateProduct(productId, {
        updateProduct,
        // category: product.category.trim().toLowerCase(),
      });
      toast.success(res.data.msg || "Product updated successfully");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to update product");
    }
  };

  return (
    <div className="edit-product-container">
      <h2>Edit Product</h2>
      <form onSubmit={handleSubmit} className="edit-product-form">
        <input
          type="text"
          name="productImage"
          placeholder="Product Image URL"
          value={product.productImage}
          onChange={handleChange}
          required
        />
        {errors.productImage && (
          <span className="error">{errors.productImage}</span>
        )}

        <input
          type="text"
          name="productName"
          placeholder="Product Name"
          value={product.productName}
          onChange={handleChange}
          required
        />
        {errors.productName && (
          <span className="error">{errors.productName}</span>
        )}

        <select
          name="category"
          value={product.category}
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
        {errors.category && <span className="error">{errors.category}</span>}

        <textarea
          name="description"
          placeholder="Product Description"
          value={product.description}
          onChange={handleChange}
          required
        />
        {errors.description && (
          <span className="error">{errors.description}</span>
        )}

        <input
          type="number"
          name="price"
          placeholder="Price (₹)"
          value={product.price}
          onChange={handleChange}
          min="1"
          step="0.01"
          required
        />
        {errors.price && <span className="error">{errors.price}</span>}

        <input
          type="number"
          name="ratings"
          placeholder="Ratings (0–5)"
          value={product.ratings}
          onChange={handleChange}
          min="0"
          max="5"
          step="0.1"
          required
        />
        {errors.ratings && <span className="error">{errors.ratings}</span>}

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="isFreeDelivery"
            checked={product.isFreeDelivery}
            onChange={handleChange}
          />
          Free Delivery
        </label>

        <button type="submit" className="save-btn">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
