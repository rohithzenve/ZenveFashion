const priceFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export const formatPrice = (amount) => priceFormatter.format(amount)

export const getFinalPrice = (product) => {
  const discountAmount = (product.price * product.discountPercent) / 100
  return Math.round(product.price - discountAmount)
}