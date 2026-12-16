const getImageUrl = (seed, width, height) =>
  `https://picsum.photos/seed/${seed}/${width}/${height}`

export const heroContent = {
  tag: 'Winter 2026',
  titleLead: 'Dress together.',
  titleAccent: 'Every season.',
  description:
    'Considered outfits for men, women and pets, and twinning sets made for you and your dog.',
  image: getImageUrl('hero-twin-look', 1600, 900),
}

export const collections = [
  {
    audience: 'men',
    title: 'Men',
    image: getImageUrl('collection-men', 600, 800),
  },
  {
    audience: 'women',
    title: 'Women',
    image: getImageUrl('collection-women', 600, 800),
  },
  {
    audience: 'pets',
    title: 'Pets',
    image: getImageUrl('collection-pets', 600, 800),
  },
  {
    audience: 'twin',
    title: 'Twinning',
    image: getImageUrl('collection-twin', 600, 800),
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
  image: getImageUrl('twin-band', 900, 800),
}

export const storeContent = {
  tag: 'Flagship Store',
  title: 'Try it on, together',
  text: "Shop the full range, try on your size and your pet's size, and pick up online orders. Open daily 10 am to 9 pm.",
  buttonLabel: 'Book a store visit',
  image: getImageUrl('store-visit', 900, 700),
}