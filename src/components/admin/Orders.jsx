import React, { useEffect, useState } from "react";
import { getAllOrderApi } from "../../services/AllApi";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch All Orders
  const fetchOrders = async () => {
    try {
      const result = await getAllOrderApi();
      if (result.status === 200) {
        setOrders(result.data);
      }
    } catch (err) {
      console.log("Failed to fetch orders:", err);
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

  return (
    <div className="w-full px-6 py-12  bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-extrabold text-blue-900 mb-6">
        Orders Management
      </h1>

      {/* Loading */}
      {loading && (
        <p className="text-center text-gray-600 text-lg">Loading orders...</p>
      )}

      {/* Empty */}
      {!loading && orders.length === 0 && (
        <p className="text-center text-gray-600 text-lg">No orders found.</p>
      )}

      {/* TABLE */}
      {!loading && orders.length > 0 && (
        <div className="overflow-x-auto shadow-xl rounded-xl border border-gray-300 bg-white">
          <table className="w-full text-sm text-left min-w-[900px]">

            {/* HEADER */}
            <thead className="bg-blue-900 text-white">
              <tr>
                <th className="p-4">Image</th>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Total</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>

            {/* BODY */}
            <tbody>
              {orders.map((order, i) => (
                <tr key={i} className="border-b hover:bg-yellow-50 transition">

                  {/* ⭐ PRODUCT IMAGE — NOW RESPONSIVE */}
                  <td className="p-4">
                    <div className="w-14 h-14 bg-gray-200 rounded-md overflow-hidden flex items-center justify-center">
                      <img
                        src={order?.productId?.image}
                        alt=""
                        className="max-w-full max-h-full object-contain p-1"
                      />
                    </div>
                  </td>

                  {/* ORDER ID */}
                  <td className="p-4 font-bold text-blue-900">
                    #{order._id.slice(-6)}
                  </td>

                  {/* CUSTOMER */}
                  <td className="p-4">
                    <span className="font-semibold">{order.customerName}</span>
                    <p className="text-xs text-gray-500">{order.address}</p>
                  </td>

                  {/* PHONE */}
                  <td className="p-4">{order.phone}</td>

                  {/* TOTAL */}
                  <td className="p-4 font-semibold text-blue-700">
                    ₹{order.totalPrice}
                  </td>

                  {/* PAYMENT */}
                  <td className="p-4">{order.payment || "Cash on Delivery"}</td>

                  {/* STATUS */}
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                        order.status || "Pending"
                      )}`}
                    >
                      {order.status || "Pending"}
                    </span>
                  </td>

                  {/* ACTION */}
                  <td className="p-4 text-center">
                    <button className="px-4 py-2 bg-green-600 text-white text-xs rounded-md hover:bg-green-700 transition shadow-sm">
                      Mark Delivered
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
};

export default Orders;
