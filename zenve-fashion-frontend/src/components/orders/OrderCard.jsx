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
      <p className="font-medium text-forest-900">{value}</p>
    </div>
  )
}

function OrderCard({ order, onAction }) {
  const isTrackable =
    order.status !== 'delivered' && order.status !== 'cancelled'

  return (
    <article className="border border-line bg-white">
      <div className="flex flex-wrap items-center gap-x-10 gap-y-3 border-b border-line bg-ivory px-5 py-4 text-sm">
        <HeaderField
          label="Order placed"
          value={formatOrderDate(order.placedAt)}
        />
        <HeaderField label="Total" value={formatPrice(order.summary.total)} />
        <HeaderField label="Ship to" value={order.address.fullName} />
        <HeaderField label="Order ID" value={order.orderId} />

        <Link
          to={`/orders/${order.orderId}`}
          className="ml-auto text-sm font-medium text-forest-900 underline"
        >
          View order details
        </Link>
      </div>

      <div className="grid gap-6 p-5 md:grid-cols-[1fr_200px]">
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <OrderStatusBadge order={order} />
            <span className="text-sm text-forest-900">
              {getStatusSummary(order)}
            </span>
          </div>

          <ul className="divide-y divide-line">
            {order.items.map((item) => (
              <OrderItemRow
                key={item.itemId}
                order={order}
                item={item}
                onAction={onAction}
              />
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-stretch gap-2 md:items-end">
          {isTrackable && (
            <Link
              to={`/orders/${order.orderId}#tracking`}
              className={`${smallGoldButton} justify-center`}
            >
              Track order
            </Link>
          )}
          {canChangeAddress(order) && (
            <button
              type="button"
              onClick={() => onAction('address')}
              className={`${smallOutlineButton} justify-center`}
            >
              Change address
            </button>
          )}
          {canCancelOrder(order) && (
            <button
              type="button"
              onClick={() => onAction('cancel')}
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