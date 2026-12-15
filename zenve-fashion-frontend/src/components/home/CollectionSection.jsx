import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { collections } from '../../data/siteContent'
import SectionHeading from '../common/SectionHeading'

function CollectionSection() {
  return (
    <section className="mt-16">
      <SectionHeading
        eyebrow="Three worlds, one wardrobe"
        title="Choose your collection"
      />

      <div className="grid gap-4 md:grid-cols-3">
        {collections.map((collection) => (
          <Link
            key={collection.audience}
            to={`/shop?audience=${collection.audience}`}
            className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 md:aspect-[3/4]"
          >
            <img
              src={collection.image}
              alt={collection.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/30 to-transparent" />
            <div className="absolute bottom-0 p-5">
              <h3 className="font-display text-2xl font-semibold text-white">
                {collection.title}
              </h3>
              <p className="mt-1 text-sm text-white/70">{collection.text}</p>
              <span className="mt-3 flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300 transition group-hover:gap-2">
                Explore
                <ArrowRight size={14} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default CollectionSection