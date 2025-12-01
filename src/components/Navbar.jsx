import React, { useState, useEffect } from "react"; 
import { Link, useNavigate } from "react-router-dom";

export const convertPrice = (price) => {
  const selected = sessionStorage.getItem("country") || "India";

  const currency = {
    India: { symbol: "₹", rate: 1 },
    "United States": { symbol: "$", rate: 0.012 },
    UAE: { symbol: "AED ", rate: 0.044 },
  };

  const { symbol, rate } = currency[selected];
  const converted = (price * rate).toFixed(2);

  return `${symbol}${converted}`;
};

const Navbar = () => {

  const [open, setOpen] = useState(false);
  const [country, setCountry] = useState("India");
  const [alert, setAlert] = useState("");
  const [search, setSearch] = useState("");

  const [user, setUser] = useState(null);
  const nav = useNavigate();

  const countries = ["India", "United States", "UAE"];

  // ✔ Restore saved country
  useEffect(() => {
    const savedCountry = sessionStorage.getItem("country");
    if (savedCountry) {
      setCountry(savedCountry);
    }

    const data = sessionStorage.getItem("userData");
    if (data) {
      setUser(JSON.parse(data));
    }
  }, []);

  const handleLogout = () => {
    sessionStorage.clear();
    setUser(null);
    nav("/auth");
  };

  const handleCartClick = () => {
    if (!user) {
      setAlert("Please login first!");
      setTimeout(() => setAlert(""), 2500);
      return;
    }
    nav("/cart");
  };

  // ⭐ SEARCH HANDLER
  const handleSearch = (e) => {
    if (e.key === "Enter" && search.trim() !== "") {
      nav("/products", { state: { searchKeyword: search.trim() } });
      setSearch("");
    }
  };

  return (
    <>
      {alert && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 
          bg-red-600 text-white px-6 py-3 rounded-xl shadow-lg font-semibold z-[200]
          animate-bounce"
        >
          {alert}
        </div>
      )}

      <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50 border-b border-gray-200">
        
      <div className="w-full bg-blue-900 text-white text-sm px-6 py-2 relative flex items-center justify-end">

  {/* CENTER TEXT */}
  <h1 className="font-bold absolute left-1/2 -translate-x-1/2">
    discount Selling Happening Now
  </h1>

  {/* COUNTRY SELECT DROPDOWN */}
  <select
    value={country}
   onChange={(e) => {
  const selected = e.target.value;
  setCountry(selected);
  sessionStorage.setItem("country", selected);

  window.dispatchEvent(new Event("countryChanged")); // 🔥 trigger global event
}}
    className="bg-blue-900 text-white border border-yellow-400 px-2 py-1 rounded-md text-sm 
      focus:ring-2 focus:ring-yellow-400 outline-none cursor-pointer"
  >
    {countries.map((c, i) => (
      <option key={i} value={c}>🌍 {c}</option>
    ))}
  </select>

</div>


        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          <Link to="/" className="text-2xl font-bold text-blue-900 tracking-wide">
            Raynott<span className="text-yellow-400">Buy</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8 font-medium text-gray-700">
            <Link to="/" className="hover:text-blue-800 transition">Home</Link>
            <Link to="/products" className="hover:text-blue-800 transition">Products</Link>
            <Link to="/returnpolicy" className="hover:text-blue-800 transition">Return Policy</Link>

            {user && (
              <Link to="/myorders" className="hover:text-blue-800 transition">
                My Orders
              </Link>
            )}

            <button onClick={handleCartClick} className="hover:text-blue-800 transition">
              Cart
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-5">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearch}
              className="border border-gray-300 px-3 py-2 rounded-md w-64 focus:ring-2 
                focus:ring-yellow-400 focus:border-yellow-400 outline-none transition"
            />

            {user && (
              <span className="font-semibold text-blue-900">
                👋 {user.username}
              </span>
            )}

            {!user ? (
              <Link to="/auth" className="text-blue-900 font-medium hover:underline">
                Login
              </Link>
            ) : (
              <button
                onClick={handleLogout}
                className="text-red-600 font-semibold hover:text-red-800 transition"
              >
                Logout
              </button>
            )}
          </div>

          <button
            className="lg:hidden text-2xl text-blue-900"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>

        <div
          className={`lg:hidden bg-white shadow-inner overflow-hidden transition-all duration-300 
            ${open ? "max-h-96 py-4" : "max-h-0 py-0"}`}
        >
          <div className="px-6 space-y-4 text-sm font-medium">

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearch}
              className="border px-3 py-2 rounded-md w-full focus:ring-2 
                focus:ring-yellow-400 outline-none transition"
            />

            <Link to="/" className="block hover:text-blue-900 transition">Home</Link>
            <Link to="/products" className="block hover:text-blue-900 transition">Products</Link>

            {user && (
              <Link to="/myorders" className="block hover:text-blue-900 transition">
                My Orders
              </Link>
            )}

            <button
              onClick={handleCartClick}
              className="block text-left hover:text-blue-900 transition"
            >
              Cart
            </button>

            {user && (
              <p className="font-semibold text-blue-900">👋 {user.username}</p>
            )}

            {!user ? (
              <Link to="/auth" className="block hover:text-blue-900 transition">
                Login
              </Link>
            ) : (
              <button
                onClick={handleLogout}
                className="text-red-600 font-semibold hover:text-red-800 transition"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
