import httpClient from "./httpClient";
import { API } from "../config/api";
export const getStores = async (city) =>
  (
    await httpClient.get(API.storeVisits.stores, {
      params: city ? { city } : {},
    })
  ).data;
export const getAvailableSlots = async (storeId, date) =>
  (
    await httpClient.get(API.storeVisits.slots, {
      params: { storeId, ...(date ? { date } : {}) },
    })
  ).data;
export const createStoreBooking = async (userId, payload) =>
  (await httpClient.post(API.storeVisits.root, payload, { params: { userId } }))
    .data;
export const getStoreBookings = async (userId, status) =>
  (
    await httpClient.get(API.storeVisits.root, {
      params: { userId, ...(status ? { status } : {}) },
    })
  ).data;
export const getStoreBooking = async (userId, bookingId) =>
  (
    await httpClient.get(API.storeVisits.detail(bookingId), {
      params: { userId },
    })
  ).data;
export const updateStoreBooking = async (userId, bookingId, payload) =>
  (
    await httpClient.put(API.storeVisits.detail(bookingId), payload, {
      params: { userId },
    })
  ).data;
export const cancelStoreBooking = async (userId, bookingId) =>
  (
    await httpClient.patch(API.storeVisits.cancel(bookingId), null, {
      params: { userId },
    })
  ).data;
