import httpClient from "./httpClient";
import { API } from "../config/api";

export const validateCoupon = async (userId, couponCode) =>
  (
    await httpClient.post(
      API.coupons.validate,
      { couponCode },
      { params: { userId } },
    )
  ).data;

export const applyCoupon = async (userId, couponCode) =>
  (
    await httpClient.post(
      API.coupons.apply,
      { couponCode },
      { params: { userId } },
    )
  ).data;
