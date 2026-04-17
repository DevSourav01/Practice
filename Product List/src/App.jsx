import useFetch from "./useFetch";
import ProductCard from "./ProductCard";
import { useState } from "react";

export default function App() {
  const { products, loading, error } = useFetch();
  const [search, setSearch] = useState("");
  const [price, setPrice] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesName = product.title
      .trim()
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesPrice =
      price === "" ||
      (price === "10-100" && product.price >= 10 && product.price <= 100) ||
      (price === "101-200" && product.price >= 101 && product.price <= 200) ||
      (price === "201-300" && product.price >= 201 && product.price <= 300) ||
      (price === "301-400" && product.price >= 301 && product.price <= 400);

    return matchesName && matchesPrice;
  });

  if (loading)
    return <p className="text-center text-lg mt-10">Product loading...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Product List
        </h1>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-10">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Enter the product name..."
            className="w-full sm:w-80 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <select
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full sm:w-52 px-4 py-2 border border-gray-300 rounded-lg shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Price</option>
            <option value="10-100">10-100</option>
            <option value="101-200">101-200</option>
            <option value="201-300">201-300</option>
            <option value="301-400">301-400</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                title={product.title}
                price={product.price}
                image={product.images[0]}
              />
            ))
          ) : (
            <p className="col-span-full text-center text-lg text-gray-500">
              No products found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
