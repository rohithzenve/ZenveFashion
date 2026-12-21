import httpClient from "./httpClient";
import { PRODUCT_REVIEW_ENDPOINT } from "./contracts/orderContract";
import { saveUserReview } from "./mock/userReviewStore";

const shouldUseMockData = import.meta.env.VITE_USE_MOCK !== "false";

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

export const submitProductReview = async (review) => {
  if (shouldUseMockData) {
    await wait(600);
    return saveUserReview(review);
  }

  const response = await httpClient.post(
    PRODUCT_REVIEW_ENDPOINT(review.productId),
    {
      orderId: review.orderId,
      rating: review.rating,
      title: review.title,
      body: review.body,
    },
  );

  return response.data;
};
