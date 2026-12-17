import { useEffect, useState } from 'react'
import { CartContext } from './cartContext'
import { findPromoCode } from '../data/promoCodes'
import { calculateCartSummary } from '../utils/cartUtils'
import { formatPrice } from '../utils/priceUtils'

const storageKey = 'cartState'
const maxQuantity = 10
const emptyCart = { items: [], promoCode: '' }

const readStoredCart = () => {
  try {
    const storedValue = localStorage.getItem(storageKey)
    return storedValue ? JSON.parse(storedValue) : emptyCart
  } catch {
    return emptyCart
  }
}

function CartProvider({ children }) {
  const [items, setItems] = useState(() => readStoredCart().items || [])
  const [promoCode, setPromoCode] = useState(
    () => readStoredCart().promoCode || '',
  )

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ items, promoCode }))
    } catch {
      return
    }
  }, [items, promoCode])

  const summary = calculateCartSummary(items, promoCode)

  const addItem = (newItem) => {
    setItems((previous) => {
      const existingItem = previous.find(
        (item) => item.lineId === newItem.lineId,
      )

      if (!existingItem) {
        return [...previous, newItem]
      }

      return previous.map((item) =>
        item.lineId === newItem.lineId
          ? {
              ...item,
              quantity: Math.min(item.quantity + newItem.quantity, maxQuantity),
            }
          : item,
      )
    })
  }

  const updateQuantity = (lineId, quantity) => {
    setItems((previous) =>
      previous.map((item) =>
        item.lineId === lineId ? { ...item, quantity } : item,
      ),
    )
  }

  const removeItem = (lineId) => {
    setItems((previous) => previous.filter((item) => item.lineId !== lineId))
  }

  const clearCart = () => {
    setItems([])
    setPromoCode('')
  }

  const applyPromo = (code) => {
    const promo = findPromoCode(code)

    if (!promo) {
      return { success: false, message: 'Invalid promo code' }
    }

    const { subtotal } = calculateCartSummary(items, '')

    if (subtotal < promo.minOrder) {
      return {
        success: false,
        message: `${promo.code} needs a minimum order of ${formatPrice(promo.minOrder)}`,
      }
    }

    setPromoCode(promo.code)
    return { success: true, message: `${promo.code} applied` }
  }

  const removePromo = () => setPromoCode('')

  const value = {
    items,
    promoCode,
    summary,
    itemCount: summary.itemCount,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    applyPromo,
    removePromo,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider