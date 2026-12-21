const baseURL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api"
).replace(/\/$/, "");

export const API_CONFIG = Object.freeze({
  BASE_URL: baseURL,
  TIMEOUT: 20000,
  USE_MOCK: import.meta.env.VITE_USE_MOCK === "false",
});

// Paths mirror the Spring Boot controllers in backend_zenvefashion.
export const API = Object.freeze({
  auth: {
    register: "/auth/register",
    login: "/auth/login",
    verifyLogin: "/auth/verify-login",
    refresh: "/auth/refresh",
    logout: "/auth/logout",
  },
  users: { me: "/users/me", deactivate: "/users/deactivate" },
  addresses: {
    list: "/addresses",
    create: "/addresses",
    update: (id) => `/addresses/${id}`,
    remove: (id) => `/addresses/${id}`,
    makeDefault: (id) => `/addresses/${id}/default`,
  },
  products: {
    list: "/products",
    detail: (id) => `/products/${id}`,
    variants: (id) => `/products/${id}/variants`,
    filters: "/products/filter-options",
    search: "/products/search",
    suggestions: "/products/suggestions",
    trending: "/products/trending",
    featured: "/products/featured",
    newArrivals: "/products/new-arrivals",
    bestSellers: "/products/best-sellers",
    seasonal: "/products/seasonal",
  },
  categories: {
    list: "/categories",
    products: (slug) => `/categories/${slug}/products`,
  },
  homepage: { main: "/homepage", banners: "/homepage/banners" },
  cart: {
    root: "/cart",
    summary: "/cart/summary",
    items: "/cart/items",
    item: (id) => `/cart/items/${id}`,
    coupon: "/cart/coupon",
  },
  coupons: { validate: "/coupons/validate", apply: "/coupons/apply" },
  checkout: {
    preview: "/checkout/preview",
    placeOrder: "/checkout/place-order",
  },
  payments: {
    create: (orderId) => `/payments/create/${orderId}`,
    verify: "/payments/verify",
  },
  orders: {
    create: "/orders",
    detail: (id) => `/orders/${id}`,
    byNumber: (number) => `/orders/number/${number}`,
    byEmail: (email) => `/orders/customer/${encodeURIComponent(email)}`,
    cancel: (id) => `/orders/${id}/cancel`,
    history: (id) => `/orders/${id}/history`,
    tracking: (id) => `/orders/${id}/tracking`,
    refunds: (id) => `/orders/${id}/refunds`,
  },
  storeVisits: {
    stores: "/store-visits/stores",
    slots: "/store-visits/available-slots",
    root: "/store-visits",
    detail: (id) => `/store-visits/${id}`,
    cancel: (id) => `/store-visits/${id}/cancel`,
  },
});
