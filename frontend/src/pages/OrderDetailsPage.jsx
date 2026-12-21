import { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft, Download } from "lucide-react";
import useOrderDetail from "../hooks/useOrderDetail";
import { paymentMethods } from "../data/paymentMethods";
import { downloadOrderInvoice } from "../utils/invoiceUtils";
import { formatPrice } from "../utils/priceUtils";
import {
  canCancelOrder,
  canChangeAddress,
  formatOrderDate,
  formatShortDate,
  getReturnDeadline,
  isReturnWindowOpen,
} from "../utils/orderUtils";
import { outlineDarkButton } from "../utils/uiStyles";
import SummaryRows from "../components/cart/SummaryRows";
import OrderActionModals from "../components/orders/OrderActionModals";
import OrderItemRow from "../components/orders/OrderItemRow";
import OrderStatusBadge from "../components/orders/OrderStatusBadge";
import TrackingTimeline from "../components/orders/TrackingTimeline";
import { smallOutlineButton } from "../components/orders/orderButtonStyles";

function Card({ id, title, action, children }) {
  return (
    <section id={id} className="scroll-mt-44 border border-line bg-white p-5">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="font-display text-2xl font-semibold text-forest-900">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function OrderDetailsPage() {
  const { orderId } = useParams();
  const { order, isLoading, errorMessage, reload } = useOrderDetail(orderId);
  const [modal, setModal] = useState(null);

  const closeModal = useCallback(() => setModal(null), []);

  if (isLoading) {
    return (
      <main className="mx-auto max-w-[1100px] px-4 py-10 md:px-8">
        <div className="h-96 animate-pulse bg-ivory" />
      </main>
    );
  }

  if (errorMessage || !order) {
    return (
      <main className="mx-auto max-w-[1100px] px-4 py-24 text-center md:px-8">
        <h1 className="font-display text-4xl font-medium text-forest-900">
          {errorMessage ? "Something went wrong" : "Order not found"}
        </h1>
        <p className="mb-8 mt-2 text-muted">
          {errorMessage || "We could not find this order."}
        </p>
        <Link to="/orders" className={outlineDarkButton}>
          Back to my orders
        </Link>
      </main>
    );
  }

  const handleAction = (type, item) => setModal({ type, order, item });
  const paymentMethod = paymentMethods.find(
    (option) => option.value === order.paymentMethod,
  );
  const paymentLabel =
    order.paymentMethod === "razorpay"
      ? "Online (Razorpay)"
      : paymentMethod
        ? paymentMethod.label
        : order.paymentMethod;

  const isTrackable =
    order.status !== "delivered" && order.status !== "cancelled";

  return (
    <main className="mx-auto max-w-[1100px] px-4 py-10 md:px-8 md:py-14">
      <Link
        to="/orders"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted transition hover:text-forest-900"
      >
        <ChevronLeft size={16} />
        Back to my orders
      </Link>

      <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-medium leading-tight text-forest-900 md:text-5xl">
            Order {order.orderId}
          </h1>
          <p className="mt-1 text-muted">
            Placed on {formatOrderDate(order.placedAt)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <OrderStatusBadge order={order} />
          {order.status !== "cancelled" && (
            <button
              type="button"
              onClick={() => downloadOrderInvoice(order)}
              className={smallOutlineButton}
            >
              <span className="flex items-center gap-1.5">
                <Download size={14} />
                <span>Download invoice</span>
              </span>
            </button>
          )}
          {canChangeAddress(order) && (
            <button
              type="button"
              onClick={() => handleAction("address")}
              className={smallOutlineButton}
            >
              Change address
            </button>
          )}
          {canCancelOrder(order) && (
            <button
              type="button"
              onClick={() => handleAction("cancel")}
              className={smallOutlineButton}
            >
              Cancel order
            </button>
          )}
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <Card id="tracking" title="Order tracking">
            {isTrackable && (
              <p className="mb-5 bg-ivory p-3 text-sm text-forest-900">
                Estimated delivery:{" "}
                <span className="font-semibold">
                  {formatShortDate(order.estimatedDelivery.from)} -{" "}
                  {formatShortDate(order.estimatedDelivery.to)}
                </span>
              </p>
            )}
            <TrackingTimeline order={order} />
          </Card>

          <Card title={`Items (${order.items.length})`}>
            {isReturnWindowOpen(order) && (
              <p className="mb-4 bg-ivory p-3 text-sm text-muted">
                Return or exchange is available until{" "}
                {formatOrderDate(getReturnDeadline(order))}.
              </p>
            )}
            <ul className="divide-y divide-line">
              {order.items.map((item) => (
                <OrderItemRow
                  key={item.itemId}
                  order={order}
                  item={item}
                  onAction={handleAction}
                />
              ))}
            </ul>
          </Card>

          {order.refund && (
            <div className="border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
              Refund of {formatPrice(order.refund.amount)} has been initiated to
              the {order.refund.method.toLowerCase()}. It usually takes 5 to 7
              business days to reflect.
            </div>
          )}
        </div>

        <div className="space-y-6">
          <Card
            title="Delivery address"
            action={
              canChangeAddress(order) && (
                <button
                  type="button"
                  onClick={() => handleAction("address")}
                  className="text-sm font-medium text-forest-900 underline"
                >
                  Change
                </button>
              )
            }
          >
            <p className="text-sm font-semibold text-forest-900">
              {order.address.fullName}
            </p>
            <p className="text-sm text-muted">
              {order.address.addressLine}, {order.address.city},{" "}
              {order.address.state} - {order.address.pincode}
            </p>
            <p className="text-sm text-muted">Phone: {order.address.phone}</p>
            {!canChangeAddress(order) && order.status !== "cancelled" && (
              <p className="mt-3 text-xs text-muted">
                The address cannot be changed after the order is shipped.
              </p>
            )}
          </Card>

          <Card title="Payment">
            <p className="text-sm font-medium text-forest-900">
              {paymentLabel}
            </p>
            <p className="text-sm text-muted">
              {order.paymentMethod === "cod"
                ? "Pay in cash on delivery"
                : "Payment received"}
            </p>
            {order.paymentId && (
              <p className="mt-1 text-xs text-muted">
                Transaction ID: {order.paymentId}
              </p>
            )}
          </Card>

          <Card title="Price details">
            <SummaryRows summary={order.summary} />
          </Card>
        </div>
      </div>

      <OrderActionModals modal={modal} onClose={closeModal} onDone={reload} />
    </main>
  );
}

export default OrderDetailsPage;
