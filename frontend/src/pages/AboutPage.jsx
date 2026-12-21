import { Link } from 'react-router-dom'
import { outlineDarkButton, primaryButton } from '../utils/uiStyles'

const values = [
  ['Considered cuts', 'Every piece is cut separately for men, women, dogs and kittens, never one size stretched across all.'],
  ['Made to match', 'Twin sets share fabric, colour and detail so you and your pet look like one story.'],
  ['Fitted in person', 'Try your size and your pet’s size together at our Jayanagar store before you decide.'],
]

function AboutPage() {
  return (
    <main className="mx-auto max-w-[1280px] px-4 pb-24 pt-12 md:px-14 md:pt-16">
      <span className="inline-block rounded-full border border-gold-400 px-3.5 py-1 text-[12.5px] text-forest-900">About Zenve</span>
      <h1 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.05] text-forest-900 md:text-[64px]">
        Designer style for people and their pets.
      </h1>
      <span className="my-6 block h-px w-14 bg-gold-400" />
      <p className="max-w-2xl text-lg text-muted">
        Zenve makes considered outfits for men and women, for dogs and kittens, and twinning sets for you and your pet.
        We design for every season, from summer linen to winter wool and monsoon trench coats.
      </p>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {values.map(([title, text]) => (
          <div key={title} className="border border-line bg-ivory p-8">
            <h2 className="font-display text-3xl text-forest-900">{title}</h2>
            <p className="mt-3 text-muted">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap gap-4">
        <Link to="/shop" className={primaryButton}>Shop the collection</Link>
        <Link to="/store" className={outlineDarkButton}>Visit the store</Link>
      </div>
    </main>
  )
}

export default AboutPage
