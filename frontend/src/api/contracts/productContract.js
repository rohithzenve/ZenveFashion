export const PRODUCT_ENDPOINTS = {
  list: "/products",
  detail: (id) => `/products/${id}`,
  variants: (id) => `/products/${id}/variants`,
};
export const DEFAULT_PRODUCT_QUERY = {
  page: 1,
  size: 12,
  category: "all",
  audience: "all",
  twinFor: "all",
  petType: "all",
  sort: "featured",
};

const SINGLE = [
  "audience",
  "twinFor",
  "petType",
  "season",
  "petGender",
  "minPrice",
  "maxPrice",
  "minRating",
  "availableOnly",
];
const MULTI = ["category", "brands", "sizes", "colours"];

// the backend wants comma lists (brands=A,B), axios would send brands[]=A by default
export const buildProductQuery = (query = {}) => {
  const params = {
    page: Math.max(0, (query.page ?? 1) - 1),
    size: query.size ?? 12,
    sort: query.sort ?? "featured",
  };
  for (const key of SINGLE) {
    const value = query[key];
    if (
      value !== undefined &&
      value !== null &&
      value !== "" &&
      value !== "all"
    )
      params[key] = value;
  }
  for (const key of MULTI) {
    const value = Array.isArray(query[key]) ? query[key].join(",") : query[key];
    if (value && value !== "all") params[key] = value;
  }
  return params;
};
