const defaultReviewsByAudience = {
  pets: [
    {
      id: 'rev-p1',
      reviewerName: 'Ananya Sharma',
      city: 'Bengaluru',
      rating: 5,
      title: 'Perfect chest fit for my Indie',
      comment:
        'Followed the Pet Fit Finder chest measurement and got size M. Fits cleanly around the shoulders with zero chafing.',
      tag: 'Verified Buyer · Indie (M)',
      createdAt: '2026-12-14',
      isRecent: true,
    },
    {
      id: 'rev-p2',
      reviewerName: 'Karthik Raj',
      city: 'Chennai',
      rating: 5,
      title: 'Very soft fabric and clean stitching',
      comment:
        'Ordered S for my Indian Spitz pup. Easy to put on and wash after walks.',
      tag: 'Verified Buyer · Indian Spitz (S)',
      createdAt: '2026-12-10',
      isRecent: true,
    },
    {
      id: 'rev-p3',
      reviewerName: 'Meera Nair',
      city: 'Kochi',
      rating: 4,
      title: 'Good quality, check chest girth before ordering',
      comment:
        'Initially thought of buying L by weight, but chest girth suggested M and it fits just right.',
      tag: 'Verified Buyer · Chippiparai (M)',
      createdAt: '2026-11-28',
      isRecent: false,
    },
    {
      id: 'rev-p4',
      reviewerName: 'Rohan Verma',
      city: 'Pune',
      rating: 3,
      title: 'Nice look, took 1 extra day to deliver',
      comment:
        'The outfit looks great on our dog, though delivery took an extra day due to rain.',
      tag: 'Verified Buyer · Size L',
      createdAt: '2026-11-12',
      isRecent: false,
    },
    {
      id: 'rev-p5',
      reviewerName: 'Divya Menon',
      city: 'Hyderabad',
      rating: 2,
      title: 'Slightly snug around double coat',
      comment:
        'Quality is good, but for heavy-coated breeds definitely go one size higher.',
      tag: 'Verified Buyer · Size S',
      createdAt: '2026-10-24',
      isRecent: false,
    },
  ],
  twin: [
    {
      id: 'rev-t1',
      reviewerName: 'Vikram Malhotra',
      city: 'Mumbai',
      rating: 5,
      title: 'Showstopper twinning set for Diwali',
      comment:
        'Both my kurta and my dog’s outfit matched effortlessly. Got so many compliments from family.',
      tag: 'Verified Buyer · L & Pet M',
      createdAt: '2026-12-15',
      isRecent: true,
    },
    {
      id: 'rev-t2',
      reviewerName: 'Sneha Iyer',
      city: 'Bengaluru',
      rating: 5,
      title: 'Comfortable for both of us',
      comment:
        'Breathable fabric and my Rajapalayam stayed comfortable all evening.',
      tag: 'Verified Buyer · M & Pet L',
      createdAt: '2026-12-08',
      isRecent: true,
    },
    {
      id: 'rev-t3',
      reviewerName: 'Arjun Reddy',
      city: 'Hyderabad',
      rating: 4,
      title: 'Great tailoring and finish',
      comment:
        'Human size chart was spot on. Pet cut fits male dogs nicely without mess.',
      tag: 'Verified Buyer · XL & Pet M',
      createdAt: '2026-11-19',
      isRecent: false,
    },
    {
      id: 'rev-t4',
      reviewerName: 'Pooja Desai',
      city: 'Ahmedabad',
      rating: 3,
      title: 'Good colours, slightly pricey',
      comment:
        'Fabric feels premium and packaging was neat, though slightly on the higher side.',
      tag: 'Verified Buyer · S & Pet S',
      createdAt: '2026-10-30',
      isRecent: false,
    },
  ],
  men: [
    {
      id: 'rev-m1',
      reviewerName: 'Siddharth Rao',
      city: 'Bengaluru',
      rating: 5,
      title: 'Tailored drape and rich fabric',
      comment:
        'Used the size chart and picked L. Shoulder fit is crisp and comfortable through long events.',
      tag: 'Verified Buyer · Size L',
      createdAt: '2026-12-15',
      isRecent: true,
    },
    {
      id: 'rev-m2',
      reviewerName: 'Pranav Kulkarni',
      city: 'Pune',
      rating: 4,
      title: 'Smart silhouette',
      comment:
        'Minimal and clean finish. Pairs well for both festive and evening wear.',
      tag: 'Verified Buyer · Size M',
      createdAt: '2026-12-04',
      isRecent: true,
    },
    {
      id: 'rev-m3',
      reviewerName: 'Deepak Nair',
      city: 'Chennai',
      rating: 4,
      title: 'True to size',
      comment:
        'Material is breathable even in humid weather. Delivery was right on time.',
      tag: 'Verified Buyer · Size XL',
      createdAt: '2026-11-18',
      isRecent: false,
    },
    {
      id: 'rev-m4',
      reviewerName: 'Harish Kumar',
      city: 'Coimbatore',
      rating: 2,
      title: 'Had to exchange for a larger size',
      comment:
        'Sleeve felt slightly slim on M, switched to L which fits better.',
      tag: 'Verified Buyer · Size L',
      createdAt: '2026-10-19',
      isRecent: false,
    },
  ],
  women: [
    {
      id: 'rev-w1',
      reviewerName: 'Kavya Krishnan',
      city: 'Chennai',
      rating: 5,
      title: 'Elegant fall and detailed finishing',
      comment:
        'Looks even better in person. The lining is super soft and comfortable for all-day wear.',
      tag: 'Verified Buyer · Size M',
      createdAt: '2026-12-16',
      isRecent: true,
    },
    {
      id: 'rev-w2',
      reviewerName: 'Nandini Bose',
      city: 'Kolkata',
      rating: 5,
      title: 'Worth every rupee',
      comment:
        'Followed the size chart and got S. Zero alteration needed.',
      tag: 'Verified Buyer · Size S',
      createdAt: '2026-12-07',
      isRecent: true,
    },
    {
      id: 'rev-w3',
      reviewerName: 'Aishwarya Joshi',
      city: 'Mumbai',
      rating: 4,
      title: 'Graceful colour and neat packaging',
      comment:
        'Received within 2 days. Colour is subtle and classy.',
      tag: 'Verified Buyer · Size L',
      createdAt: '2026-11-22',
      isRecent: false,
    },
    {
      id: 'rev-w4',
      reviewerName: 'Ritu Sen',
      city: 'New Delhi',
      rating: 3,
      title: 'Nice design, delicate fabric',
      comment:
        'Beautiful piece, just needs gentle handling while storing.',
      tag: 'Verified Buyer · Size M',
      createdAt: '2026-11-01',
      isRecent: false,
    },
  ],
}

const storageKey = 'zenveProductReviews'

const readStoredReviews = () => {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || {}
  } catch {
    return {}
  }
}

export const getReviewsForProduct = (product) => {
  const storedByProduct = readStoredReviews()
  const customReviews = storedByProduct[product.id] || []
  const baseReviews =
    defaultReviewsByAudience[product.audience] || defaultReviewsByAudience.women

  return [...customReviews, ...baseReviews]
}

export const saveProductReview = (productId, reviewInput) => {
  const storedByProduct = readStoredReviews()
  const existing = storedByProduct[productId] || []

  const newReview = {
    id: `rev-user-${Date.now()}`,
    reviewerName: reviewInput.reviewerName,
    city: reviewInput.city || 'India',
    rating: Number(reviewInput.rating),
    title: reviewInput.title,
    comment: reviewInput.comment,
    tag: 'Verified Customer',
    createdAt: new Date().toISOString().slice(0, 10),
    isRecent: true,
  }

  const updated = {
    ...storedByProduct,
    [productId]: [newReview, ...existing],
  }

  try {
    localStorage.setItem(storageKey, JSON.stringify(updated))
  } catch {
    return newReview
  }

  return newReview
}