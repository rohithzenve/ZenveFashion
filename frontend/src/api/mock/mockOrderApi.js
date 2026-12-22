import mockProducts from "./mockProducts";
import { orderStages } from "../../data/orderOptions";
import { calculateCartSummary } from "../../utils/cartUtils";
import { getFinalPrice } from "../../utils/priceUtils";

const ordersKey = "mockOrders";
const seededKey = "mockOrdersSeeded";
const reviewsKey = "userReviews";

const minuteInMs = 60000;
const hourInMs = 3600000;
const dayInMs = 86400000;

const demoStageOffsets = [0, 1, 3, 6, 9].map((minutes) => minutes * minuteInMs);
const standardStageOffsets = [0, 6, 24, 72, 76].map(
  (hours) => hours * hourInMs,
);

const sampleAddress = {
  fullName: "Sample Customer",
  phone: "9876543210",
  pincode: "560041",
  addressLine: "12, 4th Block, Jayanagar",
  city: "Bengaluru",
  state: "Karnataka",
  type: "home",
};

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

const readJson = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
};

const writeJson = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
};

const buildSeedItem = (
  orderId,
  index,
  productId,
  options = {},
  quantity = 1,
) => {
  const product = mockProducts.find((item) => item.id === productId);

  return {
    itemId: `${orderId}-${index + 1}`,
    productId,
    name: product.name,
    brand: product.brand,
    image: product.image,
    quantity,
    color:"",
    size: "",
    petSize: "",
    petType: product.petType || "",
    petCut: "",
    price: product.price,
    discountPercent: product.discountPercent,
    unitPrice: getFinalPrice(product),
    ...options,
  };
};

const buildSeedOrder = ({ orderId, daysAgo, status, paymentMethod, items }) => {
  const placedAtMs = Date.now() - daysAgo * dayInMs;
  const summary = calculateCartSummary(items, "");
  const order = {
    orderId,
    placedAt: new Date(placedAtMs).toISOString(),
    status,
    paymentMethod,
    paymentId: paymentMethod === "cod" ? "" : `pay_demo_${orderId}`,
    razorpayOrderId: "",
    paymentStatus: paymentMethod === "cod" ? "pending" : "paid",
    address: sampleAddress,
    items,
    summary,
    stageOffsetsMs: standardStageOffsets,
    simulateProgress: false,
    returns: [],
    refund: null,
  };

  if (status === "delivered") {
    order.deliveredAt = new Date(
      placedAtMs + standardStageOffsets[4],
    ).toISOString();
  }

  if (status === "cancelled") {
    order.cancelledAt = new Date(placedAtMs + 2 * hourInMs).toISOString();
    order.cancellationReason = "Ordered by mistake";
    order.refund =
      paymentMethod === "cod"
        ? null
        : {
            amount: summary.total,
            method: "Original payment method",
            status: "initiated",
          };
  }

  return order;
};

const buildSeedOrders = () => [
  buildSeedOrder({
    orderId: "ORD-DEMO-1001",
    daysAgo: 5,
    status: "delivered",
    paymentMethod: "upi",
    items: [
      buildSeedItem("ORD-DEMO-1001", 0, 3, { petSize: "S", petCut: "male" }),
      buildSeedItem("ORD-DEMO-1001", 1, 1, { size: "M" }),
    ],
  }),
  buildSeedOrder({
    orderId: "ORD-DEMO-1002",
    daysAgo: 25,
    status: "delivered",
    paymentMethod: "card",
    items: [buildSeedItem("ORD-DEMO-1002", 0, 8, { size: "L" })],
  }),
  buildSeedOrder({
    orderId: "ORD-DEMO-1003",
    daysAgo: 2,
    status: "shipped",
    paymentMethod: "cod",
    items: [
      buildSeedItem("ORD-DEMO-1003", 0, 2, {
        size: "L",
        petSize: "S",
        petCut: "female",
      }),
    ],
  }),
  buildSeedOrder({
    orderId: "ORD-DEMO-1004",
    daysAgo: 8,
    status: "cancelled",
    paymentMethod: "upi",
    items: [buildSeedItem("ORD-DEMO-1004", 0, 11, { size: "M" })],
  }),
];

const getStoredOrders = () => {
  if (!localStorage.getItem(seededKey)) {
    writeJson(ordersKey, [...buildSeedOrders(), ...readJson(ordersKey, [])]);
    writeJson(seededKey, true);
  }

  return readJson(ordersKey, []);
};

const buildTrackingEvents = (order) => {
  if (order.status === "cancelled") {
    return [
      {
        status: "placed",
        label: "Order placed",
        description: "We have received your order.",
        at: order.placedAt,
      },
      {
        status: "cancelled",
        label: "Order cancelled",
        description: order.cancellationReason
          ? `Reason: ${order.cancellationReason}`
          : "",
        at: order.cancelledAt,
      },
    ];
  }

  const placedAtMs = new Date(order.placedAt).getTime();
  const stageIndex = orderStages.findIndex(
    (stage) => stage.status === order.status,
  );

  return orderStages.slice(0, stageIndex + 1).map((stage, index) => ({
    status: stage.status,
    label: stage.label,
    description: stage.description,
    at: new Date(placedAtMs + order.stageOffsetsMs[index]).toISOString(),
  }));
};

const normaliseOrder = (order) => {
  const stageOffsetsMs = order.stageOffsetsMs || demoStageOffsets;
  const simulateProgress = order.simulateProgress ?? true;
  const placedAtMs = new Date(order.placedAt).getTime();
  let status = order.status;
  let deliveredAt = order.deliveredAt || null;

  if (simulateProgress && status !== "cancelled") {
    const elapsed = Date.now() - placedAtMs;
    const reachedIndex = stageOffsetsMs.reduce(
      (index, offset, offsetIndex) => (elapsed >= offset ? offsetIndex : index),
      0,
    );

    status = orderStages[reachedIndex].status;

    if (status === "delivered") {
      deliveredAt = new Date(placedAtMs + stageOffsetsMs[4]).toISOString();
    }
  }

  const userReviews = readJson(reviewsKey, []);
  const normalised = {
    ...order,
    status,
    deliveredAt,
    stageOffsetsMs,
    simulateProgress,
    returns: order.returns || [],
    refund: order.refund || null,
    estimatedDelivery: {
      from: new Date(placedAtMs + 3 * dayInMs).toISOString(),
      to: new Date(placedAtMs + 5 * dayInMs).toISOString(),
    },
    items: order.items.map((item, index) => ({
      ...item,
      itemId: item.itemId || `${order.orderId}-${index + 1}`,
      isReviewed: userReviews.some(
        (review) =>
          review.orderId === order.orderId &&
          review.productId === item.productId,
      ),
    })),
  };

  return { ...normalised, trackingEvents: buildTrackingEvents(normalised) };
};

const updateStoredOrder = (orderId, updater) => {
  const orders = getStoredOrders();
  const index = orders.findIndex((order) => order.orderId === orderId);

  if (index === -1) {
    throw new Error("Order not found");
  }

  const updatedOrder = updater(normaliseOrder(orders[index]));
  orders[index] = updatedOrder;
  writeJson(ordersKey, orders);

  return normaliseOrder(updatedOrder);
};

export const createMockOrder = async ({
  items,
  address,
  paymentMethod,
  paymentId,
  razorpayOrderId,
  paymentStatus,
  summary,
}) => {
  await wait(800);

  const orderId = `ORD${Date.now()}`;
  const order = {
    orderId,
    placedAt: new Date().toISOString(),
    status: "placed",
    paymentMethod,
    paymentId: paymentId || "",
    razorpayOrderId: razorpayOrderId || "",
    paymentStatus:
      paymentStatus || (paymentMethod === "cod" ? "pending" : "paid"),
    address,
    items: items.map((item, index) => ({
      itemId: `${orderId}-${index + 1}`,
      productId: item.productId,
      name: item.name,
      brand: item.brand,
      image: item.image,
      quantity: item.quantity,
      color: item.color || "",
      size: item.size,
      petSize: item.petSize,
      petType: item.petType,
      petCut: item.petCut,
      price: item.price,
      discountPercent: item.discountPercent,
      unitPrice: getFinalPrice(item),
    })),
    summary: { ...summary },
    simulateProgress: true,
    stageOffsetsMs: demoStageOffsets,
    returns: [],
    refund: null,
  };

  writeJson(ordersKey, [order, ...getStoredOrders()]);

  return normaliseOrder(order);
};

export const getMockOrders = async () => {
  await wait(400);

  return getStoredOrders()
    .map(normaliseOrder)
    .sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt));
};

export const getMockOrderById = async (orderId) => {
  await wait(300);

  const order = getStoredOrders().find((item) => item.orderId === orderId);

  return order ? normaliseOrder(order) : null;
};

export const cancelMockOrder = async (orderId, reason) => {
  await wait(600);

  return updateStoredOrder(orderId, (order) => {
    if (order.status !== "placed" && order.status !== "packed") {
      throw new Error("This order can no longer be cancelled.");
    }

    return {
      ...order,
      status: "cancelled",
      cancelledAt: new Date().toISOString(),
      cancellationReason: reason,
      refund:
        order.paymentMethod === "cod"
          ? null
          : {
              amount: order.summary.total,
              method: "Original payment method",
              status: "initiated",
            },
    };
  });
};

export const updateMockOrderAddress = async (orderId, address) => {
  await wait(600);

  return updateStoredOrder(orderId, (order) => {
    if (order.status !== "placed" && order.status !== "packed") {
      throw new Error("The address can no longer be changed for this order.");
    }

    return { ...order, address };
  });
};

export const requestMockReturn = async (
  orderId,
  { itemId, type, reason, comment },
) => {
  await wait(700);

  return updateStoredOrder(orderId, (order) => {
    const item = order.items.find((orderItem) => orderItem.itemId === itemId);

    if (order.status !== "delivered" || !item) {
      throw new Error("This item cannot be returned.");
    }

    if (order.returns.some((itemReturn) => itemReturn.itemId === itemId)) {
      throw new Error("A request already exists for this item.");
    }

    return {
      ...order,
      returns: [
        ...order.returns,
        {
          returnId: `RET${Date.now()}`,
          itemId,
          type,
          reason,
          comment,
          status: "requested",
          requestedAt: new Date().toISOString(),
          refundAmount: item.unitPrice * item.quantity,
          refundMethod:
            order.paymentMethod === "cod"
              ? "Bank transfer"
              : "Original payment method",
        },
      ],
    };
  });
};

export const saveMockUserReview = async ({
  orderId,
  productId,
  rating,
  title,
  body,
}) => {
  await wait(600);

  writeJson(reviewsKey, [
    {
      id: `USR${Date.now()}`,
      orderId,
      productId,
      rating,
      title,
      body,
      createdAt: new Date().toISOString(),
    },
    ...readJson(reviewsKey, []),
  ]);

  return { success: true };
};
