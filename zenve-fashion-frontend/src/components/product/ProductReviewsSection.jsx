import { Link } from 'react-router-dom'
import { ArrowRight, Star } from 'lucide-react'
import { fetchProductReviews } from '../../api/reviewApi'

function ProductReviewsSection({ product }) {
  const { reviews, summary } = fetchProductReviews(product)
  const topReviews = reviews.slice(0, 3)

  return (
    <section className="mt-8 border-t border-line pt-6">
      <h2 className="font-display text-2xl font-medium text-forest-900">
        Ratings & reviews
      </h2>

      <div className="mt-4 grid gap-6 rounded-sm border border-line bg-ivory/60 p-4 sm:grid-cols-[160px_1fr]">
        <div className="flex flex-col justify-center sm:border-r sm:border-line sm:pr-4">
          <div className="flex items-center gap-2">
            <span className="font-display text-4xl font-semibold text-forest-900">
              {summary.averageRating}
            </span>
            <Star size={20} className="fill-emerald-700 text-emerald-700" />
          </div>
          <p className="mt-1 text-xs text-muted">
            {summary.totalReviews} verified reviews
          </p>
        </div>

        <div className="space-y-1.5">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = summary.counts[star] || 0
            const percent =
              summary.totalReviews > 0
                ? Math.round((count / summary.totalReviews) * 100)
                : 0

            return (
              <div key={star} className="flex items-center gap-2 text-xs">
                <span className="w-7 text-forest-900">{star} ★</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white">
                  <div
                    className="h-full bg-emerald-700"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="w-6 text-right text-muted">{count}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {topReviews.map((review) => (
          <article
            key={review.id}
            className="border-b border-line pb-4 last:border-b-0"
          >
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-sm bg-emerald-700 px-2 py-0.5 text-xs font-semibold text-white">
                {review.rating}
                <Star size={10} className="fill-white" />
              </span>
              <h3 className="text-sm font-semibold text-forest-900">
                {review.title}
              </h3>
            </div>
            <p className="mt-1.5 text-sm text-muted">{review.comment}</p>
            <p className="mt-2 text-xs text-muted">
              {review.reviewerName} · {review.city} · {review.tag} ·{' '}
              {review.createdAt}
            </p>
          </article>
        ))}
      </div>

      <Link
        to={`/product/${product.id}/reviews`}
        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-forest-900 underline"
      >
        Show all {summary.totalReviews} reviews
        <ArrowRight size={15} />
      </Link>
    </section>
  )
}

export default ProductReviewsSection