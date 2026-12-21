export const PAYMENT_ENDPOINTS = {
  createOrder: "/payments/create-order",
  verify: "/payments/verify",
};

export const buildCreatePaymentPayload = ({
  amount,
  currency = "INR",
  receipt,
}) => ({
  amount: Math.round(amount * 100),
  currency,
  receipt,
});

export const buildVerifyPaymentPayload = ({
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature,
}) => ({
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature,
});

export const sampleCreatePaymentResponse = {
  razorpayOrderId: "order_Qz9x8a1b2c3d4e",
  amount: 1403900,
  currency: "INR",
  key: "rzp_test_xxxxxxxxxxxx",
};

export const sampleVerifyPaymentResponse = {
  verified: true,
  paymentId: "pay_Qz9x8a1b2c3d4e",
};
