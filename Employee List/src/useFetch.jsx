import React, { useEffect, useState } from "react";

export default function useFetch() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const API = "https://dummyjson.com/users";
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(API);
        const data = await res.json();
        setData(data.users);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  return { data, loading, error };
}
