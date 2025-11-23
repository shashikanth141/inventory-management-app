import React, { useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api";

const ProductRow = ({ product, refreshProducts, openHistorySidebar }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedProduct, setEditedProduct] = useState(product);

  // Dynamic Status Logic
  const status = product.stock === 0 ? "Out of Stock" : "In Stock";
  const colorClass = product.stock === 0 ? "text-red-600" : "text-green-600";

  const handleSave = async () => {
    try {
      // PUT /api/products/:id (backend handles history tracking)
      await axios.put(`${API_BASE}/products/${product._id}`, {
        ...editedProduct,
        stock: parseInt(editedProduct.stock),
        // Provide source of the change for history tracking
        user_info: "Manual Inline Edit (Frontend)",
      });
      setIsEditing(false);
      refreshProducts();
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Failed to save changes. Check console for details.");
    }
  };

  const handleChange = (e) => {
    setEditedProduct({ ...editedProduct, [e.target.name]: e.target.value });
  };

  return (
    <tr className="border-b hover:bg-gray-50">
      {/* 1. Name */}
      <td className="p-3">
        {isEditing ? (
          <input
            type="text"
            name="name"
            value={editedProduct.name}
            onChange={handleChange}
            className="w-full border p-1"
          />
        ) : (
          editedProduct.name
        )}
      </td>
      {/* 2. Category (Responsive: Hidden on small screens) */}
      <td className="p-3 hidden md:table-cell">{editedProduct.category}</td>
      {/* 3. Stock */}
      <td className="p-3">
        {isEditing ? (
          <input
            type="number"
            name="stock"
            value={editedProduct.stock}
            onChange={handleChange}
            className="w-20 border p-1"
            min="0"
          />
        ) : (
          editedProduct.stock
        )}
      </td>
      {/* 4. Status (Responsive: Hidden on very small screens) */}
      <td className="p-3 hidden sm:table-cell">
        <span className={font - semibold`${colorClass}`}>{status}</span>
      </td>
      {/* 5. Actions */}
      <td className="p-3 flex space-x-2">
        {isEditing ? (
          <button
            onClick={handleSave}
            className="bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-600"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => openHistorySidebar(product._id, product.name)}
          className="bg-yellow-500 text-white px-2 py-1 rounded text-xs hover:bg-yellow-600"
        >
          History
        </button>
      </td>
        
    </tr>
  );
};

export default ProductRow;
