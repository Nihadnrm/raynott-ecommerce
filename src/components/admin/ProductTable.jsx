import React, { useEffect, useState } from "react";
import { getProductApi,deleteProductApi } from "../../services/AllApi";

const ProductTable = () => {
  const [products, setProducts] = useState([]);

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      const res = await getProductApi();
      setProducts(res.data);
    } catch (err) {
      console.log("Error loading products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ⭐ DELETE PRODUCT
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const res = await deleteProductApi(id);

      if (res.status === 200) {
        alert("Product deleted successfully!");
        fetchProducts(); // reload list
      } else {
        alert("Failed to delete product");
      }
    } catch (err) {
      console.log(err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="overflow-x-auto mt-6">
      <table className="w-full text-left text-sm bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
        
        {/* TABLE HEAD */}
        <thead className="bg-blue-900 text-white">
          <tr>
            <th className="p-4 w-28 text-center">Image</th>
            <th className="p-4">Product Name</th>
            <th className="p-4 w-28">Price</th>
            <th className="p-4 w-28">Rating</th>
            <th className="p-4 w-36">Category</th>
            <th className="p-4 w-40 text-center">Actions</th>
          </tr>
        </thead>

        {/* TABLE BODY */}
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="6" className="p-5 text-center text-gray-500">
                Loading products...
              </td>
            </tr>
          ) : (
            products.map((p) => (
              <tr
                key={p._id}
                className="border-b hover:bg-blue-50 transition"
              >

                {/* IMAGE */}
                <td className="p-4 text-center">
                  <div className="w-20 h-20 mx-auto bg-gray-100 border rounded-lg overflow-hidden shadow-sm flex items-center justify-center">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover"
                      onError={(e) => (e.target.src = "/no-image.png")}
                    />
                  </div>
                </td>

                {/* PRODUCT NAME */}
                <td className="p-4 font-semibold text-gray-800">
                  {p.title}
                </td>

                {/* PRICE */}
                <td className="p-4 font-bold text-blue-700">
                  ₹{p.price}
                </td>

                {/* RATING */}
                <td className="p-4 text-yellow-500 font-bold">
                  {"★".repeat(p.rating)}
                  <span className="text-gray-600 ml-1 text-xs">
                    ({p.rating})
                  </span>
                </td>

                {/* CATEGORY */}
                <td className="p-4 font-medium text-gray-700">
                  {p.category}
                </td>

                {/* ACTION BUTTONS */}
                <td className="p-4 text-center">
                  <div className="flex items-center justify-center gap-3">

                    {/* Delete Button */}
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="px-4 py-1.5 text-sm bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition shadow-md"
                    >
                      Delete
                    </button>

                  </div>
                </td>

              </tr>
            ))
          )}
        </tbody>

      </table>
    </div>
  );
};

export default ProductTable;
