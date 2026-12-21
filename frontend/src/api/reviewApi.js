import { getReviewsForProduct, saveProductReview } from "./mock/mockReviews";

export const buildReviewSummary = (reviews) => {
  const totalReviews = reviews.length;
  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

  if (totalReviews === 0) {
    return {
      averageRating: 0,
      totalReviews: 0,
      counts,
    };
  }

  let sum = 0;
  reviews.forEach((review) => {
    const score = Math.min(5, Math.max(1, Number(review.rating)));
    counts[score] += 1;
    sum += score;
  });

  return {
    averageRating: Number((sum / totalReviews).toFixed(1)),
    totalReviews,
    counts,
  };
};

export const sortAndFilterReviews = (
  reviews,
  { sort = "newest", star = "all" },
) => {
  const filtered =
    star === "all"
      ? [...reviews]
      : reviews.filter((review) => Number(review.rating) === Number(star));

  if (sort === "newest") {
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sort === "recent") {
    filtered.sort((a, b) => {
      if (a.isRecent !== b.isRecent) return a.isRecent ? -1 : 1;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  } else if (sort === "highest") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sort === "lowest") {
    filtered.sort((a, b) => a.rating - b.rating);
  }

  return filtered;
};

export const fetchProductReviews = (product) => {
  const reviews = getReviewsForProduct(product);
  return {
    reviews,
    summary: buildReviewSummary(reviews),
  };
};

export const addProductReview = (product, reviewInput) => {
  saveProductReview(product.id, reviewInput);
  return fetchProductReviews(product);
};
