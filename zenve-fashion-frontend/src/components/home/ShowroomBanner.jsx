import { Link } from 'react-router-dom'
import { showroomContent } from '../../data/siteContent'

function ShowroomBanner() {
  return (
    <section className="relative mt-16 overflow-hidden rounded-2xl border border-white/10">
      <img
        src={showroomContent.image}
        alt="Showroom interior"
        loading="lazy"
        className="h-80 w-full object-cover md:h-96"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/70 to-transparent" />

      <div className="absolute inset-0 flex items-center p-6 md:p-12">
        <div className="max-w-md">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-400">
            {showroomContent.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-white md:text-4xl">
            {showroomContent.title}
          </h2>
          <p className="mt-3 text-sm text-white/70">{showroomContent.text}</p>
          <Link
            to="/shop"
            className="mt-5 inline-block rounded-lg bg-gold-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest-950 transition hover:bg-gold-300 active:scale-95"
          >
            Enter showroom
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ShowroomBanner