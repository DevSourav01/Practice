import React, { useEffect, useState } from "react";

export default function useFetch() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const API = "https://dummyjson.com/products";

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(API);
        const data = await res.json();
        setProducts(data.products);
        console.log(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, []);
  return { products, loading, error };
}
