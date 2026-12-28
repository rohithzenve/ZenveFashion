import httpClient, { getApiError } from "./httpClient";
import { API, API_CONFIG } from "../config/api";

import { getMockOrderById, cancelMockOrder } from "./mock/mockOrderApi";

export const placeOrder = async (orderInput) => {
  if (API_CONFIG.USE_MOCK) {
    throw new Error(
      "Mock order flow is not enabled for the connected backend.",
    );
  }

  const { address, items, summary, user, paymentMethod } = orderInput;

  if (!address) {
    throw new Error("Select a delivery address before placing your order.");
  }

  if (!items?.length) {
    throw new Error("Your cart is empty.");
  }

  const normalizedPaymentMethod = String(paymentMethod || "")
    .trim()
    .toLowerCase();

  if (!["razorpay", "cod"].includes(normalizedPaymentMethod)) {
    throw new Error("Please select a valid payment method.");
  }

  const payload = {
    customerName: address.fullName || user?.fullName || "",

    customerEmail: user?.email || "",

    customerPhone: address.phone || user?.phone || "",

    addressLine1: address.addressLine1 || address.addressLine || "",

    addressLine2: address.addressLine2 || "",

    city: address.city || "",
    state: address.state || "",
    postalCode: address.pincode || "",
    country: "India",

    paymentMethod: normalizedPaymentMethod,

    shippingAmount: Number(summary?.deliveryFee ?? 0),
    discountAmount: Number(summary?.promoDiscount ?? 0),

    items: items.map((item) => ({
      productId: item.productId,
      size: item.size || item.petSize || "",
      color: item.color || null,
      quantity: Number(item.quantity),
    })),
  };

  if (
    !payload.customerName ||
    !payload.customerEmail ||
    !payload.customerPhone ||
    !payload.addressLine1 ||
    !payload.city ||
    !payload.state ||
    !payload.postalCode ||
    !payload.country
  ) {
    throw new Error(
      "Please complete all required customer and delivery address details.",
    );
  }

  if (
    payload.items.some(
      (item) =>
        !item.productId ||
        !item.size ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1,
    )
  ) {
    throw new Error(
      "One or more cart items have invalid product, size, or quantity details.",
    );
  }

  try {
    const response = await httpClient.post(API.orders.create, payload);

    return response.data;
  } catch (error) {
    throw new Error(getApiError(error, "Unable to place order."));
  }
};

export const fetchOrders = async () => {
  try {
    const email = JSON.parse(localStorage.getItem("authUser") || "{}").email;

    const response = await httpClient.get(
      API.orders.byEmail(
        JSON.parse(localStorage.getItem("authUser") || "{}").email,
      ),
    );

    return response.data;
  } catch (error) {
    throw new Error(getApiError(error, "Unable to fetch orders."));
  }
};

export const fetchOrderById = async (id) => {
  if (API_CONFIG.USE_MOCK) {
    return getMockOrderById(id);
  }

  try {
    const response = await httpClient.get(API.orders.detail(id));

    return response.data;
  } catch (error) {
    throw new Error(getApiError(error, "Unable to fetch order."));
  }
};

export const fetchOrderByNumber = async (number) => {
  try {
    const response = await httpClient.get(API.orders.byNumber(number));

    return response.data;
  } catch (error) {
    throw new Error(getApiError(error, "Unable to fetch order."));
  }
};

export const fetchOrdersByEmail = async (email) => {
  try {
    const response = await httpClient.get(API.orders.byEmail(email));

    return response.data;
  } catch (error) {
    throw new Error(getApiError(error, "Unable to fetch customer orders."));
  }
};

export const cancelOrder = async (id, reason = "") => {
  if (API_CONFIG.USE_MOCK) {
    return cancelMockOrder(id);
  }

  try {
    const response = await httpClient.post(API.orders.cancel(id), { reason });

    return response.data;
  } catch (error) {
    throw new Error(getApiError(error, "Unable to cancel order."));
  }
};

export const fetchOrderHistory = async (id) => {
  try {
    const response = await httpClient.get(API.orders.history(id));

    return response.data;
  } catch (error) {
    throw new Error(getApiError(error, "Unable to fetch order history."));
  }
};

export const fetchOrderTracking = async (id) => {
  try {
    const response = await httpClient.get(API.orders.tracking(id));

    return response.data;
  } catch (error) {
    throw new Error(getApiError(error, "Unable to fetch order tracking."));
  }
};

export const requestRefund = async (id, refundData) => {
  try {
    const response = await httpClient.post(API.orders.refunds(id), refundData);

    return response.data;
  } catch (error) {
    throw new Error(getApiError(error, "Unable to request refund."));
  }
};

export const fetchRefunds = async (id) => {
  try {
    const response = await httpClient.get(API.orders.refunds(id));

    return response.data;
  } catch (error) {
    throw new Error(getApiError(error, "Unable to fetch refunds."));
  }
};

export const updateOrderAddress = async (id, addressData) => {
  try {
    const response = await httpClient.put(
      `${API.orders.detail(id)}/address`,
      addressData,
    );

    return response.data;
  } catch (error) {
    throw new Error(getApiError(error, "Unable to update order address."));
  }
};

export const requestReturn = async (id, returnData) => {
  try {
    const response = await httpClient.post(
      `${API.orders.detail(id)}/return`,
      returnData,
    );

    return response.data;
  } catch (error) {
    throw new Error(getApiError(error, "Unable to request return."));
  }
};
