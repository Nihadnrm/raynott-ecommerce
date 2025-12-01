import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductApi, addtoCartApi } from "../services/AllApi";
import { convertPrice } from "../components/Navbar";


const ProductDetail = () => {

const [update, setUpdate] = useState(0);

useEffect(() => {
  const handler = () => setUpdate((prev) => prev + 1);
  window.addEventListener("countryChanged", handler);

  return () => window.removeEventListener("countryChanged", handler);
}, []);




  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  // Track if user added this product before
  const [addedOnce, setAddedOnce] = useState(false);

  // Fetch Product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProductApi();
        const found = res.data.find((p) => p._id === id);
        setProduct(found);
      } catch (err) {
        console.log("Error fetching product:", err);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product)
    return (
      <h1 className="text-center text-gray-600 mt-[150px] text-xl">
        Loading product...
      </h1>
    );

  // ✔ ORDER NOW → send product to checkout
  const handleOrderNow = () => {
    navigate("/checkout", { state: { product } });
  };

  // ⭐ ADD TO CART (Always detect duplicates)
  const handleAddToCart = async () => {
    try {
      const body = {
        productId: product._id,
        quantity: 1,
      };

      const res = await addtoCartApi(body);

      // If user already added this product earlier
      if (addedOnce) {
        alert("Product already in cart — quantity incremented!");
        return;
      }

      // First time adding → normal
      if (res.status === 201 || res.status === 200) {
        alert("Added to Cart!");
        setAddedOnce(true); // now future attempts show increment alert
      } else {
        alert("Added to Cart!");
        setAddedOnce(true);
      }

    } catch (err) {
      console.log("Add to Cart Error:", err);

      // backend returns message for duplicates
      if (err.response?.data?.message === "already in cart") {
        alert("Product already in cart — quantity incremented!");
        setAddedOnce(true);
      } else {
        alert("Something went wrong!");
      }
    }
  };

  return (
    <div className="mt-[120px] w-full px-4 md:px-6 lg:px-10 py-10 bg-gray-100 page-animation">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-start">

        {/* ---------------- IMAGE SECTION ---------------- */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div
            className="
              w-full max-w-xl 
              h-64 
              sm:h-72 
              md:h-80 
              lg:h-[420px] 
              bg-gray-100 rounded-2xl shadow-lg overflow-hidden
            "
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-contain p-2"
            />
          </div>
        </div>

        {/* ---------------- DETAILS SECTION ---------------- */}
        <div className="w-full lg:w-1/2 bg-white p-6 md:p-8 border rounded-2xl shadow-md">

          <h1 className="text-2xl md:text-3xl font-bold text-blue-900 leading-snug">
            {product.title}
          </h1>

          {/* RATING */}
          <div className="flex items-center mt-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`text-yellow-400 text-xl ${
                  star <= product.rating ? "opacity-100" : "opacity-30"
                }`}
              >
                ★
              </span>
            ))}
            <span className="ml-2 text-sm text-gray-600">
              {product.rating} / 5
            </span>
          </div>

          {/* PRICE */}
          <p className="text-blue-700 text-3xl font-bold mt-4">{convertPrice(product.price)}</p>

          {/* CATEGORY */}
          <p className="text-gray-700 mt-4 text-base">
            <strong className="text-gray-800">Category:</strong> {product.category}
          </p>

          {/* DESCRIPTION */}
          <p className="text-gray-600 mt-3 leading-relaxed">
            {product.description ||
              "This is a premium quality product from our global store."}
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col mt-6 space-y-3">

            {/* ⭐ ADD TO CART */}
            <button
              onClick={handleAddToCart}
              className="w-full py-3 bg-yellow-400 text-blue-900 font-bold rounded-xl shadow-md hover:bg-yellow-300 transition"
            >
              Add to Cart
            </button>

            {/* ORDER NOW */}
            <button
              onClick={handleOrderNow}
              className="w-full py-3 bg-blue-900 text-white font-bold rounded-xl shadow-md hover:bg-blue-800 transition"
            >
              Order Now
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
