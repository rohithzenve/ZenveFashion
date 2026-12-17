import { getFinalPrice } from '../../utils/priceUtils'

const storageKey = 'mockOrders'

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds))

const readStoredOrders = () => {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || []
  } catch {
    return []
  }
}

const saveOrder = (order) => {
  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify([order, ...readStoredOrders()]),
    )
  } catch {
    return
  }
}

export const createMockOrder = async ({
  items,
  address,
  paymentMethod,
  summary,
}) => {
  await wait(800)

  const order = {
    orderId: `ORD${Date.now()}`,
    status: 'placed',
    placedAt: new Date().toISOString(),
    paymentMethod,
    address,
    items: items.map((item) => ({
      productId: item.productId,
      name: item.name,
      image: item.image,
      quantity: item.quantity,
      size: item.size,
      petSize: item.petSize,
      petType: item.petType,
      petCut: item.petCut,
      unitPrice: getFinalPrice(item),
    })),
    summary: {
      itemCount: summary.itemCount,
      mrpTotal: summary.mrpTotal,
      discount: summary.discount,
      promoCode: summary.promoCode,
      promoDiscount: summary.promoDiscount,
      deliveryFee: summary.deliveryFee,
      total: summary.total,
    },
  }

  saveOrder(order)
  return order
}