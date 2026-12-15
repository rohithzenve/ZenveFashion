import { Link } from 'react-router-dom'
import { Mail, MapPin } from 'lucide-react'
import { visitContent } from '../../data/siteContent'

function VisitSection() {
  return (
    <section className="mt-16 rounded-2xl border border-gold-400/30 bg-forest-900 p-6 text-center md:p-10">
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-400">
        {visitContent.eyebrow}
      </p>
      <h2 className="mt-2 font-display text-2xl font-semibold text-white md:text-3xl">
        {visitContent.title}
      </h2>

      <div className="mt-5 flex flex-col items-center justify-center gap-3 text-sm text-white/70 sm:flex-row sm:gap-8">
        <span className="flex items-center gap-2">
          <MapPin size={16} className="text-gold-400" />
          {visitContent.address}
        </span>
        <span className="flex items-center gap-2">
          <Mail size={16} className="text-gold-400" />
          {visitContent.email}
        </span>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          to="/shop"
          className="rounded-lg bg-gold-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest-950 transition hover:bg-gold-300 active:scale-95"
        >
          Shop now
        </Link>
      </div>
    </section>
  )
}

export default VisitSection