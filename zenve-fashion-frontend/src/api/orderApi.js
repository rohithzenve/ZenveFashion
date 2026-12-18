import httpClient from './httpClient'
import { ORDER_ENDPOINTS, buildOrderPayload } from './contracts/orderContract'
import {
  cancelMockOrder,
  createMockOrder,
  getMockOrderById,
  getMockOrders,
  requestMockReturn,
  updateMockOrderAddress,
} from './mock/mockOrderApi'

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

export const fetchOrders = async () => {
  if (shouldUseMockData) {
    return getMockOrders()
  }

  const response = await httpClient.get(ORDER_ENDPOINTS.list)
  return response.data
}

export const fetchOrderById = async (orderId) => {
  if (shouldUseMockData) {
    return getMockOrderById(orderId)
  }

  try {
    const response = await httpClient.get(ORDER_ENDPOINTS.detail(orderId))
    return response.data
  } catch (error) {
    if (error.response?.status === 404) return null
    throw error
  }
}

export const cancelOrder = async (orderId, reason) => {
  if (shouldUseMockData) {
    return cancelMockOrder(orderId, reason)
  }

  const response = await httpClient.post(ORDER_ENDPOINTS.cancel(orderId), {
    reason,
  })
  return response.data
}

export const updateOrderAddress = async (orderId, address) => {
  if (shouldUseMockData) {
    return updateMockOrderAddress(orderId, address)
  }

  const response = await httpClient.patch(
    ORDER_ENDPOINTS.address(orderId),
    address,
  )
  return response.data
}

export const requestReturn = async (orderId, returnRequest) => {
  if (shouldUseMockData) {
    return requestMockReturn(orderId, returnRequest)
  }

  const response = await httpClient.post(
    ORDER_ENDPOINTS.returns(orderId),
    returnRequest,
  )
  return response.data
}