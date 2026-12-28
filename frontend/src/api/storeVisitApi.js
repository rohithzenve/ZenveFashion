import httpClient from "./httpClient";
import { API } from "../config/api";

export const getStores = async (city) => {
  const response = await httpClient.get(API.storeVisits.stores, {
    params: city ? { city } : {},
  });

  return response.data;
};

export const getAvailableSlots = async (storeId, date) => {
  const response = await httpClient.get(API.storeVisits.slots, {
    params: {
      storeId,
      ...(date ? { date } : {}),
    },
  });

  return response.data;
};

export const createStoreBooking = async (userId, payload) => {
  const response = await httpClient.post(API.storeVisits.root, payload, {
    params: { userId },
  });

  return response.data;
};

export const getStoreBookings = async (userId, status) => {
  const response = await httpClient.get(API.storeVisits.root, {
    params: {
      userId,
      ...(status ? { status } : {}),
    },
  });

  return response.data;
};

export const getStoreBooking = async (userId, bookingId) => {
  const response = await httpClient.get(API.storeVisits.detail(bookingId), {
    params: { userId },
  });

  return response.data;
};

export const updateStoreBooking = async (userId, bookingId, payload) => {
  const response = await httpClient.put(
    API.storeVisits.detail(bookingId),
    payload,
    {
      params: { userId },
    },
  );

  return response.data;
};
export const cancelStoreBooking = async (userId, bookingId) => {
  const response = await httpClient.patch(
    API.storeVisits.cancel(bookingId),
    null,
    {
      params: { userId },
    },
  );

  return response.data;
};
