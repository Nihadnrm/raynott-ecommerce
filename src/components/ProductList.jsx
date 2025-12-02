import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getProductApi, addtoCartApi } from "../services/AllApi";
import { convertPrice } from "../components/Navbar";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [addedItems, setAddedItems] = useState({});
  const [update, setUpdate] = useState(0);

  // ❤️ NEW ALERT STATES
  const [alertMsg, setAlertMsg] = useState("");
  const [alertType, setAlertType] = useState("");

  const showAlert = (msg, type) => {
    setAlertMsg(msg);
    setAlertType(type);
    setTimeout(() => setAlertMsg(""), 2000);
  };

  useEffect(() => {
    const handler = () => setUpdate((prev) => prev + 1);
    window.addEventListener("countryChanged", handler);

    return () => window.removeEventListener("countryChanged", handler);
  }, []);

  const location = useLocation();
  const initialCategory = location.state?.category || "All";

  const searchKeyword = location.state?.searchKeyword || "";
  const [filterCategory, setFilterCategory] = useState(initialCategory);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await getProductApi();
        setProducts(response.data);
      } catch (err) {
        console.log("Error loading products:", err);
      }
    };
    fetchProducts();
  }, []);

  const handleBuyNow = (item) => {
    navigate("/checkout", { state: { product: item } });
  };

  // ⭐ UPDATED ADD TO CART
  const handleAddToCart = async (item) => {
    try {
      const token = sessionStorage.getItem("token");
      if (!token) {
        showAlert("Login first to add items", "error");
        return;
      }

      const body = {
        productId: item._id,
        quantity: 1,
      };

      if (addedItems[item._id]) {
        showAlert("Product already in cart — quantity increased!", "success");
      }

      const res = await addtoCartApi(body);

      if (res.status === 200 || res.status === 201) {
        if (!addedItems[item._id]) {
          showAlert("Added to cart successfully!", "success");
        }
        setAddedItems((prev) => ({ ...prev, [item._id]: true }));
      } else {
        showAlert("Failed to add to cart", "error");
      }
    } catch (err) {
      console.log("Add to Cart Error:", err);

      if (err.response?.data?.message === "already in cart") {
        showAlert("Product already in cart — quantity increased!", "success");
        setAddedItems((prev) => ({ ...prev, [item._id]: true }));
      } else {
        showAlert("Something went wrong!", "error");
      }
    }
  };

  const filteredProducts = products.filter((item) => {
    const matchesSearch =
      searchKeyword === "" ||
      item.title.toLowerCase().includes(searchKeyword.toLowerCase());

    const categoryMatch =
      filterCategory === "All" || item.category === filterCategory;

    const minMatch = minPrice === "" || item.price >= Number(minPrice);
    const maxMatch = maxPrice === "" || item.price <= Number(maxPrice);

    return matchesSearch && categoryMatch && minMatch && maxMatch;
  });

  return (
    <div className="mt-[120px] w-full px-6 py-10 flex flex-col lg:flex-row gap-6 bg-gray-100 min-h-screen">

      {/* ⭐ ALERT BOX */}
      {alertMsg && (
        <div
          className={`fixed top-24 left-1/2 -translate-x-1/2 px-5 py-3 rounded-lg shadow-lg text-white text-sm font-semibold z-50
            ${alertType === "error" ? "bg-red-500" : "bg-green-600"}`}
        >
          {alertMsg}
        </div>
      )}

      {/* FILTER PANEL */}
      <div className="lg:w-64 w-full page-animation">
        <div className="bg-white border border-gray-300 rounded-xl p-5 shadow-md h-fit">
          <h2 className="text-xl font-bold text-blue-900 mb-5">Filters</h2>

          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Category
            </label>
            <select
              className="w-full border border-gray-300 rounded-md p-2"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option>All</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home</option>
              <option>Beauty</option>
              <option>Sports</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Min Price
            </label>
            <input
              type="number"
              placeholder="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Max Price
            </label>
            <input
              type="number"
              placeholder="1000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-extrabold text-blue-900 tracking-wide">
            {filterCategory === "All" ? "Products" : filterCategory}
          </h2>
        </div>

        {/* PRODUCT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7">
          {filteredProducts.length === 0 ? (
            <p className="text-center text-gray-600 col-span-full">
              No products found...
            </p>
          ) : (
            filteredProducts.map((item) => (
              <div
                key={item._id}
                className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm hover:shadow-xl transition"
              >
                <Link to={`/productdetail/${item._id}`}>
                  <div
                    className="w-full h-36 sm:h-44 md:h-52 bg-white rounded-lg mb-3 overflow-hidden flex items-center justify-center"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <p className="font-semibold text-gray-800 text-sm md:text-base">
                    {item.title}
                  </p>

                  <p className="text-blue-700 font-bold text-sm mt-1">
                    {convertPrice(item.price)}
                  </p>

                  <div className="flex items-center gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className={`text-yellow-400 text-lg ${
                          star <= item.rating ? "opacity-100" : "opacity-30"
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </Link>

                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="w-1/2 py-2 bg-yellow-400 text-blue-900 font-bold text-sm rounded-lg"
                  >
                    Add
                  </button>

                  <button
                    onClick={() => handleBuyNow(item)}
                    className="w-1/2 py-2 bg-blue-900 text-white font-bold text-sm rounded-lg"
                  >
                    Buy
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default ProductList;
