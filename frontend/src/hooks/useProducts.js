import { useEffect, useState } from "react";
import { fetchProducts } from "../api/productApi";

function useProducts(filters) {
  const key = JSON.stringify({ size: 20, ...filters });
  const [result, setResult] = useState({
    key: "",
    products: [],
    totalPages: 0,
    totalItems: 0,
    errorMessage: "",
  });

  useEffect(() => {
    let cancelled = false;

    fetchProducts(JSON.parse(key))
      .then((data) => {
        if (!cancelled)
          setResult({
            key,
            products: data.items,
            totalPages: data.totalPages,
            totalItems: data.totalItems,
            errorMessage: "",
          });
      })
      .catch((err) => {
        if (!cancelled)
          setResult({
            key,
            products: [],
            totalPages: 0,
            totalItems: 0,
            errorMessage:
              err.message || "Unable to load products. Please try again.",
          });
      });

    return () => {
      cancelled = true;
    };
  }, [key]);

  // still waiting when the stored result belongs to an older filter set
  return { ...result, isLoading: result.key !== key };
}

export default useProducts;
