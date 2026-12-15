import { journalPosts } from '../../data/siteContent'
import SectionHeading from '../common/SectionHeading'

function JournalSection() {
  return (
    <section className="mt-16">
      <SectionHeading eyebrow="The journal" title="Notes from the atelier" />

      <div className="grid gap-4 md:grid-cols-3">
        {journalPosts.map((post) => (
          <article
            key={post.id}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-forest-900 transition duration-300 hover:-translate-y-1 hover:border-gold-400/50"
          >
            <div className="aspect-[3/2] overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-400">
                {post.tag}
              </p>
              <h3 className="mt-2 font-display text-lg font-medium text-white">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-white/60">{post.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default JournalSection