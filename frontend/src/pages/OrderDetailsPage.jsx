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
import OrderActionModals from "../components/orders/OrderActionModals";
import OrderItemRow from "../components/orders/OrderItemRow";
import OrderStatusBadge from "../components/orders/OrderStatusBadge";
import TrackingTimeline from "../components/orders/TrackingTimeline";
import { smallOutlineButton } from "../components/orders/orderButtonStyles";

function Card({ id, title, action, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-44 border border-line bg-white p-5"
    >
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
  const { order, isLoading, errorMessage, reload } =
    useOrderDetail(orderId);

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

  // Backend order items
  const items = Array.isArray(order.items)
    ? order.items
    : Array.isArray(order.orderItems)
      ? order.orderItems
      : [];

  // Backend sends address fields directly on the order
  const address = order.address ?? order.shippingAddress ?? {};

  const addressName =
    address.fullName ??
    address.customerName ??
    order.customerName ??
    "Customer";

  const addressLine =
    address.addressLine ??
    address.addressLine1 ??
    address.address_line1 ??
    order.addressLine1 ??
    "";

  const addressLine2 =
    address.addressLine2 ?? order.addressLine2 ?? "";

  const city = address.city ?? order.city ?? "";
  const stateName = address.state ?? order.state ?? "";

  const pincode =
    address.pincode ??
    address.postalCode ??
    address.postal_code ??
    order.postalCode ??
    "";

  const country = address.country ?? order.country ?? "";

  const phone =
    address.phone ??
    order.customerPhone ??
    "";

  // Backend sends monetary fields directly on the order
  const subtotal = Number(order.subtotal ?? 0);
  const deliveryAmount = Number(order.shippingAmount ?? 0);
  const discount = Number(order.discountAmount ?? 0);
  const total = Number(order.totalAmount ?? 0);

  // Delivery dates are optional in the current API response
  const delivery = order.estimatedDelivery ?? {};

  const deliveryFrom =
    delivery.from ??
    order.estimatedDeliveryFrom ??
    order.estimated_delivery_from ??
    null;

  const deliveryTo =
    delivery.to ??
    order.estimatedDeliveryDate ??
    order.estimatedDeliveryTo ??
    order.estimated_delivery_date ??
    null;

  const orderNumber =
    order.orderNumber ?? order.orderId ?? order.id ?? orderId;

  const status = String(
    order.status ?? order.orderStatus ?? ""
  ).toLowerCase();

  const paymentMethodValue =
    order.paymentMethod ?? order.payment_method ?? "";

  const paymentMethod = paymentMethods.find(
    (option) =>
      String(option.value).toLowerCase() ===
      String(paymentMethodValue).toLowerCase()
  );

  const paymentLabel =
    paymentMethodValue.toLowerCase() === "razorpay"
      ? "Online (Razorpay)"
      : paymentMethod
        ? paymentMethod.label
        : paymentMethodValue || "Not specified";

  const isTrackable =
    status !== "delivered" && status !== "cancelled";

  const placedAt =
    order.placedAt ??
    order.createdAt ??
    order.orderDate ??
    null;

  const handleAction = (type, item = null) => {
    setModal({ type, order, item });
  };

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
            Order {orderNumber}
          </h1>

          <p className="mt-1 text-muted">
            Placed on{" "}
            {placedAt ? formatOrderDate(placedAt) : "Date unavailable"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <OrderStatusBadge order={order} />

          {status !== "cancelled" && (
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
              <div className="mb-5 bg-ivory p-3 text-sm text-forest-900">
                <p className="font-medium">Estimated delivery</p>

                {deliveryFrom || deliveryTo ? (
                  <span className="font-semibold">
                    {deliveryFrom
                      ? formatShortDate(deliveryFrom)
                      : "To be confirmed"}
                    {" - "}
                    {deliveryTo
                      ? formatShortDate(deliveryTo)
                      : "To be confirmed"}
                  </span>
                ) : (
                  <p className="mt-1 text-muted">
                    Delivery date will be updated soon.
                  </p>
                )}
              </div>
            )}

            <TrackingTimeline order={order} />
          </Card>

          <Card title={`Items (${items.length})`}>
            {isReturnWindowOpen(order) && (
              <p className="mb-4 bg-ivory p-3 text-sm text-muted">
                Return or exchange is available until{" "}
                {formatOrderDate(getReturnDeadline(order))}
              </p>
            )}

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
                    item={{
                      ...item,
                      name:
                        item.productTitle ??
                        item.name ??
                        item.productName ??
                        "Product",
                      price: Number(
                        item.unitPrice ?? item.price ?? 0
                      ),
                      quantity: Number(item.quantity ?? 1),
                    }}
                    onAction={handleAction}
                  />
                ))}
              </ul>
            ) : (
              <p className="py-3 text-sm text-muted">
                Order item details are not available.
              </p>
            )}
          </Card>

          {order.refund && (
            <div className="border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
              Refund of{" "}
              {formatPrice(Number(order.refund.amount) || 0)}{" "}
              has been initiated to the{" "}
              {String(
                order.refund.method ?? "original payment method"
              ).toLowerCase()}.
              It usually takes 5 to 7 business days to reflect.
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
              {addressName}
            </p>

            <p className="text-sm text-muted">
              {[
                addressLine,
                addressLine2,
                city,
                stateName,
              ]
                .filter(Boolean)
                .join(", ")}

              {pincode ? ` - ${pincode}` : ""}

              {country ? `, ${country}` : ""}
            </p>

            {phone && (
              <p className="text-sm text-muted">
                Phone: {phone}
              </p>
            )}

            {!addressLine &&
              !city &&
              !stateName &&
              !pincode && (
                <p className="text-sm text-muted">
                  Address details are not available.
                </p>
              )}

            {!canChangeAddress(order) && status !== "cancelled" && (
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
              {paymentMethodValue.toLowerCase() === "cod"
                ? "Pay in cash on delivery"
                : order.paymentStatus === "SUCCESS"
                  ? "Payment received"
                  : `Payment status: ${order.paymentStatus ?? "Not available"}`}
            </p>

            {(order.paymentId ?? order.gatewayPaymentId) && (
              <p className="mt-1 text-xs text-muted">
                Transaction ID:{" "}
                {order.paymentId ?? order.gatewayPaymentId}
              </p>
            )}
          </Card>

          <Card title="Price details">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-3 text-muted">
                <span>Price ({items.length} item(s))</span>
                <span className="font-medium text-forest-900">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <div className="flex justify-between gap-3 text-muted">
                <span>Delivery</span>
                <span className="font-medium text-forest-900">
                  {formatPrice(deliveryAmount)}
                </span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between gap-3 text-muted">
                  <span>Discount</span>
                  <span className="font-medium text-forest-900">
                    -{formatPrice(discount)}
                  </span>
                </div>
              )}

              <div className="flex justify-between gap-3 border-t border-line pt-4 text-base font-semibold text-forest-900">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <OrderActionModals
        modal={modal}
        onClose={closeModal}
        onDone={reload}
      />
    </main>
  );
}

export default OrderDetailsPage;