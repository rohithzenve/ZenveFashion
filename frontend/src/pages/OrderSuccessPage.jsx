import { Link, Navigate, useLocation } from "react-router-dom";
import { CheckCircle2, Download } from "lucide-react";
import { paymentMethods } from "../data/paymentMethods";
import { downloadOrderInvoice } from "../utils/invoiceUtils";
import { formatPrice } from "../utils/priceUtils";
import { getItemOptionLabels } from "../utils/cartUtils";
import { outlineDarkButton, primaryButton } from "../utils/uiStyles";

function OrderSuccessPage() {
  const { state } = useLocation();
  const order = state?.order;

  if (!order) {
    return <Navigate to="/shop" replace />;
  }

  const paymentMethod = paymentMethods.find(
    (option) => option.value === order.paymentMethod,
  );
  const paymentLabel =
    order.paymentMethod === "razorpay"
      ? "Online (Razorpay)"
      : paymentMethod
        ? paymentMethod.label
        : order.paymentMethod;

  const placedDate = new Date(order.placedAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <main className="mx-auto max-w-3xl px-4 py-14 md:py-20">
      <div className="text-center">
        <CheckCircle2 size={48} className="mx-auto text-emerald-700" />
        <h1 className="mt-4 font-display text-5xl font-medium text-forest-900">
          Order placed
        </h1>
        <p className="mt-2 text-muted">
          Thank you for shopping with us. Your order has been placed
          successfully.
        </p>
      </div>

      <section className="mt-10 border border-line">
        <div className="grid gap-4 bg-ivory p-5 text-sm sm:grid-cols-3">
          <div>
            <p className="text-xs text-muted">Order ID</p>
            <p className="font-semibold text-forest-900">{order.orderId}</p>
          </div>
          <div>
            <p className="text-xs text-muted">Placed on</p>
            <p className="font-semibold text-forest-900">{placedDate}</p>
          </div>
          <div>
            <p className="text-xs text-muted">Payment</p>
            <p className="font-semibold text-forest-900">{paymentLabel}</p>
            {order.paymentId && (
              <p className="mt-0.5 truncate text-xs text-emerald-700">
                ID: {order.paymentId}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4 border-t border-line p-5 text-sm">
          <div>
            <p className="text-xs text-muted">Delivering to</p>
            <p className="font-semibold text-forest-900">
              {order.address.fullName}
            </p>
            <p className="text-muted">
              {order.address.addressLine}, {order.address.city},{" "}
              {order.address.state} - {order.address.pincode}
            </p>
            <p className="text-muted">Phone: {order.address.phone}</p>
          </div>

          <button
            type="button"
            onClick={() => downloadOrderInvoice(order)}
            className={outlineDarkButton}
          >
            <span className="flex items-center gap-2">
              <Download size={15} />
              <span>Download invoice</span>
            </span>
          </button>
        </div>

        <ul className="space-y-4 border-t border-line p-5">
          {order.items.map((item) => (
            <li
              key={`${item.productId}-${item.size}-${item.petSize}-${item.petCut}`}
              className="flex gap-3"
            >
              <div className="h-16 w-14 shrink-0 overflow-hidden bg-ivory">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-forest-900">
                  {item.name}
                </p>
                <p className="truncate text-xs text-muted">
                  {[`Qty ${item.quantity}`, ...getItemOptionLabels(item)].join(
                    " · ",
                  )}
                </p>
              </div>
              <p className="text-sm font-medium text-forest-900">
                {formatPrice(item.unitPrice * item.quantity)}
              </p>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between border-t border-line p-5">
          <span className="font-semibold text-forest-900">
            {order.paymentMethod === "cod" ? "Amount payable" : "Total paid"}
          </span>
          <span className="text-2xl font-semibold text-forest-900">
            {formatPrice(order.summary.total)}
          </span>
        </div>
      </section>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Link to="/orders" className={outlineDarkButton}>
          View my orders
        </Link>
        <Link to="/shop" className={`${primaryButton} text-center`}>
          Continue shopping
        </Link>
      </div>
    </main>
  );
}

export default OrderSuccessPage;
