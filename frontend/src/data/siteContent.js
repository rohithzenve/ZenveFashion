const getImageUrl = (seed, width, height) =>
  `https://picsum.photos/seed/${seed}/${width}/${height}`

export const heroContent = {
  tag: 'Winter 2026',
  titleLead: 'Dress together.',
  titleAccent: 'Every season.',
  description:
    'Considered outfits for men, women and pets, and twinning sets made for you and your dog.',
  image: '/images/hero.jpg',
  fallbackImage: getImageUrl('hero-showroom-style', 1600, 900),
}

export const collections = [
  {
    audience: 'men',
    title: 'Men',
    image: '/images/categories/men.jpg',
  },
  {
    audience: 'women',
    title: 'Women',
    image: '/images/categories/women.jpg',
  },
  {
    audience: 'pets',
    title: 'Pets',
    image: '/images/categories/pets.jpg',
  },
  {
    audience: 'twin',
    title: 'Twinning',
    image: '/images/categories/twin.jpg',
  },
]

export const twinBandContent = {
  tag: 'New',
  title: 'Twinning sets for you and your dog',
  points: [
    'Separate cuts for male dogs and female dogs',
    'Pet sizing by chest and length',
    'One order, one delivery',
  ],
  buttonLabel: 'Build a twin set',
  image: '/images/twin-banner.jpg',
}

export const storeContent = {
  tag: 'Flagship Store',
  title: 'Try it on, together',
  text: "Shop the full range, try on your size and your pet's size, and pick up online orders. Open daily 10 am to 9 pm.",
  buttonLabel: 'Book a store visit',
  image: '/images/store.jpg',
}