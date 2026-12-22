
import { orderStages } from '../data/orderOptions'
import { formatPrice } from './priceUtils'

const dayInMs = 86400000
const inProgressStatuses = ['placed', 'packed', 'shipped', 'out_for_delivery']

const normalizeStatus = (order) =>
  String(order?.status ?? order?.orderStatus ?? '').toLowerCase()

const validDate = (value) => {
  if (!value) return null
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

export const returnWindowDays = 7

export const formatOrderDate = (value) => {
  const date = validDate(value)
  return date
    ? date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : 'Date unavailable'
}

export const formatShortDate = (value) => {
  const date = validDate(value)
  return date
    ? date.toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      })
    : 'Date unavailable'
}

export const formatDateTime = (value) => {
  const date = validDate(value)
  return date
    ? date.toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        hour: 'numeric',
        minute: '2-digit',
      })
    : 'Date unavailable'
}

export const getStatusLabel = (order) => {
  const status = normalizeStatus(order)

  if (status === 'cancelled') return 'Cancelled'

  const stage = orderStages.find(
    (item) => String(item.status).toLowerCase() === status
  )

  return stage
    ? stage.label
    : status
      ? status.replaceAll('_', ' ')
      : 'Status unavailable'
}

export const getStatusSummary = (order) => {
  const status = normalizeStatus(order)

  if (status === 'delivered') {
    return order?.deliveredAt
      ? `Delivered on ${formatOrderDate(order.deliveredAt)}`
      : 'Order delivered'
  }

  if (status === 'cancelled') {
    return order?.cancelledAt
      ? `Cancelled on ${formatOrderDate(order.cancelledAt)}`
      : 'Order cancelled'
  }

  if (status === 'out_for_delivery') {
    return 'Out for delivery, arriving today'
  }

  const estimatedTo =
    order?.estimatedDelivery?.to ??
    order?.estimatedDeliveryDate ??
    order?.estimated_delivery_date ??
    order?.shipment?.estimatedDeliveryDate

  return estimatedTo
    ? `Arriving by ${formatShortDate(estimatedTo)}`
    : 'Delivery date will be updated soon'
}

export const canCancelOrder = (order) => {
  const status = normalizeStatus(order)
  return status === 'placed' || status === 'packed'
}

export const canChangeAddress = (order) =>
  canCancelOrder(order)

export const getReturnDeadline = (order) => {
  const deliveredAt = validDate(order?.deliveredAt)

  return deliveredAt
    ? new Date(deliveredAt.getTime() + returnWindowDays * dayInMs)
    : null
}

export const isReturnWindowOpen = (order) => {
  const deadline = getReturnDeadline(order)

  return (
    normalizeStatus(order) === 'delivered' &&
    Boolean(deadline) &&
    Date.now() <= deadline.getTime()
  )
}

export const getItemReturn = (order, item) =>
  (Array.isArray(order?.returns)
    ? order.returns.find(
        (itemReturn) =>
          (itemReturn.itemId ?? itemReturn.orderItemId) ===
          (item?.itemId ?? item?.orderItemId)
      )
    : null) || null

export const getReturnSummary = (itemReturn) => {
  if (!itemReturn) return 'Return information unavailable'

  const requestedOn = itemReturn.requestedAt
    ? formatOrderDate(itemReturn.requestedAt)
    : 'an unknown date'

  if (itemReturn.type === 'exchange') {
    return `Exchange requested on ${requestedOn}. Pickup will be scheduled within 2 days.`
  }

  const refundMethod = String(
    itemReturn.refundMethod ?? 'original payment method'
  ).toLowerCase()

  return `Return requested on ${requestedOn}. Refund of ${formatPrice(
    Number(itemReturn.refundAmount) || 0
  )} to ${refundMethod} after pickup.`
}

export const matchesOrderFilter = (order, filter) => {
  const status = normalizeStatus(order)
  const returns = Array.isArray(order?.returns) ? order.returns : []

  if (filter === 'in_progress') {
    return inProgressStatuses.includes(status)
  }

  if (filter === 'delivered') return status === 'delivered'
  if (filter === 'cancelled') return status === 'cancelled'
  if (filter === 'returns') return returns.length > 0

  return true
}

export const matchesOrderSearch = (order, query) => {
  const text = String(query ?? '').trim().toLowerCase()

  if (!text) return true

  const orderId = String(
    order?.orderId ?? order?.orderNumber ?? order?.id ?? ''
  ).toLowerCase()

  const items = Array.isArray(order?.items)
    ? order.items
    : Array.isArray(order?.orderItems)
      ? order.orderItems
      : []

  return (
    orderId.includes(text) ||
    items.some((item) =>
      String(
        item?.name ?? item?.productTitle ?? item?.title ?? ''
      )
        .toLowerCase()
        .includes(text)
    )
  )
}

export const toOrderAddress = (address = {}) => ({
  fullName: address.fullName ?? address.customerName ?? '',
  phone: address.phone ?? address.customerPhone ?? '',
  pincode: address.pincode ?? address.postalCode ?? '',
  addressLine: address.addressLine ?? address.addressLine1 ?? '',
  city: address.city ?? '',
  state: address.state ?? '',
  type: address.type ?? address.addressType ?? '',
})