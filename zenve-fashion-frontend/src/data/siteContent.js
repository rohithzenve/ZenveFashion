import { PawPrint, Scissors, Truck, Users } from 'lucide-react'

const getImageUrl = (seed, width = 800, height = 600) =>
  `https://picsum.photos/seed/${seed}/${width}/${height}`

export const heroContent = {
  eyebrow: 'Exclusive designer showroom · Chennai',
  title: 'Style that brings hearts together',
  description:
    "India's first fashion house designing for people and their pets in the same breath. 50+ pieces across People, Pets and Twin.",
  image: getImageUrl('hero-showroom', 900, 1000),
}

export const highlights = [
  { icon: Scissors, title: 'Hand-finished', text: 'Limited-run atelier make.' },
  { icon: PawPrint, title: 'Pet-safe', text: 'Skin-friendly, tested fabrics.' },
  { icon: Users, title: 'Twin design', text: 'Every look has a match.' },
  { icon: Truck, title: 'Free shipping', text: 'Complimentary across India.' },
]

export const collections = [
  {
    audience: 'people',
    title: 'People',
    text: 'Couture, festive and everyday edits.',
    image: getImageUrl('collection-people', 600, 700),
  },
  {
    audience: 'pets',
    title: 'Pets',
    text: 'Tailored comfort for every companion.',
    image: getImageUrl('collection-pets', 600, 700),
  },
  {
    audience: 'twin',
    title: 'Twin',
    text: 'Matching sets made to be photographed.',
    image: getImageUrl('collection-twin', 600, 700),
  },
]

export const showroomContent = {
  eyebrow: 'The showroom',
  title: 'Walk through the collection, piece by piece',
  text: 'Filter by collection, open any design in the viewer and add it to your bag without leaving the room.',
  image: getImageUrl('showroom-interior', 900, 700),
}

export const journalPosts = [
  {
    id: 1,
    tag: 'House · 4 min',
    title: 'Inside the Annanagar showroom',
    excerpt:
      'Emerald marble, brushed brass and a fitting room built for four paws, a walk through the flagship.',
    image: getImageUrl('journal-showroom', 600, 400),
  },
  {
    id: 2,
    tag: 'Fit guide · 5 min',
    title: 'How we fit a pet garment',
    excerpt:
      'Four measurements, one tape and zero stress. Our atelier method for a coat that never restricts movement.',
    image: getImageUrl('journal-fit', 600, 400),
  },
  {
    id: 3,
    tag: 'Styling · 3 min',
    title: 'The Twin edit: styling notes',
    excerpt:
      'Matching should whisper, not shout. Three rules our stylists use when dressing a human and a pet together.',
    image: getImageUrl('journal-twin', 600, 400),
  },
]

export const appContent = {
  eyebrow: 'Take the showroom with you',
  title: 'The fashion app for Android',
  text: 'Browse every People, Pets and Twin design, save your fits and track orders right from your phone.',
  steps: [
    'Tap the download button and wait for the file to finish.',
    'Open the file, then allow "Install unknown apps" if Android asks.',
    'Launch the app from your app drawer.',
  ],
  meta: 'Version 1.0 · Android 7.0 or newer',
  downloadUrl: '#',
}

export const visitContent = {
  eyebrow: 'Visit the flagship',
  title: 'Our showroom in Annanagar',
  address: 'Annanagar, Chennai, Tamilnadu',
  email: 'fashion@company.com',
}