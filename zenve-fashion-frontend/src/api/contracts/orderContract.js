export const ORDER_ENDPOINTS = {
  create: '/orders',
}

export const PAYMENT_METHOD_VALUES = ['upi', 'card', 'cod']

export const buildOrderPayload = ({
  items,
  address,
  promoCode,
  paymentMethod,
}) => ({
  items: items.map((item) => ({
    productId: item.productId,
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
})

export const sampleOrderResponse = {
  orderId: 'ORD1001',
  status: 'placed',
  placedAt: '2026-12-17T10:30:00.000Z',
  paymentMethod: 'cod',
  address: {
    fullName: 'Sample Name',
    phone: '9876543210',
    pincode: '560041',
    addressLine: '12, Sample Street, Jayanagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    type: 'home',
  },
  items: [
    {
      productId: 2,
      name: 'Twin Ivory Kurta Duo',
      image: 'https://example.com/images/product-2.jpg',
      quantity: 1,
      size: 'L',
      petSize: 'S',
      petType: 'dog',
      petCut: 'female',
      unitPrice: 14039,
    },
  ],
  summary: {
    itemCount: 1,
    mrpTotal: 17999,
    discount: 3960,
    promoCode: '',
    promoDiscount: 0,
    deliveryFee: 0,
    total: 14039,
  },
}