import httpClient from './httpClient'
import { PRODUCT_REVIEW_ENDPOINT } from './contracts/orderContract'
import { saveMockUserReview } from './mock/mockOrderApi'

const shouldUseMockData = import.meta.env.VITE_USE_MOCK !== 'false'

export const submitProductReview = async (review) => {
  if (shouldUseMockData) {
    return saveMockUserReview(review)
  }

  const response = await httpClient.post(
    PRODUCT_REVIEW_ENDPOINT(review.productId),
    {
      orderId: review.orderId,
      rating: review.rating,
      title: review.title,
      body: review.body,
    },
  )

  return response.data
}