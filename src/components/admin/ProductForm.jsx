import React, { useState } from "react";
import { addProductApi } from "../../services/AllApi";

const ProductForm = () => {
  const [form, setForm] = useState({
    title: "",
    price: "",
    rating: "",
    category: "",
    image: "",
  });

  const [alert, setAlert] = useState({ show: false, msg: "", type: "" });

  const showAlert = (msg, type = "success") => {
    setAlert({ show: true, msg, type });
    setTimeout(() => setAlert({ show: false, msg: "", type: "" }), 3000);
  };

  const handleSubmit = async () => {
    const { title, price, rating, category, image } = form;

    if (!title || !price || !rating || !category || !image) {
      showAlert("Please fill all fields", "error");
      return;
    }

    try {
      const result = await addProductApi(form);

      if (result.status === 200) {
        showAlert("Product added successfully!", "success");

        setForm({
          title: "",
          price: "",
          rating: "",
          category: "",
          image: "",
        });
      }
    } catch (err) {
      showAlert("Failed to add product", "error");
    }
  };

  return (
    <>
      {/* Alert Popup */}
      {alert.show && (
        <div
          className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-xl shadow-lg text-white font-semibold transition ${
            alert.type === "success" ? "bg-blue-900" : "bg-red-600"
          }`}
        >
          {alert.msg}
        </div>
      )}

      <div className="w-full max-w-2xl mx-auto bg-white border border-yellow-300 rounded-2xl p-6 sm:p-8 shadow-xl mt-[120px]">

        {/* Heading */}
        <h2 className="text-2xl font-extrabold text-blue-900 mb-6 tracking-wide">
          Add New Product
        </h2>

        <div className="space-y-5">

          {/* Product Name */}
          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1">
              Product Name
            </label>
            <input
              type="text"
              placeholder="Enter product name"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1">
              Price
            </label>
            <input
              type="number"
              placeholder="Enter price"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
            />
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1">
              Rating
            </label>
            <select
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: e.target.value })}
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
            >
              <option value="">Select rating</option>
              <option value="1">1 ★</option>
              <option value="2">2 ★★</option>
              <option value="3">3 ★★★</option>
              <option value="4">4 ★★★★</option>
              <option value="5">5 ★★★★★</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
            >
              <option value="">Select category</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home</option>
              <option>Beauty</option>
              <option>Sports</option>
            </select>
          </div>

          {/* Image Path */}
          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1">
              Image URL
            </label>
            <input
              type="text"
              placeholder="https://example.com/product.jpg"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
            />
          </div>

          {/* Image Preview */}
          <div className="w-full bg-gray-100 border border-yellow-300 rounded-lg h-40 flex items-center justify-center shadow-inner">
            {form.image ? (
              <img
                src={form.image}
                alt="Preview"
                className="h-full object-cover rounded-lg"
              />
            ) : (
              <p className="text-gray-500">Image preview will appear here</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full py-3 bg-yellow-400 text-blue-900 text-lg font-bold rounded-lg hover:bg-yellow-300 transition shadow-lg"
          >
            Save Product
          </button>
        </div>
      </div>
    </>
  );
};

export default ProductForm;
