// import httpClient, { getApiError } from "./httpClient";
// import { API, API_CONFIG } from "../config/api";
// import {
//   PRODUCT_ENDPOINTS,
//   DEFAULT_PRODUCT_QUERY,
//   buildProductQuery,
// } from "./contracts/productContract";
// import { getMockProductById, getMockProducts } from "./mock/mockProductApi";

// const useMock = API_CONFIG.USE_MOCK;
// const parseArray = (value) => {
//   if (Array.isArray(value)) return value;
//   if (typeof value === "string") {
//     try {
//       const parsed = JSON.parse(value);
//       return Array.isArray(parsed) ? parsed : [];
//     } catch {
//       return [];
//     }
//   }
//   return [];
// };
// export const normaliseProduct = (product = {}) => ({
//   ...product,
//   id: product.id ?? product.productId,
//   name: product.name ?? product.title ?? "",
//   image: product.image ?? product.thumbnailUrl ?? "",
//   price: Number(product.mrp ?? product.price ?? product.sellingPrice ?? 0),
//   sellingPrice: Number(product.price ?? product.sellingPrice ?? 0),
//   discountPercent: Number(
//     product.discountPercent ?? product.discountPercentage ?? 0,
//   ),
//   images: parseArray(product.images),
//   humanSizes: parseArray(product.humanSizes),
//   petSizes: parseArray(product.petSizes),
//   petCuts: parseArray(product.petCuts),
//   highlights: parseArray(product.highlights),
//   colors: parseArray(product.colors),
//   colourCount: product.colourCount ?? product.colorCount ?? 0,
// });
// export const fetchProducts = async (query = {}) => {
//   const filters = { ...DEFAULT_PRODUCT_QUERY, ...query };
//   if (useMock) return getMockProducts(filters);
//   try {
//     const { data } = await httpClient.get(PRODUCT_ENDPOINTS.list, {
//       params: buildProductQuery(filters),
//     });
//     return { ...data, items: (data.items || []).map(normaliseProduct) };
//   } catch (error) {
//     throw new Error(getApiError(error, "Unable to load products."));
//   }
// };
// export const fetchProductById = async (id) => {
//   if (useMock) return getMockProductById(id);
//   try {
//     const { data } = await httpClient.get(PRODUCT_ENDPOINTS.detail(id));
//     return normaliseProduct(data);
//   } catch (error) {
//     if (error.response?.status === 404) return null;
//     throw new Error(getApiError(error, "Unable to load product."));
//   }
// };
// export const fetchProductVariants = async (id) => {
//   const { data } = await httpClient.get(PRODUCT_ENDPOINTS.variants(id));
//   return data || [];
// };
// export const fetchProductFilters = async (params = {}) =>
//   (await httpClient.get(API.products.filters, { params })).data;
// export const searchProducts = async (keyword, params = {}) =>
//   (
//     await httpClient.get(API.products.search, {
//       params: { keyword, ...params },
//     })
//   ).data;
// export const fetchSearchSuggestions = async (keyword, limit = 6) =>
//   (
//     await httpClient.get(API.products.suggestions, {
//       params: { keyword, limit },
//     })
//   ).data;
// export const fetchCategoryList = async () =>
//   (await httpClient.get(API.categories.list)).data;
// export const fetchCategoryProducts = async (slug, params = {}) =>
//   (
//     await httpClient.get(API.categories.products(slug), {
//       params: buildProductQuery(params),
//     })
//   ).data;
// export const fetchHomepage = async () =>
//   (await httpClient.get(API.homepage.main)).data;
// export const fetchHomepageBanners = async () =>
//   (await httpClient.get(API.homepage.banners)).data;
// export const fetchProductCollection = async (collection, limit = 10) => {
//   const endpoint = API.products[collection];
//   if (!endpoint) throw new Error(`Unknown product collection: ${collection}`);
//   const { data } = await httpClient.get(endpoint, { params: { limit } });
//   return (data || []).map(normaliseProduct);
// };

import httpClient, { getApiError } from './httpClient'
import { API, API_CONFIG } from '../config/api'
import {
  PRODUCT_ENDPOINTS,
  DEFAULT_PRODUCT_QUERY,
  buildProductQuery,
} from './contracts/productContract'
import { getMockProductById, getMockProducts } from './mock/mockProductApi'
import { normaliseProduct } from '../utils/productUtils'

const useMock = API_CONFIG.USE_MOCK

export { normaliseProduct }

export const fetchProducts = async (query = {}) => {
  const filters = { ...DEFAULT_PRODUCT_QUERY, ...query }
  if (useMock) return getMockProducts(filters)
  try {
    const { data } = await httpClient.get(PRODUCT_ENDPOINTS.list, {
      params: buildProductQuery(filters),
    })
    return { ...data, items: (data.items || []).map(normaliseProduct) }
  } catch (error) {
    throw new Error(getApiError(error, 'Unable to load products.'))
  }
}

export const fetchProductById = async (id) => {
  if (useMock) return getMockProductById(id)
  try {
    const { data } = await httpClient.get(PRODUCT_ENDPOINTS.detail(id))
    return normaliseProduct(data)
  } catch (error) {
    if (error.response?.status === 404) return null
    throw new Error(getApiError(error, 'Unable to load product.'))
  }
}

export const fetchProductVariants = async (id) => {
  const { data } = await httpClient.get(PRODUCT_ENDPOINTS.variants(id))
  return data || []
}

export const fetchProductFilters = async (params = {}) =>
  (await httpClient.get(API.products.filters, { params })).data

export const searchProducts = async (keyword, params = {}) =>
  (
    await httpClient.get(API.products.search, {
      params: { keyword, ...params },
    })
  ).data

export const fetchSearchSuggestions = async (keyword, limit = 6) =>
  (
    await httpClient.get(API.products.suggestions, {
      params: { keyword, limit },
    })
  ).data

export const fetchCategoryList = async () =>
  (await httpClient.get(API.categories.list)).data

export const fetchCategoryProducts = async (slug, params = {}) =>
  (
    await httpClient.get(API.categories.products(slug), {
      params: buildProductQuery(params),
    })
  ).data

export const fetchHomepage = async () =>
  (await httpClient.get(API.homepage.main)).data

export const fetchHomepageBanners = async () =>
  (await httpClient.get(API.homepage.banners)).data

export const fetchProductCollection = async (collection, limit = 10) => {
  const endpoint = API.products[collection]
  if (!endpoint) throw new Error(`Unknown product collection: ${collection}`)
  const { data } = await httpClient.get(endpoint, { params: { limit } })
  return (data || []).map(normaliseProduct)
}