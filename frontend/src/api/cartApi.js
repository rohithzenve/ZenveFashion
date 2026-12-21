import httpClient from "./httpClient";
import { API } from "../config/api";
const withUser = (userId) => ({ params: { userId } });
export const getCart = async (userId) =>
  (await httpClient.get(API.cart.root, withUser(userId))).data;
export const getCartSummary = async (userId) =>
  (await httpClient.get(API.cart.summary, withUser(userId))).data;
export const addCartItem = async (userId, payload) =>
  (await httpClient.post(API.cart.items, payload, withUser(userId))).data;
export const updateCartItem = async (userId, itemId, quantity) =>
  (await httpClient.put(API.cart.item(itemId), { quantity }, withUser(userId)))
    .data;
export const removeCartItem = async (userId, itemId) =>
  (await httpClient.delete(API.cart.item(itemId), withUser(userId))).data;
export const removeCartCoupon = async (userId) =>
  (await httpClient.delete(API.cart.coupon, withUser(userId))).data;
