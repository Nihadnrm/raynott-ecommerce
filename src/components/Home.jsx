import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getProductApi } from "../services/AllApi";
import img from "../assets/img2.jpg";
import { convertPrice } from "../components/Navbar";

const Home = () => {
  const navigate = useNavigate();

const [update, setUpdate] = useState(0); // state used only to force re-render

  useEffect(() => {
  const handler = () => {
    // Just trigger re-render
    setUpdate((prev) => prev + 1);
  };

  window.addEventListener("countryChanged", handler);

  return () => window.removeEventListener("countryChanged", handler);
}, []);

  const [bestDeals, setBestDeals] = useState([]);
  const [trending, setTrending] = useState([]);

  const goToCategory = (category) => {
    navigate("/products", { state: { category } });
  };

  useEffect(() => {
    const loadBestDeals = async () => {
      try {
        const res = await getProductApi();
        if (res.status === 200) {
          const fiveStar = res.data.filter((item) => item.rating === 5);
          setBestDeals(fiveStar.slice(0, 5));
        }
      } catch (err) {
        console.log("Best Deals Load Error:", err);
      }
    };
    loadBestDeals();
  }, []);

  useEffect(() => {
    const loadTrending = async () => {
      try {
        const res = await getProductApi();
        if (res.status === 200) {
          const all = res.data;

          const unique = [];
          const used = new Set();

          for (const item of all) {
            if (!used.has(item.category)) {
              used.add(item.category);
              unique.push(item);
            }
            if (unique.length === 8) break;
          }

          const extras = all.slice(0, 3);
          setTrending([...unique, ...extras]);
        }
      } catch (err) {
        console.log("Trending Load Error:", err);
      }
    };

    loadTrending();
  }, []);

  return (
    <div className="w-full bg-gray-100 page-animation">

      {/* HERO SECTION */}
      <div
        className="w-full h-[50vh] sm:h-[60vh] md:h-[75vh] bg-blue-900 text-white 
        flex items-center justify-center px-6 bg-cover bg-center"
        style={{ backgroundImage: `url(${img})` }}
      >
        <div className="max-w-4xl text-center space-y-4 bg-black/40 p-4 rounded-lg">
          <h1 className="text-3xl md:text-5xl font-bold">
            Explore Global Products From Top Brands
          </h1>

          <p className="text-sm md:text-lg opacity-90">
            Shop world-class fashion, electronics, accessories & more.
          </p>

          <button
            onClick={() => navigate("/products")}
            className="px-6 py-3 bg-yellow-400 text-blue-900 font-semibold rounded-md mt-4 hover:bg-yellow-300 transition"
          >
            Shop Now
          </button>
        </div>
      </div>

      {/* FEATURED CATEGORIES */}
      <div className="w-full py-10 px-6">
        <h2 className="text-xl md:text-3xl font-bold mb-6 text-gray-800">
          Featured Categories
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
          {[
            { name: "Fashion", img: "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=600&q=80" },
            { name: "Electronics", img: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80" },
            { name: "Sports", img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=600&q=80" },
            { name: "Home", img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80" },
            { name: "Beauty", img: "https://images.ctfassets.net/wlke2cbybljx/6Z75K7EQh8g4FfDz4TrtyZ/db8c19ba086ca39a187640400ba323b3/LIPSTICKS_X10_Square_RGB.jpg" }
          ].map((cat, i) => (
            <div
              key={i}
              onClick={() => goToCategory(cat.name)}
              className="bg-white rounded-lg shadow-sm hover:shadow-md p-4 flex flex-col items-center cursor-pointer transition border border-gray-200"
            >
              <div className="w-full h-20 sm:h-24 md:h-32 lg:h-40 bg-white flex items-center justify-center rounded-md mb-3 overflow-hidden">
                <img src={cat.img} className="max-w-full max-h-full object-contain" />
              </div>

              <p className="text-sm md:text-base font-semibold text-gray-700">
                {cat.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* BEST DEALS */}
      <div className="w-full py-10 px-6">
        <h2 className="text-xl md:text-3xl font-bold mb-6 text-gray-800">
          Best Deals
        </h2>

        <div className="flex overflow-x-auto gap-4 scrollbar-hide">
          {bestDeals.length === 0 ? (
            <p className="text-gray-600">No best deals available</p>
          ) : (
            bestDeals.map((item) => (
              <Link to={"/products"} key={item._id}>
                <div
                  className="
                    w-[180px] sm:w-[200px] md:w-[220px] 
                    bg-white border border-gray-300 shadow-sm rounded-lg p-4 
                    flex-shrink-0 hover:shadow-md transition
                  "
                >
                  <div className="w-full h-24 sm:h-28 md:h-40 bg-white flex items-center justify-center rounded-md mb-3 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>

                  <p className="text-sm md:text-base font-medium text-gray-800">
                    {item.title}
                  </p>

                  <p className="text-xs md:text-sm text-blue-700 font-semibold">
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
                </div>
              </Link>
            ))
          )}
        </div>
      </div>

      {/* PROMO BANNER */}
      <div className="w-full px-6 my-10">
        <div className="bg-gradient-to-r from-blue-800 to-blue-600 text-white rounded-lg p-6 sm:p-10 md:p-12 text-center shadow-lg">
          <h2 className="text-2xl md:text-4xl font-bold">International Mega Sale</h2>
          <p className="opacity-90 text-sm md:text-lg mt-2">
            Up to <span className="text-yellow-300 font-bold">60% OFF</span> on premium global brands.
          </p>

          <button
            onClick={() => navigate("/products")}
            className="px-6 py-3 bg-yellow-400 text-blue-900 rounded-md mt-5 font-semibold hover:bg-yellow-300 transition"
          >
            Grab Now
          </button>
        </div>
      </div>

      {/* TRENDING PRODUCTS */}
      <div className="w-full py-10 px-6">
        <h2 className="text-xl md:text-3xl font-bold mb-6 text-gray-800">
          Trending Worldwide
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
          {trending.map((item) => (
            <Link to={`/productdetail/${item._id}`} key={item._id}>
              <div className="bg-white border border-gray-300 shadow-sm rounded-lg p-4 hover:shadow-md transition cursor-pointer">

                <div className="w-full h-28 sm:h-32 md:h-40 bg-white rounded-md mb-3 flex items-center justify-center overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>

                <p className="text-sm md:text-base font-medium text-gray-800">
                  {item.title}
                </p>

                <p className="text-xs md:text-sm text-blue-700 font-semibold">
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

              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Home;
