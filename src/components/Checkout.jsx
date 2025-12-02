import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { placeOrderApi } from "../services/AllApi";
import { convertPrice } from "../components/Navbar";

const Checkout = () => {
  const { state } = useLocation();
  const product = state?.product;
  const navigate = useNavigate();

  if (!product) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-gray-100 page-animation">
        <h1 className="text-xl font-bold text-red-600">
          No product selected for checkout!
        </h1>
      </div>
    );
  }

  const [qty, setQty] = useState(1);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "cod",
  });

  const [loading, setLoading] = useState(false);

  // ⭐ POPUP MESSAGE STATE
  const [popupMsg, setPopupMsg] = useState("");
  const [popupType, setPopupType] = useState("");

  const showPopup = (msg, type) => {
    setPopupMsg(msg);
    setPopupType(type);
    setTimeout(() => setPopupMsg(""), 2000);
  };

  const shipping = 50;
  const subtotal = product.price * qty;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ---------------- PLACE ORDER ---------------- //
  const handleOrder = async () => {
    const token = sessionStorage.getItem("token");

    // ⛔ LOGIN FIRST POPUP
    if (!token) {
      showPopup("Login first to place order", "error");
      return;
    }

    if (!form.name || !form.phone || !form.address) {
      showPopup("Please fill all fields!", "error");
      return;
    }

    const orderData = {
      productId: product._id,
      qty,
      customerName: form.name,
      phone: form.phone,
      address: form.address,
    };

    try {
      setLoading(true);
      const result = await placeOrderApi(orderData);

      if (result.status === 200) {
        showPopup("Order Placed Successfully!", "success");

        // Navigate after popup disappears
        setTimeout(() => {
          navigate("/success", { state: { order: result.data } });
        }, 1200);
      } else {
        showPopup("Failed to place order", "error");
      }
    } catch (error) {
      console.log(error);
      showPopup("Something went wrong!", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-gray-100 px-6 py-12 min-h-screen">

      {/* ⭐ POPUP MESSAGE */}
      {popupMsg && (
        <div
          className={`fixed top-24 left-1/2 -translate-x-1/2 px-5 py-3 rounded-lg shadow-lg text-white text-sm font-semibold z-50
            ${popupType === "error" ? "bg-red-500" : "bg-green-600"}`}
        >
          {popupMsg}
        </div>
      )}

      <h1 className="text-3xl font-extrabold text-blue-900 mb-10 text-center">
        Checkout
      </h1>

      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-10">

        {/* ---------------- CUSTOMER DETAILS FORM ---------------- */}
        <div className="w-full lg:w-2/3 bg-white shadow-md border border-gray-300 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-blue-900 mb-6">
            Shipping Information
          </h2>

          {/* Name */}
          <div className="mb-4">
            <label className="block font-semibold text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
              placeholder="Enter your name"
            />
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label className="block font-semibold text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
              placeholder="+91 9876543210"
            />
          </div>

          {/* Address */}
          <div className="mb-4">
            <label className="block font-semibold text-gray-700 mb-1">
              Address
            </label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              rows="3"
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
              placeholder="House No, Street, City, Country"
            ></textarea>
          </div>

          {/* Payment */}
          <div className="mt-6">
            <h2 className="text-xl font-bold text-blue-900 mb-3">
              Payment Method
            </h2>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={form.payment === "cod"}
                onChange={handleChange}
              />
              <span className="text-gray-800 font-medium">Cash on Delivery</span>
            </label>
          </div>
        </div>

        {/* ---------------- ORDER SUMMARY ---------------- */}
        <div className="w-full lg:w-1/3 h-fit bg-white shadow-md border border-gray-300 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-blue-900 mb-6">
            Order Summary
          </h2>

          {/* PRODUCT CARD */}
          <div className="flex items-center gap-4 bg-gray-50 border border-gray-200 rounded-xl p-3 mb-5">
            <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1">
              <p className="font-bold text-gray-800">{product.title}</p>

              {/* Qty */}
              <div className="flex items-center gap-3 mt-2">
                <button
                  onClick={() => qty > 1 && setQty(qty - 1)}
                  className="w-7 h-7 bg-gray-300 rounded-full flex items-center justify-center text-lg font-bold hover:bg-gray-400"
                >
                  -
                </button>

                <span className="text-lg font-semibold text-gray-800">
                  {qty}
                </span>

                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-7 h-7 bg-gray-300 rounded-full flex items-center justify-center text-lg font-bold hover:bg-gray-400"
                >
                  +
                </button>
              </div>

              <p className="font-semibold text-blue-700 text-sm mt-1">
                {convertPrice(product.price)} each
              </p>
            </div>
          </div>

          {/* PRICE DETAILS */}
          <div className="flex justify-between mb-3">
            <p className="font-medium text-gray-700">Subtotal:</p>
            <p className="font-semibold text-blue-700">
              {convertPrice(subtotal)}
            </p>
          </div>

          <div className="flex justify-between mb-3">
            <p className="font-medium text-gray-700">Shipping:</p>
            <p className="font-semibold text-gray-800">
              {convertPrice(shipping)}
            </p>
          </div>

          <div className="w-full h-px bg-gray-300 my-4"></div>

          <div className="flex justify-between mb-6">
            <p className="font-bold text-lg text-gray-900">Total:</p>
            <p className="font-bold text-lg text-blue-900">
              {convertPrice(total)}
            </p>
          </div>

          {/* PLACE ORDER BUTTON */}
          <button
            onClick={handleOrder}
            disabled={loading}
            className="w-full py-3 bg-yellow-400 text-blue-900 text-lg font-bold rounded-lg hover:bg-yellow-300 transition shadow-md"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
