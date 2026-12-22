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

  // API responses and locally-created checkout orders may use different field names.
  const address = order.address ?? order.shippingAddress ?? {};
  const items = Array.isArray(order.items)
    ? order.items
    : Array.isArray(order.orderItems)
      ? order.orderItems
      : [];

  const paymentMethodValue = order.paymentMethod ?? order.payment_method ?? "";
  const paymentMethod = paymentMethods.find(
    (option) => option.value === paymentMethodValue,
  );
  const paymentLabel =
    paymentMethodValue === "razorpay"
      ? "Online (Razorpay)"
      : paymentMethod
        ? paymentMethod.label
        : paymentMethodValue || "Not specified";

  const placedAt = order.placedAt ?? order.createdAt ?? order.orderDate;
  const parsedDate = placedAt ? new Date(placedAt) : new Date();
  const placedDate = Number.isNaN(parsedDate.getTime())
    ? "Not available"
    : parsedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });

  const orderNumber =
    order.orderId ?? order.orderNumber ?? order.id ?? "Not available";
  const addressName =
    address.fullName ?? address.customerName ?? order.customerName ?? "Customer";
  const addressLine1 =
    address.addressLine ?? address.addressLine1 ?? address.address_line1 ?? "";
  const city = address.city ?? order.city ?? "";
  const stateName = address.state ?? order.state ?? "";
  const pincode = address.pincode ?? address.postalCode ?? address.postal_code ?? "";
  const phone = address.phone ?? address.customerPhone ?? order.customerPhone ?? "";

  const summary = order.summary ?? {};
  const total =
    summary.total ??
    summary.totalAmount ??
    order.totalAmount ??
    order.total ??
    0;

  const canDownloadInvoice = Boolean(order && items.length);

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
            <p className="font-semibold text-forest-900">{orderNumber}</p>
          </div>
          <div>
            <p className="text-xs text-muted">Placed on</p>
            <p className="font-semibold text-forest-900">{placedDate}</p>
          </div>
          <div>
            <p className="text-xs text-muted">Payment</p>
            <p className="font-semibold text-forest-900">{paymentLabel}</p>
            {(order.paymentId ?? order.gatewayPaymentId) && (
              <p className="mt-0.5 truncate text-xs text-emerald-700">
                ID: {order.paymentId ?? order.gatewayPaymentId}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4 border-t border-line p-5 text-sm">
          <div>
            <p className="text-xs text-muted">Delivering to</p>
            <p className="font-semibold text-forest-900">{addressName}</p>
            <p className="text-muted">
              {[addressLine1, address.addressLine2, city, stateName]
                .filter(Boolean)
                .join(", ")}
              {pincode ? ` - ${pincode}` : ""}
            </p>
            {phone && <p className="text-muted">Phone: {phone}</p>}
            {!addressLine1 && !city && !stateName && !pincode && (
              <p className="text-muted">Address details are not available.</p>
            )}
          </div>

          <button
            type="button"
            onClick={() => downloadOrderInvoice(order)}
            disabled={!canDownloadInvoice}
            className={`${outlineDarkButton} disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <span className="flex items-center gap-2">
              <Download size={15} />
              <span>Download invoice</span>
            </span>
          </button>
        </div>

        {items.length > 0 ? (
          <ul className="space-y-4 border-t border-line p-5">
            {items.map((item, index) => {
              const quantity = Number(item.quantity ?? 1);
              const unitPrice = Number(item.unitPrice ?? item.price ?? 0);
              const itemName =
                item.name ?? item.productTitle ?? item.title ?? "Product";
              const itemKey =
                item.orderItemId ??
                item.cartItemId ??
                `${item.productId ?? itemName}-${item.size ?? item.selectedSize ?? ""}-${index}`;
              const optionLabels = getItemOptionLabels(item) ?? [];

              return (
                <li key={itemKey} className="flex gap-3">
                  <div className="h-16 w-14 shrink-0 overflow-hidden bg-ivory">
                    {item.image || item.imageUrl ? (
                      <img
                        src={item.image ?? item.imageUrl}
                        alt={itemName}
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-forest-900">
                      {itemName}
                    </p>
                    <p className="truncate text-xs text-muted">
                      {[`Qty ${quantity}`, ...optionLabels].join(" · ")}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-forest-900">
                    {formatPrice(unitPrice * quantity)}
                  </p>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="border-t border-line p-5 text-sm text-muted">
            Order item details are not available on this page.
          </div>
        )}

        <div className="flex items-center justify-between border-t border-line p-5">
          <span className="font-semibold text-forest-900">
            {paymentMethodValue === "cod" ? "Amount payable" : "Total"}
          </span>
          <span className="text-2xl font-semibold text-forest-900">
            {formatPrice(Number(total) || 0)}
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