import httpClient from "./httpClient";
import {
  PAYMENT_ENDPOINTS,
  buildCreatePaymentPayload,
  buildVerifyPaymentPayload,
} from "./contracts/paymentContract";
import {
  createMockRazorpayOrder,
  verifyMockRazorpayPayment,
} from "./mock/mockPaymentApi";

const shouldUseMockData = import.meta.env.VITE_USE_MOCK !== "false";

export const createRazorpayOrder = async (payload) => {
  if (shouldUseMockData) {
    return createMockRazorpayOrder(payload);
  }

  const response = await httpClient.post(
    PAYMENT_ENDPOINTS.createOrder,
    buildCreatePaymentPayload(payload),
  );

  return response.data;
};

export const verifyRazorpayPayment = async (payload) => {
  if (shouldUseMockData) {
    return verifyMockRazorpayPayment(payload);
  }

  const response = await httpClient.post(
    PAYMENT_ENDPOINTS.verify,
    buildVerifyPaymentPayload(payload),
  );

  return response.data;
};
