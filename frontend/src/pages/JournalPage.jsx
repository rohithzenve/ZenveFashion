import { Link } from 'react-router-dom'

const posts = [
  { tag: 'Twinning', title: 'How to match your outfit with your dog', text: 'Start with one shared colour, then let fabric and detail do the rest.', to: '/shop?audience=twin' },
  { tag: 'Fit guide', title: 'Measuring your pet for the right size', text: 'Chest and length decide the fit. Measure while they stand relaxed.', to: '/shop?audience=pets' },
  { tag: 'Seasons', title: 'Dressing for the monsoon, together', text: 'Light trench coats and rain capes that keep both of you dry.', to: '/shop?season=Monsoon' },
  { tag: 'Winter', title: 'Warm layers for him, her and the pup', text: 'Merino, cashmere and quilted puffers for the cold months.', to: '/shop?season=Winter' },
  { tag: 'Kittens', title: 'Small outfits for kittens', text: 'Soft capes and bandanas cut separately for male and female kittens.', to: '/shop?audience=pets&petType=kitten' },
  { tag: 'Store', title: 'Inside the Jayanagar showroom', text: 'Try the full range and book a visit for you and your pet.', to: '/store' },
]

function JournalPage() {
  return (
    <main className="mx-auto max-w-[1280px] px-4 pb-24 pt-12 md:px-14 md:pt-16">
      <h1 className="font-display text-5xl font-medium text-forest-900 md:text-[64px]">Journal</h1>
      <span className="my-6 block h-px w-14 bg-gold-400" />
      <p className="mb-10 max-w-xl text-muted">Styling notes, fit guides and seasonal edits from the Zenve studio.</p>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {posts.map((p) => (
          <Link key={p.title} to={p.to} className="group border border-line p-7 transition hover:border-gold-400">
            <span className="text-xs uppercase tracking-[0.2em] text-muted">{p.tag}</span>
            <h2 className="mt-3 font-display text-3xl leading-tight text-forest-900">{p.title}</h2>
            <p className="mt-3 text-muted">{p.text}</p>
            <span className="mt-5 inline-block border-b border-transparent text-sm font-semibold text-forest-900 group-hover:border-gold-400">Explore</span>
          </Link>
        ))}
      </div>
    </main>
  )
}

export default JournalPage
