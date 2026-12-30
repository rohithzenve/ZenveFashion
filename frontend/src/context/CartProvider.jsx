import { useEffect, useState } from "react";
import { CartContext } from "./cartContext";
import useAuth from "../hooks/useAuth";
import { findPromoCode } from "../data/promoCodes";
import { calculateCartSummary } from "../utils/cartUtils";
import { formatPrice } from "../utils/priceUtils";
import { fetchProductVariants } from "../api/productApi";
import {
  addCartItem,
  getCart,
  removeCartItem,
  updateCartItem,
} from "../api/cartApi";
import { API_CONFIG } from "../config/api";

const emptyCart = { items: [], promoCode: "" };

const getStorageKey = (userId) => `cartState_${userId}`;

const readStoredCart = (userId) => {
  try {
    if (!userId) return emptyCart;

    const storedValue = localStorage.getItem(getStorageKey(userId));
    return storedValue ? JSON.parse(storedValue) : emptyCart;
  } catch {
    return emptyCart;
  }
};

const same = (a, b) =>
  String(a ?? "").toLowerCase() === String(b ?? "").toLowerCase();

const pickVariant = (variants, size, color) => {
  const list = Array.isArray(variants)
    ? variants
    : (variants?.items ?? variants?.variants ?? []);

  return (
    list.find(
      (v) =>
        same(v.size ?? v.humanSize, size) &&
        same(v.color ?? v.colour ?? v.colorName ?? v.color_name, color),
    ) ??
    list.find((v) => same(v.size ?? v.humanSize, size)) ??
    list[0]
  );
};

const fromServer = (row) => {
  const p = row.product ?? {};

  const price = Number(
    row.mrp ?? p.mrp ?? row.unitPrice ?? row.price ?? p.price ?? 0,
  );

  return {
    lineId: `srv-${row.itemId ?? row.cartItemId ?? row.id}`,
    serverItemId: row.itemId ?? row.cartItemId ?? row.id,
    variantId: row.variantId,
    productId: row.productId ?? p.id,
    name: row.title ?? row.productName ?? row.name ?? p.name ?? "Product",
    brand: row.brand ?? p.brand ?? "",
    color: row.color ?? row.colour ?? p.color ?? "",
    image: row.thumbnailUrl ?? row.image ?? row.imageUrl ?? p.image ?? "",
    price,
    discountPercent: Number(row.discountPercent ?? p.discountPercentage ?? 0),
    quantity: Number(row.quantity ?? 1),
    stock:
      row.stock ??
      row.availableQuantity ??
      row.available_quantity ??
      row.availableStock ??
      row.stockQuantity ??
      null,
    size: row.size ?? "",
    petSize: row.petSize ?? "",
    petType: "",
    petCut: "",
  };
};

function CartProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const userId = user?.userId ?? user?.id;
  const canSync = isAuthenticated && Boolean(userId) && !API_CONFIG.USE_MOCK;

  const [items, setItems] = useState([]);
  const [promoCode, setPromoCode] = useState("");
  const [cartOwnerId, setCartOwnerId] = useState(null);

  useEffect(() => {
    let cancelled = false;

    setCartOwnerId(null);
    setItems([]);
    setPromoCode("");

    if (!userId) {
      return () => {
        cancelled = true;
      };
    }

    const storedCart = readStoredCart(userId);

    if (!canSync) {
      setItems(storedCart.items || []);
      setPromoCode(storedCart.promoCode || "");
      setCartOwnerId(String(userId));

      return () => {
        cancelled = true;
      };
    }

    const loadUserCart = async () => {
      try {
        const data = await getCart();

        if (cancelled) return;

        const rows = Array.isArray(data)
          ? data
          : (data?.items ?? data?.cartItems ?? []);

        setItems(rows.map(fromServer));
        setPromoCode(data?.summary?.couponCode ?? "");
        setCartOwnerId(String(userId));
      } catch (err) {
        if (cancelled) return;

        console.warn("Could not load saved cart:", err.message);

        setItems(storedCart.items || []);
        setPromoCode(storedCart.promoCode || "");
        setCartOwnerId(String(userId));
      }
    };

    loadUserCart();

    return () => {
      cancelled = true;
    };
  }, [canSync, userId]);

  useEffect(() => {
    if (!userId || cartOwnerId !== String(userId)) return;

    try {
      localStorage.setItem(
        getStorageKey(userId),
        JSON.stringify({ items, promoCode }),
      );
    } catch {
      return;
    }
  }, [items, promoCode, userId, cartOwnerId]);

  const summary = calculateCartSummary(items, promoCode);

  const pushToServer = async (line) => {
    if (!canSync || !line.productId) return;

    try {
      const variants = await fetchProductVariants(line.productId);

      const variant = pickVariant(
        variants,
        line.size || line.petSize,
        line.color,
      );
      const variantId = variant?.variantId ?? variant?.id;
      const variantStock =
        variant?.stock ??
        variant?.availableQuantity ??
        variant?.available_quantity ??
        variant?.stockQuantity ??
        variant?.availableStock ??
        line.stock ??
        null;

      if (!variantId) {
        throw new Error("No valid variant ID found");
      }

      const saved = await addCartItem({
        variantId: Number(variantId),
        quantity: line.quantity,
      });

      const rows = Array.isArray(saved)
        ? saved
        : (saved?.items ?? saved?.cartItems ?? []);

      const savedLine = rows.find(
        (row) => Number(row.variantId) === Number(variantId),
      );

      const serverItemId =
        savedLine?.itemId ?? savedLine?.cartItemId ?? savedLine?.id;

      setItems((previous) =>
        previous.map((item) =>
          item.lineId === line.lineId
            ? { ...item, variantId, serverItemId, stock: variantStock }
            : item,
        ),
      );
    } catch (error) {
      console.error(
        "BACKEND CART SAVE FAILED:",
        error.response?.data ?? error.message,
      );
    }
  };

  const addItem = async (newItem) => {
    const existingItem = items.find((item) => item.lineId === newItem.lineId);

    if (existingItem) {
      const itemStock = newItem.stock ?? existingItem.stock ?? null;
      const updatedQuantity =
        itemStock !== null && Number(itemStock) > 0
          ? Math.min(
              existingItem.quantity + newItem.quantity,
              Number(itemStock),
            )
          : existingItem.quantity + newItem.quantity;

      setItems((previous) =>
        previous.map((item) =>
          item.lineId === newItem.lineId
            ? { ...item, quantity: updatedQuantity, stock: itemStock }
            : item,
        ),
      );

      if (canSync && existingItem.serverItemId) {
        await updateCartItem(existingItem.serverItemId, updatedQuantity);
      }

      return;
    }

    setItems((previous) => [...previous, newItem]);

    await pushToServer(newItem);
  };

  const updateQuantity = (lineId, quantity) => {
    const line = items.find((item) => item.lineId === lineId);

    setItems((previous) =>
      previous.map((item) =>
        item.lineId === lineId ? { ...item, quantity } : item,
      ),
    );

    if (canSync && line?.serverItemId) {
      updateCartItem(line.serverItemId, quantity).catch((error) =>
        console.error(
          "Could not update cart item:",
          error.response?.data ?? error.message,
        ),
      );
    }
  };

  const removeItem = (lineId) => {
    const line = items.find((item) => item.lineId === lineId);

    setItems((previous) => previous.filter((item) => item.lineId !== lineId));

    if (canSync && line?.serverItemId) {
      removeCartItem(line.serverItemId).catch((error) =>
        console.error(
          "Could not remove cart item:",
          error.response?.data ?? error.message,
        ),
      );
    }
  };

  const clearCart = () => {
    setItems([]);
    setPromoCode("");
  };

  const applyPromo = (code) => {
    const promo = findPromoCode(code);

    if (!promo) {
      return {
        success: false,
        message: "Invalid promo code",
      };
    }

    const { subtotal } = calculateCartSummary(items, "");

    if (subtotal < promo.minOrder) {
      return {
        success: false,
        message: `${promo.code} needs a minimum order of ${formatPrice(promo.minOrder)}`,
      };
    }

    setPromoCode(promo.code);

    return {
      success: true,
      message: `${promo.code} applied`,
    };
  };

  const removePromo = () => setPromoCode("");

  const value = {
    items,
    promoCode,
    summary,
    itemCount: summary.itemCount,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    applyPromo,
    removePromo,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export default CartProvider;
