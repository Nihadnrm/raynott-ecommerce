import React from "react";
import { Link } from "react-router-dom";

const Success = () => {
  return (
    <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center px-6 py-12 page-animation">
      
      <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-200 max-w-md w-full text-center">
        
        {/* CHECK ICON */}
        <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-6 shadow">
          <span className="text-green-600 text-5xl">✓</span>
        </div>

        {/* SUCCESS MESSAGE */}
        <h1 className="text-3xl font-extrabold text-blue-900 mb-2">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-700 text-sm mb-6">
          Thank you for shopping with <span className="font-bold">RaynottBuy</span>.
          Your order has been confirmed and will be delivered shortly.
        </p>

      

        {/* BUTTON */}
        <Link
          to="/products"
          className="block w-full py-3 bg-yellow-400 text-blue-900 font-bold rounded-lg shadow-md hover:bg-yellow-300 transition"
        >
          Continue Shopping
        </Link>
      </div>

    </div>
  );
};

export default Success;
