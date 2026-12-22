import { Link } from 'react-router-dom'
import { formatPrice } from '../../utils/priceUtils'
import {
  canCancelOrder,
  canChangeAddress,
  formatOrderDate,
  getStatusSummary,
} from '../../utils/orderUtils'
import OrderItemRow from './OrderItemRow'
import OrderStatusBadge from './OrderStatusBadge'
import { smallGoldButton, smallOutlineButton } from './orderButtonStyles'

function HeaderField({ label, value }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-wider text-muted">{label}</p>
      <p className="font-medium text-forest-900">{value ?? '—'}</p>
    </div>
  )
}

function OrderCard({ order, onAction }) {
  if (!order) return null

  const orderId = order.orderId ?? order.orderNumber ?? order.id
  const status = String(order.status ?? order.orderStatus ?? '').toLowerCase()
  const isTrackable = status !== 'delivered' && status !== 'cancelled'

  const summary = order.summary ?? {}
  const total =
    summary.total ??
    summary.totalAmount ??
    order.totalAmount ??
    order.total ??
    0

  const address = order.address ?? order.shippingAddress ?? {}
  const shipTo =
    address.fullName ??
    address.customerName ??
    order.customerName ??
    '—'

  const items = Array.isArray(order.items)
    ? order.items
    : Array.isArray(order.orderItems)
      ? order.orderItems
      : []

  const placedAt = order.placedAt ?? order.createdAt ?? order.orderDate

  return (
    <article className="border border-line bg-white">
      <div className="flex flex-wrap items-center gap-x-10 gap-y-3 border-b border-line bg-ivory px-5 py-4 text-sm">
        <HeaderField
          label="Order placed"
          value={placedAt ? formatOrderDate(placedAt) : '—'}
        />
        <HeaderField label="Total" value={formatPrice(Number(total) || 0)} />
        <HeaderField label="Ship to" value={shipTo} />
        <HeaderField label="Order ID" value={orderId ?? '—'} />

        {orderId != null && (
          <Link
            to={`/orders/${orderId}`}
            className="ml-auto text-sm font-medium text-forest-900 underline"
          >
            View order details
          </Link>
        )}
      </div>

      <div className="grid gap-6 p-5 md:grid-cols-[1fr_200px]">
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <OrderStatusBadge order={order} />
            <span className="text-sm text-forest-900">
              {getStatusSummary(order)}
            </span>
          </div>

          {items.length > 0 ? (
            <ul className="divide-y divide-line">
              {items.map((item, index) => (
                <OrderItemRow
                  key={item.itemId ?? item.orderItemId ?? `${item.productId ?? 'item'}-${index}`}
                  order={order}
                  item={item}
                  onAction={onAction}
                />
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">No item details available.</p>
          )}
        </div>

        <div className="flex flex-col items-stretch gap-2 md:items-end">
          {isTrackable && orderId != null && (
            <Link
              to={`/orders/${orderId}#tracking`}
              className={`${smallGoldButton} justify-center`}
            >
              Track order
            </Link>
          )}
          {canChangeAddress(order) && (
            <button
              type="button"
              onClick={() => onAction?.('address', order)}
              className={`${smallOutlineButton} justify-center`}
            >
              Change address
            </button>
          )}
          {canCancelOrder(order) && (
            <button
              type="button"
              onClick={() => onAction?.('cancel', order)}
              className={`${smallOutlineButton} justify-center`}
            >
              Cancel order
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default OrderCard