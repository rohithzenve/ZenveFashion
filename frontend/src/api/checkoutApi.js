import httpClient from "./httpClient";
import { API } from "../config/api";

export const previewCheckout = async ({ addressId, couponCode }) =>
  (
    await httpClient.post(API.checkout.preview, {
      addressId,
      couponCode: couponCode || null,
    })
  ).data;

export const submitCheckout = async ({ addressId, couponCode }) =>
  (
    await httpClient.post(API.checkout.placeOrder, {
      addressId,
      couponCode: couponCode || null,
    })
  ).data;
