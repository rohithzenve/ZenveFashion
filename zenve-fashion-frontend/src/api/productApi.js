import httpClient from './httpClient'
import {
  PRODUCT_ENDPOINTS,
  DEFAULT_PRODUCT_QUERY,
  buildProductQuery,
} from './contracts/productContract'
import { getMockProductById, getMockProducts } from './mock/mockProductApi'

const shouldUseMockData = import.meta.env.VITE_USE_MOCK !== 'false'

export const fetchProducts = async (query = {}) => {
  const filters = { ...DEFAULT_PRODUCT_QUERY, ...query }

  if (shouldUseMockData) {
    return getMockProducts(filters)
  }

  const response = await httpClient.get(PRODUCT_ENDPOINTS.list, {
    params: buildProductQuery(filters),
  })

  return response.data
}

export const fetchProductById = async (productId) => {
  if (shouldUseMockData) {
    return getMockProductById(productId)
  }

  try {
    const response = await httpClient.get(PRODUCT_ENDPOINTS.detail(productId))
    return response.data
  } catch (error) {
    if (error.response?.status === 404) return null
    throw error
  }
}