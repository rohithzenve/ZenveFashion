import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

function SectionHeading({ eyebrow, title, actionLabel, actionTo }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-400">
          {eyebrow}
        </p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-white md:text-3xl">
          {title}
        </h2>
      </div>

      {actionLabel && (
        <Link
          to={actionTo}
          className="flex shrink-0 items-center gap-1 text-sm text-gold-300 transition hover:gap-2 hover:text-gold-400"
        >
          {actionLabel}
          <ArrowRight size={16} />
        </Link>
      )}
    </div>
  )
}

export default SectionHeading