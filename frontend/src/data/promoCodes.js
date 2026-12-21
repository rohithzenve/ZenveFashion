export const promoCodes = [
  {
    code: 'WELCOME10',
    type: 'percent',
    value: 10,
    minOrder: 0,
    description: '10% off on your order',
  },
  {
    code: 'FLAT500',
    type: 'flat',
    value: 500,
    minOrder: 5000,
    description: '₹500 off on orders above ₹5,000',
  },
]

export const findPromoCode = (code) =>
  promoCodes.find((promo) => promo.code === code.trim().toUpperCase()) || null