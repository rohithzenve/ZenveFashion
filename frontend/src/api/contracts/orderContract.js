// export const ORDER_ENDPOINTS = {
//   create: "/orders",
//   list: "/orders",
//   detail: (orderId) => `/orders/${orderId}`,
//   cancel: (orderId) => `/orders/${orderId}/cancel`,
//   address: (orderId) => `/orders/${orderId}/address`,
//   returns: (orderId) => `/orders/${orderId}/returns`,
// };

// export const PRODUCT_REVIEW_ENDPOINT = (productId) =>
//   `/products/${productId}/reviews`;

// export const PAYMENT_METHOD_VALUES = ["upi", "card", "cod", "razorpay"];

// export const ORDER_STATUS_VALUES = [
//   "placed",
//   "packed",
//   "shipped",
//   "out_for_delivery",
//   "delivered",
//   "cancelled",
// ];

// export const buildOrderPayload = ({
//   items,
//   address,
//   promoCode,
//   paymentMethod,
//   paymentId,
//   razorpayOrderId,
//   razorpaySignature,
//   paymentStatus,
// }) => ({
//   items: items.map((item) => ({
//     productId: item.productId,
//     quantity: item.quantity,
//     size: item.size,
//     petSize: item.petSize,
//     petType: item.petType,
//     petCut: item.petCut,
//   })),
//   address: {
//     fullName: address.fullName,
//     phone: address.phone,
//     pincode: address.pincode,
//     addressLine: address.addressLine,
//     city: address.city,
//     state: address.state,
//     type: address.type,
//   },
//   promoCode: promoCode || null,
//   paymentMethod,
//   paymentId: paymentId || null,
//   razorpayOrderId: razorpayOrderId || null,
//   razorpaySignature: razorpaySignature || null,
//   paymentStatus:
//     paymentStatus || (paymentMethod === "cod" ? "pending" : "paid"),
// });
export const ORDER_ENDPOINTS = {
  create: '/orders',
  list: '/orders',
  detail: (orderId) => `/orders/${orderId}`,
  cancel: (orderId) => `/orders/${orderId}/cancel`,
  address: (orderId) => `/orders/${orderId}/address`,
  returns: (orderId) => `/orders/${orderId}/returns`,
}

export const PRODUCT_REVIEW_ENDPOINT = (productId) =>
  `/products/${productId}/reviews`

export const PAYMENT_METHOD_VALUES = ['upi', 'card', 'cod', 'razorpay']

export const ORDER_STATUS_VALUES = [
  'placed',
  'packed',
  'shipped',
  'out_for_delivery',
  'delivered',
  'cancelled',
]

export const buildOrderPayload = ({
  items,
  address,
  promoCode,
  paymentMethod,
  paymentId,
  razorpayOrderId,
  razorpaySignature,
  paymentStatus,
}) => ({
  items: items.map((item) => ({
    productId: item.productId,
    color: item.color || null,
    quantity: item.quantity,
    size: item.size,
    petSize: item.petSize,
    petType: item.petType,
    petCut: item.petCut,
  })),
  address: {
    fullName: address.fullName,
    phone: address.phone,
    pincode: address.pincode,
    addressLine: address.addressLine,
    city: address.city,
    state: address.state,
    type: address.type,
  },
  promoCode: promoCode || null,
  paymentMethod,
  paymentId: paymentId || null,
  razorpayOrderId: razorpayOrderId || null,
  razorpaySignature: razorpaySignature || null,
  paymentStatus:
    paymentStatus || (paymentMethod === 'cod' ? 'pending' : 'paid'),
})