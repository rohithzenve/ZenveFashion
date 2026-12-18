import { getStatusLabel } from '../../utils/orderUtils'

const badgeStyles = {
  placed: 'bg-amber-50 text-amber-700',
  packed: 'bg-amber-50 text-amber-700',
  shipped: 'bg-sky-50 text-sky-700',
  out_for_delivery: 'bg-indigo-50 text-indigo-700',
  delivered: 'bg-emerald-50 text-emerald-700',
  cancelled: 'bg-red-50 text-red-700',
}

function OrderStatusBadge({ order }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${badgeStyles[order.status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {getStatusLabel(order)}
    </span>
  )
}

export default OrderStatusBadge