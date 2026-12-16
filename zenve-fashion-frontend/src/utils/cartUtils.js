import { getFinalPrice } from './priceUtils'

export const freeDeliveryThreshold = 3000
export const standardDeliveryFee = 150

export const calculateCartSummary = (items) => {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const mrpTotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )
  const subtotal = items.reduce(
    (sum, item) => sum + getFinalPrice(item) * item.quantity,
    0,
  )
  const discount = mrpTotal - subtotal
  const deliveryFee =
    subtotal === 0 || subtotal >= freeDeliveryThreshold
      ? 0
      : standardDeliveryFee

  return {
    itemCount,
    mrpTotal,
    discount,
    deliveryFee,
    total: subtotal + deliveryFee,
  }
}