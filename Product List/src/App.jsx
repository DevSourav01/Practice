import useFetch from "./useFetch";
import ProductCard from "./ProductCard";
import { useState } from "react";
import useDebounce from "./useDebounce";

export default function App() {
  const { products, loading, error } = useFetch();

  const [search, setSearch] = useState("");
  const [price, setPrice] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortingPrice, setSortingPrice] = useState(""); // Fixed typo
  const debounceSearch = useDebounce(search, 2000);
  const itemsPerPage = 10;

  //Filter first
  let filteredProducts = products.filter((product) => {
    const matchesName = product.title
      .toLowerCase()
      .includes(debounceSearch.toLowerCase());

    const matchesPrice =
      price === "" ||
      (price === "10-100" && product.price >= 10 && product.price <= 100) ||
      (price === "101-200" && product.price >= 101 && product.price <= 200) ||
      (price === "201-300" && product.price >= 201 && product.price <= 300) ||
      (price === "301-400" && product.price >= 301 && product.price <= 400);

    return matchesName && matchesPrice;
  });

  // Sort the filtered array
  if (sortingPrice === "Low to High") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortingPrice === "High to Low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const currentProducts = filteredProducts.slice(start, end);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  if (loading) {
    return <h2 className="text-center text-xl mt-10">Loading...</h2>;
  }

  if (error) {
    return <h2 className="text-center text-red-500 mt-10">{error}</h2>;
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Product List
        </h1>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
          <input
            type="text"
            placeholder="Search product"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-80 px-4 py-2 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <select
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full sm:w-52 px-4 py-2 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">All Prices</option>
            <option value="10-100">10-100</option>
            <option value="101-200">101-200</option>
            <option value="201-300">201-300</option>
            <option value="301-400">301-400</option>
          </select>

          <select
            value={sortingPrice}
            onChange={(e) => setSortingPrice(e.target.value)} // Fixed typo
            className="w-full sm:w-52 px-4 py-2 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Sort</option>
            <option value="Low to High">Low to High</option>
            <option value="High to Low">High to Low</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {currentProducts.length > 0 ? (
            currentProducts.map((product) => (
              <ProductCard
                key={product.id}
                title={product.title}
                price={product.price}
                image={product.images[0]}
              />
            ))
          ) : (
            <p className="col-span-full text-center text-lg text-gray-500">
              No products found
            </p>
          )}
        </div>

        {filteredProducts.length > 0 && (
          <div className="mt-8 flex justify-center items-center gap-4">
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Prev
            </button>

            <span className="text-gray-700 font-medium">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
