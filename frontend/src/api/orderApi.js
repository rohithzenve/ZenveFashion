import httpClient, { getApiError } from "./httpClient";
import { API } from "../config/api";
import {
  getMockOrders,
  getMockOrderById,
  cancelMockOrder,
} from "./mock/mockOrderApi";
import { API_CONFIG } from "../config/api";

export const placeOrder = async (orderInput) => {
  if (API_CONFIG.USE_MOCK)
    throw new Error(
      "Mock order flow is not enabled for the connected backend.",
    );
  // Backend checkout consumes the server-side cart; the frontend sends only address and coupon.
  const addressId = orderInput.address?.addressId ?? orderInput.address?.id;
  if (!addressId)
    throw new Error(
      "Select a saved delivery address before placing the order.",
    );
  if (String(addressId).startsWith("tmp-"))
    throw new Error(
      "Your address is still being saved. Try again in a moment.",
    );
  try {
    return (
      await httpClient.post(API.checkout.placeOrder, {
        addressId,
        couponCode: orderInput.promoCode || null,
      })
    ).data;
  } catch (error) {
    throw new Error(getApiError(error, "Unable to place order."));
  }
};
export const fetchOrders = async (email) => {
  if (!email) throw new Error("Customer email is required to retrieve orders.");
  if (API_CONFIG.USE_MOCK) return getMockOrders();
  return (await httpClient.get(API.orders.byEmail(email))).data;
};
export const fetchOrderById = async (id) => {
  if (API_CONFIG.USE_MOCK) return getMockOrderById(id);
  try {
    return (await httpClient.get(API.orders.detail(id))).data;
  } catch (error) {
    if (error.response?.status === 404) return null;
    throw error;
  }
};
export const fetchOrderByNumber = async (number) =>
  (await httpClient.get(API.orders.byNumber(number))).data;
export const cancelOrder = async (id, reason) => {
  if (API_CONFIG.USE_MOCK) return cancelMockOrder(id, reason);
  return (await httpClient.post(API.orders.cancel(id), { reason })).data;
};
export const fetchOrderHistory = async (id) =>
  (await httpClient.get(API.orders.history(id))).data;
export const fetchOrderTracking = async (id) =>
  (await httpClient.get(API.orders.tracking(id))).data;
export const requestRefund = async (id, payload) =>
  (await httpClient.post(API.orders.refunds(id), payload)).data;
export const fetchRefunds = async (id) =>
  (await httpClient.get(API.orders.refunds(id))).data;
export const updateOrderAddress = async () => {
  throw new Error(
    "The backend does not expose an order-address update endpoint.",
  );
};
export const requestReturn = async () => {
  throw new Error(
    "The backend does not expose a return/exchange endpoint yet.",
  );
};
