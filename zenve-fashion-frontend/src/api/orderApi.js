import httpClient from './httpClient'
import { ORDER_ENDPOINTS, buildOrderPayload } from './contracts/orderContract'
import { createMockOrder } from './mock/mockOrderApi'

const shouldUseMockData = import.meta.env.VITE_USE_MOCK !== 'false'

export const placeOrder = async (orderInput) => {
  if (shouldUseMockData) {
    return createMockOrder(orderInput)
  }

  const response = await httpClient.post(
    ORDER_ENDPOINTS.create,
    buildOrderPayload(orderInput),
  )

  return response.data
}