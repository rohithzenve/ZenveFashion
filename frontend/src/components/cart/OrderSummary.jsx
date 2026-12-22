import { formatPrice, getFinalPrice } from "../../utils/priceUtils";
import { getItemOptionLabels } from "../../utils/cartUtils";
import SummaryRows from "./SummaryRows";

function OrderSummary({ items, summary }) {
  return (
    <aside className="h-fit border border-line bg-ivory p-6 lg:sticky lg:top-40">
      <h2 className="font-display text-2xl font-semibold text-forest-900">
        Order summary
      </h2>

      <ul className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">
        {items.map((item) => (
          <li key={item.lineId} className="flex gap-3">
            <div className="h-16 w-14 shrink-0 overflow-hidden bg-white">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name || "Product"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-muted">
                  No image
                </div>
              )}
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
              {formatPrice(getFinalPrice(item) * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <SummaryRows summary={summary} />
      </div>
    </aside>
  );
}

export default OrderSummary;
