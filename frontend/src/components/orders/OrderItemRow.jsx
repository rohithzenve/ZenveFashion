import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Star, ImageOff } from "lucide-react";
import { fetchProductById } from "../../api/productApi";
import { getItemOptionLabels } from "../../utils/cartUtils";
import { formatPrice } from "../../utils/priceUtils";
import {
  getItemReturn,
  getReturnSummary,
  isReturnWindowOpen,
} from "../../utils/orderUtils";

import { smallGoldButton, smallOutlineButton } from "./orderButtonStyles";

function OrderItemRow({ order, item, onAction }) {
  const [imageUrl, setImageUrl] = useState(item?.productImage ?? null);
  const [imageFailed, setImageFailed] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);

  const productId = item?.productId;

  // Fetch product details using the existing Product API.
  useEffect(() => {
    if (!productId) return;

    let cancelled = false;

    const loadProductImage = async () => {
      try {
        setImageLoading(true);
        setImageFailed(false);

        const product = await fetchProductById(productId);

        if (cancelled) return;

        const thumbnail =
          product?.thumbnailUrl ??
          product?.image ??
          product?.imageUrl ??
          (Array.isArray(product?.imageUrls) ? product.imageUrls[0] : null);

        setImageUrl(thumbnail || null);
      } catch (error) {
        console.error(`Unable to load image for product ${productId}:`, error);

        if (!cancelled) {
          setImageUrl(null);
        }
      } finally {
        if (!cancelled) {
          setImageLoading(false);
        }
      }
    };

    loadProductImage();

    return () => {
      cancelled = true;
    };
  }, [productId]);

  if (!item) return null;

  const itemReturn = getItemReturn(order, item);

  const productName = item.productTitle ?? "Product";

  const quantity = Number(item.quantity ?? 1);
  const unitPrice = Number(item.unitPrice ?? 0);
  const totalPrice = Number(item.totalPrice ?? unitPrice * quantity);

  const optionLabels = [`Qty ${quantity}`, ...getItemOptionLabels(item)];

  const status = String(order.status ?? order.orderStatus ?? "").toLowerCase();

  const isDelivered = status === "delivered";
  const isCancelled = status === "cancelled";

  const canReturn = isReturnWindowOpen(order) && !itemReturn;

  const canBuyAgain = isDelivered || isCancelled;

  return (
    <li className="flex gap-4 py-4 first:pt-0 last:pb-0">
      {/* Product Image */}
      <Link
        to={productId ? `/product/${productId}` : "#"}
        onClick={(event) => {
          if (!productId) event.preventDefault();
        }}
        className="block w-20 shrink-0 sm:w-24"
      >
        <div className="aspect-[4/5] overflow-hidden bg-[#F5F3EC]">
          {imageUrl && !imageFailed ? (
            <img
              src={imageUrl}
              alt={productName}
              loading="lazy"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-muted">
              <ImageOff size={22} strokeWidth={1.3} />

              <span className="text-[10px]">
                {imageLoading ? "Loading..." : "No image"}
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* Product Details */}
      <div className="min-w-0 flex-1">
        <Link
          to={productId ? `/product/${productId}` : "#"}
          onClick={(event) => {
            if (!productId) event.preventDefault();
          }}
          className="font-display text-lg font-medium leading-tight text-forest-900 transition hover:text-gold-600"
        >
          {productName}
        </Link>

        <p className="mt-1 text-xs text-muted">{optionLabels.join(" · ")}</p>

        <p className="mt-2 text-sm font-semibold text-forest-900">
          {formatPrice(totalPrice)}
        </p>

        {/* Return Information */}
        {itemReturn && (
          <p className="mt-2 text-sm text-amber-700">
            {getReturnSummary(itemReturn)}
          </p>
        )}

        {/* Product Actions */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {isDelivered && !item.isReviewed && (
            <button
              type="button"
              onClick={() => onAction?.("review", item)}
              className={smallGoldButton}
            >
              <Star size={14} />
              Write a review
            </button>
          )}

          {isDelivered && item.isReviewed && (
            <span className="text-sm text-emerald-700">Review submitted</span>
          )}

          {canReturn && (
            <button
              type="button"
              onClick={() => onAction?.("return", item)}
              className={smallOutlineButton}
            >
              Return or exchange
            </button>
          )}

          {canBuyAgain && productId && (
            <Link to={`/product/${productId}`} className={smallOutlineButton}>
              Buy it again
            </Link>
          )}
        </div>
      </div>
    </li>
  );
}

export default OrderItemRow;
