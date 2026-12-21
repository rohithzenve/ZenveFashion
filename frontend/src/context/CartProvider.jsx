import { useEffect, useRef, useState } from 'react'
import { CartContext } from './cartContext'
import useAuth from '../hooks/useAuth'
import { findPromoCode } from '../data/promoCodes'
import { calculateCartSummary } from '../utils/cartUtils'
import { formatPrice } from '../utils/priceUtils'
import { fetchProductVariants } from '../api/productApi'
import { addCartItem, getCart, removeCartItem, updateCartItem } from '../api/cartApi'
import { API_CONFIG } from '../config/api'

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

const same = (a, b) => String(a ?? '').toLowerCase() === String(b ?? '').toLowerCase()
const pickVariant = (variants, size) =>
  variants.find((v) => same(v.size ?? v.humanSize, size)) ?? variants[0]

// backend cart lines come in a few shapes, map them to the line the UI uses
const fromServer = (row) => {
  const p = row.product ?? {}
  const price = Number(row.mrp ?? p.mrp ?? row.unitPrice ?? row.price ?? p.price ?? 0)
  return {
    lineId: `srv-${row.cartItemId ?? row.itemId ?? row.id}`,
    serverItemId: row.cartItemId ?? row.itemId ?? row.id,
    variantId: row.variantId,
    productId: row.productId ?? p.id,
    name: row.productName ?? row.name ?? p.name ?? 'Product',
    brand: row.brand ?? p.brand ?? '',
    image: row.image ?? row.imageUrl ?? p.image ?? '',
    price,
    discountPercent: Number(row.discountPercent ?? 0),
    quantity: Number(row.quantity ?? 1),
    size: row.size ?? '',
    petSize: '',
    petType: '',
    petCut: '',
  }
}

function CartProvider({ children }) {
  const { user, isAuthenticated } = useAuth()
  const userId = user?.userId ?? user?.id
  const canSync = isAuthenticated && Boolean(userId) && !API_CONFIG.USE_MOCK

  const [items, setItems] = useState(() => readStoredCart().items || [])
  const [promoCode, setPromoCode] = useState(() => readStoredCart().promoCode || '')
  const loadedFor = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ items, promoCode }))
    } catch {
      return
    }
  }, [items, promoCode])

  // after login, show what is already saved in the backend cart
  useEffect(() => {
    if (!canSync || loadedFor.current === userId) return
    loadedFor.current = userId
    getCart(userId)
      .then((data) => {
        const rows = Array.isArray(data) ? data : data?.items || data?.cartItems || []
        if (!rows.length) return
        setItems((local) => {
          const serverLines = rows.map(fromServer)
          const extra = local.filter((l) => !serverLines.some((s) => s.productId === l.productId && same(s.size, l.size)))
          return [...serverLines, ...extra]
        })
      })
      .catch((err) => console.warn('Could not load saved cart:', err.message))
  }, [canSync, userId])

  const summary = calculateCartSummary(items, promoCode)

  const pushToServer = async (line) => {
    if (!canSync || !line.productId) return
    try {
      const variants = await fetchProductVariants(line.productId)
      const variant = pickVariant(variants, line.size)
      const variantId = variant?.variantId ?? variant?.id
      if (!variantId) return
      const saved = await addCartItem(userId, { variantId, quantity: line.quantity })
      const serverItemId = saved?.cartItemId ?? saved?.itemId ?? saved?.id
      setItems((prev) => prev.map((i) => (i.lineId === line.lineId ? { ...i, variantId, serverItemId } : i)))
    } catch (err) {
      console.warn('Cart sync failed, item kept on this device:', err.message)
    }
  }

  const addItem = (newItem) => {
    setItems((previous) => {
      const existingItem = previous.find((item) => item.lineId === newItem.lineId)
      if (!existingItem) return [...previous, newItem]
      return previous.map((item) =>
        item.lineId === newItem.lineId
          ? { ...item, quantity: Math.min(item.quantity + newItem.quantity, maxQuantity) }
          : item,
      )
    })
    if (!items.some((i) => i.lineId === newItem.lineId)) pushToServer(newItem)
  }

  const updateQuantity = (lineId, quantity) => {
    const line = items.find((i) => i.lineId === lineId)
    setItems((previous) => previous.map((item) => (item.lineId === lineId ? { ...item, quantity } : item)))
    if (canSync && line?.serverItemId) updateCartItem(userId, line.serverItemId, quantity).catch(() => {})
  }

  const removeItem = (lineId) => {
    const line = items.find((i) => i.lineId === lineId)
    setItems((previous) => previous.filter((item) => item.lineId !== lineId))
    if (canSync && line?.serverItemId) removeCartItem(userId, line.serverItemId).catch(() => {})
  }

  const clearCart = () => {
    setItems([])
    setPromoCode('')
  }

  const applyPromo = (code) => {
    const promo = findPromoCode(code)
    if (!promo) return { success: false, message: 'Invalid promo code' }

    const { subtotal } = calculateCartSummary(items, '')
    if (subtotal < promo.minOrder) {
      return { success: false, message: `${promo.code} needs a minimum order of ${formatPrice(promo.minOrder)}` }
    }

    setPromoCode(promo.code)
    return { success: true, message: `${promo.code} applied` }
  }

  const removePromo = () => setPromoCode('')

  const value = { items, promoCode, summary, itemCount: summary.itemCount, addItem, updateQuantity, removeItem, clearCart, applyPromo, removePromo }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
