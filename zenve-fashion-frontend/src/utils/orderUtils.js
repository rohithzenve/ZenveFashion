import { orderStages } from '../data/orderOptions'
import { formatPrice } from './priceUtils'

const dayInMs = 86400000
const inProgressStatuses = ['placed', 'packed', 'shipped', 'out_for_delivery']

export const returnWindowDays = 7

export const formatOrderDate = (value) =>
  new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

export const formatShortDate = (value) =>
  new Date(value).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })

export const formatDateTime = (value) =>
  new Date(value).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  })

export const getStatusLabel = (order) => {
  if (order.status === 'cancelled') return 'Cancelled'

  const stage = orderStages.find((item) => item.status === order.status)
  return stage ? stage.label : order.status
}

export const getStatusSummary = (order) => {
  if (order.status === 'delivered') {
    return `Delivered on ${formatOrderDate(order.deliveredAt)}`
  }
  if (order.status === 'cancelled') {
    return `Cancelled on ${formatOrderDate(order.cancelledAt)}`
  }
  if (order.status === 'out_for_delivery') {
    return 'Out for delivery, arriving today'
  }

  return `Arriving by ${formatShortDate(order.estimatedDelivery.to)}`
}

export const canCancelOrder = (order) =>
  order.status === 'placed' || order.status === 'packed'

export const canChangeAddress = (order) => canCancelOrder(order)

export const getReturnDeadline = (order) =>
  new Date(new Date(order.deliveredAt).getTime() + returnWindowDays * dayInMs)

export const isReturnWindowOpen = (order) =>
  order.status === 'delivered' &&
  Boolean(order.deliveredAt) &&
  Date.now() <= getReturnDeadline(order).getTime()

export const getItemReturn = (order, item) =>
  order.returns.find((itemReturn) => itemReturn.itemId === item.itemId) || null

export const getReturnSummary = (itemReturn) => {
  const requestedOn = formatOrderDate(itemReturn.requestedAt)

  if (itemReturn.type === 'exchange') {
    return `Exchange requested on ${requestedOn}. Pickup will be scheduled within 2 days.`
  }

  return `Return requested on ${requestedOn}. Refund of ${formatPrice(itemReturn.refundAmount)} to ${itemReturn.refundMethod.toLowerCase()} after pickup.`
}

export const matchesOrderFilter = (order, filter) => {
  if (filter === 'in_progress') return inProgressStatuses.includes(order.status)
  if (filter === 'delivered') return order.status === 'delivered'
  if (filter === 'cancelled') return order.status === 'cancelled'
  if (filter === 'returns') return order.returns.length > 0

  return true
}

export const matchesOrderSearch = (order, query) => {
  const text = query.trim().toLowerCase()

  if (!text) return true

  return (
    order.orderId.toLowerCase().includes(text) ||
    order.items.some((item) => item.name.toLowerCase().includes(text))
  )
}

export const toOrderAddress = (address) => ({
  fullName: address.fullName,
  phone: address.phone,
  pincode: address.pincode,
  addressLine: address.addressLine,
  city: address.city,
  state: address.state,
  type: address.type,
})