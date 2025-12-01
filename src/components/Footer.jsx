import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="w-full bg-blue-900 text-white pt-12 pb-6 mt-20">

      {/* ---------------- TOP FOOTER ---------------- */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-extrabold tracking-wide">
            Raynott<span className="text-yellow-400">Buy</span>
          </h2>
          <p className="text-sm mt-3 opacity-80">
            Your trusted international shopping destination for
            electronics, fashion, accessories, and more.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <a href="#" className="text-xl hover:text-yellow-400 transition">🌐</a>
            <a href="#" className="text-xl hover:text-yellow-400 transition">📘</a>
            <a href="#" className="text-xl hover:text-yellow-400 transition">🐦</a>
            <a href="#" className="text-xl hover:text-yellow-400 transition">📸</a>
          </div>
        </div>

        {/* SHOP LINKS */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-yellow-400">Shop</h3>
          <ul className="space-y-2 opacity-90">
            <li><Link className="hover:text-yellow-300 transition">Electronics</Link></li>
            <li><Link className="hover:text-yellow-300 transition">Fashion</Link></li>
            <li><Link className="hover:text-yellow-300 transition">Home & Living</Link></li>
            <li><Link className="hover:text-yellow-300 transition">Accessories</Link></li>
          </ul>
        </div>

        {/* CUSTOMER HELP */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-yellow-400">Customer Service</h3>
          <ul className="space-y-2 opacity-90">
            <li><Link to={'/myorders'} className="hover:text-yellow-300 transition">My Orders</Link></li>
            <li><Link to={'/returnpolicy'} className="hover:text-yellow-300 transition">Return Policy</Link></li>
            <li><Link  className="hover:text-yellow-300 transition">Payment & Refunds</Link></li>
            <li><Link className="hover:text-yellow-300 transition">Support</Link></li>
            <li><Link to={'/admin'} className="hover:text-yellow-300 transition">Admin</Link></li>
          </ul>
        </div>

        {/* ABOUT */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-yellow-400">About Us</h3>
          <ul className="space-y-2 opacity-90">
            <li><Link className="hover:text-yellow-300 transition">Our Story</Link></li>
            <li><Link className="hover:text-yellow-300 transition">Careers</Link></li>
            <li><Link className="hover:text-yellow-300 transition">Privacy Policy</Link></li>
            <li><Link className="hover:text-yellow-300 transition">Terms & Conditions</Link></li>
          </ul>
        </div>

      </div>

      {/* ---------------- BOTTOM FOOTER ---------------- */}
      <div className="border-t border-yellow-400 mt-10 pt-5">
        <p className="text-center text-sm opacity-80">
          © {new Date().getFullYear()} <span className="font-bold">RaynottBuy</span>. 
          All rights reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;
