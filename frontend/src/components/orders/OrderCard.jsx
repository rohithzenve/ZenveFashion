import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, CalendarDays, Package } from "lucide-react";
import { formatPrice } from "../../utils/priceUtils";
import {
  canCancelOrder,
  canChangeAddress,
  formatOrderDate,
  getStatusSummary,
} from "../../utils/orderUtils";
import OrderItemRow from "./OrderItemRow";
import OrderStatusBadge from "./OrderStatusBadge";
import { smallGoldButton, smallOutlineButton } from "./orderButtonStyles";

function OrderCard({ order, onAction }) {
  if (!order) return null;

  // DEBUG: Inspect the actual backend response.
  console.log("ORDER OBJECT:", order);

  const dateKeys = Object.keys(order).filter((key) => {
    const normalizedKey = key.toLowerCase();

    return (
      normalizedKey.includes("date") ||
      normalizedKey.includes("created") ||
      normalizedKey.includes("placed") ||
      normalizedKey.includes("time")
    );
  });

  console.log("ORDER DATE KEYS:", dateKeys);

  const orderId = order.orderId ?? order.orderNumber ?? order.id;

  const status = String(order.status ?? order.orderStatus ?? "").toLowerCase();

  const isDelivered = status === "delivered";
  const isCancelled = status === "cancelled";
  const isTrackable = !isDelivered && !isCancelled;

  const summary = order.summary ?? {};

  const total =
    summary.total ??
    summary.totalAmount ??
    order.totalAmount ??
    order.total ??
    0;

  const address = order.address ?? order.shippingAddress ?? {};

  const shipTo =
    address.fullName ?? address.customerName ?? order.customerName ?? "—";

  const items = Array.isArray(order.items)
    ? order.items
    : Array.isArray(order.orderItems)
      ? order.orderItems
      : [];

  // Existing supported date fields.
  const placedAt =
    order.placedAt ??
    order.createdAt ??
    order.orderDate ??
    order.created_at ??
    order.order_date ??
    order.orderedAt ??
    order.timestamp ??
    null;

  console.log("SELECTED ORDER DATE:", placedAt);

  const itemCount = items.reduce(
    (count, item) => count + Number(item.quantity ?? 1),
    0,
  );

  return (
    <article className="group overflow-hidden rounded-sm border border-line bg-white transition-colors duration-300 hover:border-forest-900/30">
      {/* Order Header */}
      <div className="bg-[#F7F6F0] px-5 py-4 md:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
            {/* Order Date */}
            <div>
              <div className="mb-1 flex items-center gap-1.5 text-muted">
                <CalendarDays size={13} />
                <p className="text-[10px] font-medium uppercase tracking-[0.14em]">
                  Order date
                </p>
              </div>

              <p className="text-sm font-medium text-forest-900">
                {placedAt ? formatOrderDate(placedAt) : "Date unavailable"}
              </p>
            </div>

            {/* Order Total */}
            <div>
              <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                Order total
              </p>

              <p className="text-sm font-semibold text-forest-900">
                {formatPrice(Number(total) || 0)}
              </p>
            </div>

            {/* Ship To */}
            <div>
              <div className="mb-1 flex items-center gap-1.5 text-muted">
                <MapPin size={13} />
                <p className="text-[10px] font-medium uppercase tracking-[0.14em]">
                  Ship to
                </p>
              </div>

              <p className="truncate text-sm font-medium text-forest-900">
                {shipTo}
              </p>
            </div>

            {/* Order Number */}
            <div>
              <div className="mb-1 flex items-center gap-1.5 text-muted">
                <Package size={13} />
                <p className="text-[10px] font-medium uppercase tracking-[0.14em]">
                  Order number
                </p>
              </div>

              <p className="truncate text-sm font-medium text-forest-900">
                {orderId ?? "—"}
              </p>
            </div>
          </div>

          {orderId != null && (
            <Link
              to={`/orders/${orderId}`}
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-forest-900 transition hover:text-gold-600"
            >
              Details
              <ArrowUpRight size={14} />
            </Link>
          )}
        </div>
      </div>

      {/* Order Content */}
      <div className="p-5 md:p-6">
        {/* Status */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <OrderStatusBadge order={order} />

            <span className="text-sm text-muted">
              {getStatusSummary(order)}
            </span>
          </div>

          <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </span>
        </div>

        {/* Products */}
        {items.length > 0 ? (
          <ul className="divide-y divide-line">
            {items.map((item, index) => (
              <OrderItemRow
                key={
                  item.itemId ??
                  item.orderItemId ??
                  `${item.productId ?? "item"}-${index}`
                }
                order={order}
                item={item}
                onAction={onAction}
              />
            ))}
          </ul>
        ) : (
          <p className="py-5 text-sm text-muted">No item details available.</p>
        )}

        {/* Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <div className="text-xs text-muted">
            {isCancelled
              ? "This order has been cancelled."
              : isDelivered
                ? "Thank you for shopping with Zenve."
                : getStatusSummary(order)}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {canChangeAddress(order) && (
              <button
                type="button"
                onClick={() => onAction?.("address", order)}
                className={`${smallOutlineButton} justify-center`}
              >
                Change address
              </button>
            )}

            {canCancelOrder(order) && (
              <button
                type="button"
                onClick={() => onAction?.("cancel", order)}
                className={`${smallOutlineButton} justify-center`}
              >
                Cancel order
              </button>
            )}

            {isTrackable && orderId != null && (
              <Link
                to={`/orders/${orderId}#tracking`}
                className={`${smallGoldButton} justify-center`}
              >
                Track order
                <ArrowUpRight size={14} />
              </Link>
            )}

            {isDelivered && orderId != null && (
              <Link
                to={`/orders/${orderId}`}
                className={`${smallOutlineButton} justify-center`}
              >
                View order
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default OrderCard;
