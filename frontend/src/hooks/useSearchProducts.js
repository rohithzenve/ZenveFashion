import { useEffect, useState } from "react";
import { searchProducts, normaliseProduct } from "../api/productApi";
import { buildProductQuery } from "../api/contracts/productContract";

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

    if (!word) {
      setResult({
        key,
        products: [],
        totalPages: 0,
        totalItems: 0,
        errorMessage: "",
      });
      return undefined;
    }

    searchProducts(word, buildProductQuery(rest))
      .then((data) => {
        if (cancelled) return;

        // Backend response contains results.items
        const payload = data.results ?? data;

        const rawItems =
          payload.items ??
          payload.content ??
          (Array.isArray(payload) ? payload : []);

        const items = rawItems.map(normaliseProduct);

        setResult({
          key,
          products: items,
          totalPages: payload.totalPages ?? 1,
          totalItems:
            payload.totalItems ?? payload.totalElements ?? items.length,
          errorMessage: "",
        });
      })
      .catch((err) => {
        if (!cancelled) {
          setResult({
            key,
            products: [],
            totalPages: 0,
            totalItems: 0,
            errorMessage: err.message || "Search failed. Please try again.",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [key]);

  return {
    ...result,
    isLoading: Boolean(keyword) && result.key !== key,
  };
}

export default useSearchProducts;
