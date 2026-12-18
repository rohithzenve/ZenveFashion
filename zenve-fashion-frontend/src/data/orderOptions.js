export const orderStages = [
  {
    status: 'placed',
    label: 'Order placed',
    description: 'We have received your order.',
  },
  {
    status: 'packed',
    label: 'Packed',
    description: 'Your items are packed and ready to ship.',
  },
  {
    status: 'shipped',
    label: 'Shipped',
    description: 'Your order is on its way.',
  },
  {
    status: 'out_for_delivery',
    label: 'Out for delivery',
    description: 'Your order will arrive today.',
  },
  {
    status: 'delivered',
    label: 'Delivered',
    description: 'Your order has been delivered.',
  },
]

export const orderFilterOptions = [
  { value: 'all', label: 'All orders' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'returns', label: 'Returns' },
]

export const cancelReasons = [
  'Ordered by mistake',
  'Found a better price elsewhere',
  'Delivery is taking too long',
  'Want to change the address or size',
  'Other',
]

export const returnReasons = [
  'Size is too small',
  'Size is too big',
  'Product is damaged or defective',
  'Received a different product',
  'Quality is not as expected',
  'Changed my mind',
]

export const returnTypes = [
  { value: 'return', label: 'Return for refund' },
  { value: 'exchange', label: 'Exchange for another size' },
]