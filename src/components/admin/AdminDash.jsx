import React, { useState } from "react";
import { Link } from "react-router-dom";

const AdminDash = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* ---------------- MOBILE MENU BUTTON (ONLY WHEN CLOSED) ---------------- */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="lg:hidden p-3 fixed top-4 left-4 z-50 
          bg-blue-900 text-white font-semibold rounded-md shadow-md"
        >
          Menu
        </button>
      )}

      {/* ---------------- SIDEBAR ---------------- */}
      <div
        className={`fixed lg:static top-0 left-0 h-full w-64
          bg-blue-900 text-white p-6 pt-12 space-y-6
          transition-transform duration-300 z-40 shadow-xl
          transform ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0`}
      >

        {/* CLOSE BUTTON (ONLY MOBILE + WHEN OPEN) */}
        {open && (
          <button
            onClick={() => setOpen(false)}
            className="lg:hidden absolute top-4 right-4 bg-yellow-400 
            text-blue-900 font-bold px-3 py-1 rounded shadow-md"
          >
            X
          </button>
        )}

        <h2 className="text-2xl font-extrabold text-yellow-400">
          Admin Panel
        </h2>

        <nav className="space-y-2 text-sm font-medium">

          <Link
            to="/addproduct"
            className="block w-full py-2 px-3 rounded 
            hover:bg-yellow-400 hover:text-blue-900 transition"
          >
            ➕ Add Product
          </Link>

          <Link
            to="/adminproductable"
            className="block w-full py-2 px-3 rounded 
            hover:bg-yellow-400 hover:text-blue-900 transition"
          >
            📦 Product List
          </Link>

          <Link
            to="/adminorders"
            className="block w-full py-2 px-3 rounded 
            hover:bg-yellow-400 hover:text-blue-900 transition"
          >
            📑 Orders
          </Link>

          <Link
            to="/users"
            className="block w-full py-2 px-3 rounded 
            hover:bg-yellow-400 hover:text-blue-900 transition"
          >
            👤 Users
          </Link>

          <Link
            to="/"
            className="block w-full py-2 px-3 rounded 
            hover:bg-yellow-400 hover:text-blue-900 transition"
          >
            Exit
          </Link>

        </nav>
      </div>

      {/* ---------------- MAIN CONTENT ---------------- */}
      <div className="flex-1 p-6 mt-[120px] lg:mt-0">

        <h1 className="text-3xl font-extrabold text-blue-900 mb-8 tracking-wide">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

         <Link to={'/users'}> <div className="bg-white border border-gray-300 p-6 rounded-2xl 
          text-center shadow hover:shadow-xl transition">
            <h2 className="text-3xl font-extrabold text-blue-900">120</h2>
            <p className="text-gray-600">Users</p>
          </div>
          </Link>

        <Link to={'/adminproductable'}> <div className="bg-white border border-gray-300 p-6 rounded-2xl 
          text-center shadow hover:shadow-xl transition">
            <h2 className="text-3xl font-extrabold text-blue-900">80</h2>
            <p className="text-gray-600">Products</p>
          </div>
          </Link> 

         <Link to={'/adminorders'}><div className="bg-white border border-gray-300 p-6 rounded-2xl 
          text-center shadow hover:shadow-xl transition">
            <h2 className="text-3xl font-extrabold text-blue-900">45</h2>
            <p className="text-gray-600">Orders</p>
          </div>
          </Link> 

        </div>
      </div>
    </div>
  );
};

export default AdminDash;
