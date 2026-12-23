import httpClient from "./httpClient";
import { API } from "../config/api";

export const getCart = async () => {
  const response = await httpClient.get(API.cart.root);
  return response.data;
};

export const getCartSummary = async () => {
  const response = await httpClient.get(API.cart.summary);
  return response.data;
};

export const addCartItem = async (payload) => {
  const response = await httpClient.post(API.cart.items, payload);
  return response.data;
};

export const updateCartItem = async (itemId, quantity) => {
  const response = await httpClient.put(API.cart.item(itemId), { quantity });
  return response.data;
};

export const removeCartItem = async (itemId) => {
  const response = await httpClient.delete(API.cart.item(itemId));
  return response.data;
};

export const removeCartCoupon = async () => {
  const response = await httpClient.delete(API.cart.coupon);
  return response.data;
};
