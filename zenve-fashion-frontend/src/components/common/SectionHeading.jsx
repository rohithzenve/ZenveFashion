import { Link } from 'react-router-dom'

function SectionHeading({ title, actionLabel, actionTo }) {
  return (
    <div className="mb-9 flex items-end justify-between gap-4">
      <div>
        <h2 className="font-display text-4xl font-medium leading-[1.05] text-forest-900 md:text-[46px]">
          {title}
        </h2>
        <span className="mt-4 block h-px w-14 bg-gold-400" />
      </div>

      {actionLabel && (
        <Link
          to={actionTo}
          className="shrink-0 text-sm text-muted transition hover:text-forest-900"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  )
}

export default SectionHeading