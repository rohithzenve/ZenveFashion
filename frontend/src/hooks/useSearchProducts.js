import { useEffect, useState } from "react";
import { searchProducts, normaliseProduct } from "../api/productApi";
import { buildProductQuery } from "../api/contracts/productContract";

// GET /products/search?keyword=...&filters, the server handles typos like "shrit"
function useSearchProducts(keyword, filters) {
  const key = JSON.stringify({ keyword, size: 20, ...filters });
  const [result, setResult] = useState({
    key: "",
    products: [],
    totalPages: 0,
    totalItems: 0,
    errorMessage: "",
  });

  useEffect(() => {
    let cancelled = false;
    const { keyword: word, ...rest } = JSON.parse(key);
    if (!word) return undefined;

    searchProducts(word, buildProductQuery(rest))
      .then((data) => {
        if (cancelled) return;
        const items = (
          data.items ||
          data.content ||
          (Array.isArray(data) ? data : [])
        ).map(normaliseProduct);
        setResult({
          key,
          products: items,
          totalPages: data.totalPages ?? 1,
          totalItems: data.totalItems ?? data.totalElements ?? items.length,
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
            errorMessage: err.message || "Search failed. Please try again.",
          });
      });
    return () => {
      cancelled = true;
    };
  }, [key]);

  return { ...result, isLoading: Boolean(keyword) && result.key !== key };
}

export default useSearchProducts;
