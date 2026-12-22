// import { findPromoCode } from '../data/promoCodes'
// import { getFinalPrice } from './priceUtils'

// export const freeDeliveryThreshold = 3000
// export const standardDeliveryFee = 150

// export const getItemOptionLabels = (item) =>
//   [
//     item.size && `Size ${item.size}`,
//     item.petSize && `Pet size ${item.petSize}`,
//     item.petCut &&
//       `${item.petCut === 'male' ? 'Male' : 'Female'} ${item.petType} cut`,
//   ].filter(Boolean)

// export const calculateCartSummary = (items, promoCode = '') => {
//   const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
//   const mrpTotal = items.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0,
//   )
//   const subtotal = items.reduce(
//     (sum, item) => sum + getFinalPrice(item) * item.quantity,
//     0,
//   )
//   const discount = mrpTotal - subtotal

//   const promo = promoCode ? findPromoCode(promoCode) : null
//   const isPromoEligible = Boolean(promo) && subtotal >= promo.minOrder

//   let promoDiscount = 0
//   if (isPromoEligible) {
//     promoDiscount =
//       promo.type === 'percent'
//         ? Math.round((subtotal * promo.value) / 100)
//         : Math.min(promo.value, subtotal)
//   }

//   const deliveryFee =
//     subtotal === 0 || subtotal >= freeDeliveryThreshold
//       ? 0
//       : standardDeliveryFee

//   return {
//     itemCount,
//     mrpTotal,
//     subtotal,
//     discount,
//     promoCode: isPromoEligible ? promo.code : '',
//     promoDiscount,
//     deliveryFee,
//     total: subtotal - promoDiscount + deliveryFee,
//   }
// }
import { findPromoCode } from '../data/promoCodes'
import { getFinalPrice } from './priceUtils'

export const freeDeliveryThreshold = 3000
export const standardDeliveryFee = 150

export const getItemOptionLabels = (item) =>
  [
    item.color && `Colour ${item.color}`,
    item.size && `Size ${item.size}`,
    item.petSize && `Pet size ${item.petSize}`,
    item.petCut &&
      `${item.petCut === 'male' ? 'Male' : 'Female'} ${item.petType} cut`,
  ].filter(Boolean)

export const calculateCartSummary = (items, promoCode = '') => {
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

  const promo = promoCode ? findPromoCode(promoCode) : null
  const isPromoEligible = Boolean(promo) && subtotal >= promo.minOrder

  let promoDiscount = 0
  if (isPromoEligible) {
    promoDiscount =
      promo.type === 'percent'
        ? Math.round((subtotal * promo.value) / 100)
        : Math.min(promo.value, subtotal)
  }

  const deliveryFee =
    subtotal === 0 || subtotal >= freeDeliveryThreshold
      ? 0
      : standardDeliveryFee

  return {
    itemCount,
    mrpTotal,
    subtotal,
    discount,
    promoCode: isPromoEligible ? promo.code : '',
    promoDiscount,
    deliveryFee,
    total: subtotal - promoDiscount + deliveryFee,
  }
}