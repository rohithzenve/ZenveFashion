import { Link } from 'react-router-dom'
import { collections } from '../../data/siteContent'
import SectionHeading from '../common/SectionHeading'

function CollectionSection() {
  return (
    <section className="py-20 md:py-[88px]">
      <div className="mx-auto max-w-[1280px] px-4 md:px-14">
        <SectionHeading title="The collections" />

        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {collections.map((collection) => (
            <Link
              key={collection.audience}
              to={`/shop?audience=${collection.audience}`}
              className="group relative block aspect-[3/4] overflow-hidden bg-ivory"
            >
              <img
                src={collection.image}
                alt={collection.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
              <h3 className="absolute bottom-5 left-5 font-display text-3xl font-medium text-white">
                {collection.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CollectionSection