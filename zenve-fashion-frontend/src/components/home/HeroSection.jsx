import { Link } from 'react-router-dom'
import { heroContent, highlights } from '../../data/siteContent'

function HeroSection() {
  return (
    <section className="animate-fade-in">
      <div className="relative overflow-hidden rounded-2xl border border-white/10">
        <img
          src={heroContent.image}
          alt="Showroom"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/85 via-forest-950/50 to-forest-950/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />

        <div className="relative flex min-h-[28rem] items-center px-6 py-16 md:min-h-[34rem] md:px-14">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-400">
              {heroContent.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-white md:text-6xl">
              {heroContent.title}
            </h1>
            <p className="mt-5 max-w-lg text-base text-white/80">
              {heroContent.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="rounded-lg bg-gold-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest-950 transition hover:bg-gold-300 active:scale-95"
              >
                Shop the collection
              </Link>
              <Link
                to="/shop?audience=twin"
                className="rounded-lg border border-white/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-gold-400 hover:text-gold-300 active:scale-95"
              >
                Shop twin looks
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {highlights.map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.title}
              className="rounded-xl border border-white/10 bg-forest-900 p-4 transition duration-300 hover:-translate-y-1 hover:border-gold-400/50"
            >
              <Icon size={22} className="text-gold-400" />
              <h3 className="mt-3 font-display text-base font-medium text-white">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-white/60">{item.text}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default HeroSection