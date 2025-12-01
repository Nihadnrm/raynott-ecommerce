import React, { useEffect, useState } from "react";
import { getUserOrderApi, deleteOrderApi } from "../services/AllApi";
import { convertPrice } from "../components/Navbar";


const MyOrders = () => {

  const [update, setUpdate] = useState(0);

useEffect(() => {
  const handler = () => setUpdate((prev) => prev + 1);
  window.addEventListener("countryChanged", handler);

  return () => window.removeEventListener("countryChanged", handler);
}, []);



  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Orders
  const fetchOrders = async () => {
    try {
      const response = await getUserOrderApi();

      if (response.status === 200) {
        setOrders(response.data);
      }
    } catch (err) {
      console.log("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700 border-green-300";
      case "Shipped":
        return "bg-blue-100 text-blue-700 border-blue-300";
      default:
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // DELETE ORDER
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;

    try {
      const res = await deleteOrderApi(id);

      if (res.status === 200) {
        alert("Order Cancelled Successfully!");
        fetchOrders();
      } else {
        alert("Failed to cancel order");
      }
    } catch (err) {
      console.log(err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="mt-[120px] w-full px-6 py-12 bg-gray-100 min-h-screen page-animation">
      <h1 className="text-3xl font-extrabold text-blue-900 mb-10">
        My Orders
      </h1>

      {loading && (
        <p className="text-center text-gray-600 text-lg">Loading your orders...</p>
      )}

      {!loading && orders.length === 0 && (
        <p className="text-center text-gray-600 text-lg">
          You have no orders yet.
        </p>
      )}

      <div className="space-y-6">
        {orders.map((order, i) => (
          <div
            key={i}
            className="bg-white p-5 rounded-2xl shadow-md border border-gray-200 flex flex-col md:flex-row gap-5 hover:shadow-xl transition"
          >
            {/* ⭐ RESPONSIVE IMAGE FIX */}
            <div className="w-full md:w-32 h-32 bg-gray-200 rounded-xl overflow-hidden flex items-center justify-center">
              <img
                src={order?.productId?.image}
                alt="product"
                className="w-full h-full object-contain p-1"
              />
            </div>

            {/* DETAILS */}
            <div className="flex-1">
              <p className="text-sm text-gray-500 mb-1">Order ID</p>
              <h3 className="font-bold text-blue-900 text-lg">{order._id}</h3>

              <p className="text-sm text-gray-500 mt-3">Product</p>
              <p className="font-semibold text-gray-800">
                {order?.productId?.title}
              </p>

              <p className="text-sm text-gray-500 mt-3">Order Date</p>
              <p className="font-semibold">{formatDate(order.createdAt)}</p>

              <p className="text-sm text-gray-500 mt-3">Total Amount</p>
              <p className="font-bold text-blue-700 text-lg">{convertPrice(order.totalPrice)}</p>
            </div>

            {/* STATUS + CANCEL BUTTON */}
            <div className="flex flex-col justify-between md:items-end">
              <span
                className={`px-4 py-1 rounded-full text-sm font-semibold border 
                ${getStatusColor(order.status || "Pending")}`}
              >
                {order.status || "Pending"}
              </span>

              <button
                onClick={() => handleDelete(order._id)}
                className="mt-4 md:mt-0 py-2 px-5 bg-red-400 text-white font-bold rounded-lg hover:bg-red-500 transition shadow-md"
              >
                Cancel Order
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;
