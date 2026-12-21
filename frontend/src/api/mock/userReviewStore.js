const orderReviewsKey = "userReviews";
const productReviewsKey = "zenveProductReviews";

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

export const saveUserReview = ({
  orderId,
  productId,
  rating,
  title,
  body,
  author,
  city,
  tag,
}) => {
  const today = new Date().toISOString().slice(0, 10);

  const orderReviews = readJson(orderReviewsKey, []);
  writeJson(orderReviewsKey, [
    {
      id: `USR${Date.now()}`,
      orderId,
      productId,
      rating,
      title,
      body,
      author,
      createdAt: today,
    },
    ...orderReviews,
  ]);

  const review = {
    id: `rev-user-${Date.now()}`,
    reviewerName: author,
    city: city || "India",
    rating,
    title,
    comment: body,
    tag: tag || "Verified Buyer",
    createdAt: today,
    isRecent: true,
  };

  const productReviews = readJson(productReviewsKey, {});
  writeJson(productReviewsKey, {
    ...productReviews,
    [productId]: [review, ...(productReviews[productId] || [])],
  });

  return review;
};
