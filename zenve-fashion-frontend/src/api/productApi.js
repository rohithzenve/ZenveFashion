import httpClient from './httpClient'
import {
  PRODUCT_ENDPOINTS,
  DEFAULT_PRODUCT_QUERY,
  buildProductQuery,
} from './contracts/productContract'
import { getMockProducts } from './mock/mockProductApi'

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