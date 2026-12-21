const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

export const createMockRazorpayOrder = async ({ amount }) => {
  await wait(400);

  return {
    razorpayOrderId: `order_mock_${Date.now()}`,
    amount: Math.round(amount * 100),
    currency: "INR",
    key: import.meta.env.VITE_RAZORPAY_KEY_ID || "",
  };
};

export const verifyMockRazorpayPayment = async ({
  razorpayOrderId,
  razorpayPaymentId,
}) => {
  await wait(300);

  return {
    verified: true,
    razorpayOrderId,
    paymentId: razorpayPaymentId || `pay_mock_${Date.now()}`,
  };
};
