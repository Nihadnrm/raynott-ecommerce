import React, { useState, useEffect } from "react"; 
import { Link, useNavigate } from "react-router-dom";

// ---------------- PRICE CONVERSION ---------------- //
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

// ---------------- NAVBAR ---------------- //
const Navbar = () => {

  const [open, setOpen] = useState(false);
  const [country, setCountry] = useState("India");
  const [alert, setAlert] = useState("");
  const [search, setSearch] = useState("");

  const [user, setUser] = useState(null);
  const nav = useNavigate();

  const countries = ["India", "United States", "UAE"];

  // Load stored country and user on page load
  useEffect(() => {
    const savedCountry = sessionStorage.getItem("country");
    if (savedCountry) setCountry(savedCountry);

    const data = sessionStorage.getItem("userData");
    if (data) setUser(JSON.parse(data));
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
          animate-bounce text-sm sm:text-base"
        >
          {alert}
        </div>
      )}

      <nav className="w-full bg-white shadow fixed top-0 left-0 z-50 border-b border-gray-200">

        {/* ---------------- TOP STRIP (RESPONSIVE) ---------------- */}
        <div className="
          w-full bg-blue-900 text-white px-3 sm:px-6 py-2 
          flex flex-col sm:flex-row
          sm:justify-between items-center gap-2
        ">

          {/* CENTER TEXT - moves above on mobile */}
          <h1 className="font-bold text-xs sm:text-sm text-center w-full sm:w-auto">
            discount Selling Happening Now
          </h1>

          {/* COUNTRY SELECT */}
          <select
            value={country}
            onChange={(e) => {
              const selected = e.target.value;
              setCountry(selected);
              sessionStorage.setItem("country", selected);
              window.dispatchEvent(new Event("countryChanged"));
            }}
            className="
              bg-blue-900 text-white border border-yellow-400 
              px-2 py-1 rounded-md text-xs sm:text-sm 
              w-32 sm:w-auto
              focus:ring-2 focus:ring-yellow-400 outline-none
            "
          >
            {countries.map((c, i) => (
              <option key={i} value={c}>🌍 {c}</option>
            ))}
          </select>

        </div>

        {/* ---------------- MAIN NAVBAR ---------------- */}
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">

          {/* LOGO */}
          <Link to="/" className="text-xl sm:text-2xl font-bold text-blue-900 tracking-wide">
            Raynott<span className="text-yellow-400">Buy</span>
          </Link>

          {/* DESKTOP LINKS */}
          <div className="hidden lg:flex items-center gap-8 font-medium text-gray-700">
            <Link to="/" className="hover:text-blue-800 transition">Home</Link>
            <Link to="/products" className="hover:text-blue-800 transition">Products</Link>
            <Link to="/returnpolicy" className="hover:text-blue-800 transition">Return Policy</Link>

            {user && (
              <Link to="/myorders" className="hover:text-blue-800 transition">My Orders</Link>
            )}

            <button onClick={handleCartClick} className="hover:text-blue-800 transition">
              Cart
            </button>
          </div>

          {/* DESKTOP SEARCH + LOGIN */}
          <div className="hidden lg:flex items-center gap-4">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearch}
              className="border border-gray-300 px-3 py-2 rounded-md w-48 xl:w-64 
                focus:ring-2 focus:ring-yellow-400 outline-none transition"
            />

            {user && <span className="font-semibold text-blue-900">👋 {user.username}</span>}

            {!user ? (
              <Link to="/auth" className="text-blue-900 font-medium hover:underline">Login</Link>
            ) : (
              <button
                onClick={handleLogout}
                className="text-red-600 font-semibold hover:text-red-800 transition"
              >
                Logout
              </button>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="lg:hidden text-2xl text-blue-900"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>

        {/* ---------------- MOBILE MENU ---------------- */}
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

            <button onClick={handleCartClick} className="block hover:text-blue-900 transition">
              Cart
            </button>

            {user && <p className="font-semibold text-blue-900">👋 {user.username}</p>}

            {!user ? (
              <Link to="/auth" className="block hover:text-blue-900 transition">Login</Link>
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
