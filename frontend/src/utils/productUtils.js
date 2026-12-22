const defaultColorPalette = [
  { name: "Burgundy", hex: "#800020" },
  { name: "Sage Green", hex: "#8A9A86" },
  { name: "Ivory", hex: "#E8E2D0" },
  { name: "Midnight Black", hex: "#141A16" },
  { name: "Forest Green", hex: "#072616" },
];

const parseArray = (value) => {
  if (Array.isArray(value)) return value;

  if (typeof value === "string" && value.trim()) {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  return [];
};

export const normaliseProduct = (product = {}) => {
  if (!product) return null;

  // Color handling
  const parsedColors = parseArray(product.colors);

  const fallbackCount = Number(
    product.colourCount ?? product.colorCount ?? product.color_count ?? 1,
  );

  let colors = parsedColors;

  if (colors.length === 0 && product.color) {
    colors = [
      {
        name: product.color,
        hex: product.colorHex || product.color_hex || "#072616",
      },
    ];
  }

  if (colors.length === 0) {
    colors = defaultColorPalette.slice(
      0,
      Math.max(1, Math.min(fallbackCount, defaultColorPalette.length)),
    );
  }

  // Image handling
  // Priority: image_urls[0] -> remaining gallery images -> thumbnail fallback
  const parsedImages = parseArray(
    product.imageUrls ?? product.image_urls ?? product.images,
  );

  const fallbackImage =
    product.thumbnailUrl ?? product.thumbnail_url ?? product.image ?? "";

  const images = [
    ...new Set(
      [...parsedImages, fallbackImage].filter(
        (image) => typeof image === "string" && image.trim(),
      ),
    ),
  ];

  const mainImage = images[0] ?? "";

  // Audience handling
  const audience = product.audience ?? product.audience_type ?? "men";

  const isHumanOnly = audience === "men" || audience === "women";
  const isPetOnly = audience === "pets";

  const petType = product.petType ?? product.pet_type ?? null;

  // Size handling
  const parsedHumanSizes = parseArray(
    product.humanSizes ?? product.human_sizes,
  );

  const parsedPetSizes = parseArray(product.petSizes ?? product.pet_sizes);

  const parsedPetCuts = parseArray(product.petCuts ?? product.pet_cuts);

  const parsedHighlights = parseArray(product.highlights);

  // Rating handling
  const hasBackendCounts =
    product.rating_5_count !== undefined ||
    product.rating5Count !== undefined ||
    product.total_reviews !== undefined ||
    product.totalReviews !== undefined;

  const ratingSummary = hasBackendCounts
    ? {
        averageRating: Number(
          product.rating ??
            product.ratingAverage ??
            product.rating_average ??
            0,
        ),
        totalRatings: Number(
          product.totalRatings ?? product.total_ratings ?? 0,
        ),
        totalReviews: Number(
          product.totalReviews ?? product.total_reviews ?? 0,
        ),
        counts: {
          5: Number(product.rating5Count ?? product.rating_5_count ?? 0),
          4: Number(product.rating4Count ?? product.rating_4_count ?? 0),
          3: Number(product.rating3Count ?? product.rating_3_count ?? 0),
          2: Number(product.rating2Count ?? product.rating_2_count ?? 0),
          1: Number(product.rating1Count ?? product.rating_1_count ?? 0),
        },
      }
    : null;

  // Product specifications
  const specifications = Array.isArray(product.specifications)
    ? product.specifications
    : [
        { label: "Brand", value: product.brand },
        { label: "Category", value: product.category },
        {
          label: "Occasion",
          value: product.occasion || product.category,
        },
        {
          label: "Fabric",
          value: product.fabric || "Breathable handloom blend with soft lining",
        },
        { label: "Pattern", value: product.pattern },
        {
          label: "Ideal for",
          value: product.idealFor || product.ideal_for,
        },
        {
          label: "Colour",
          value: product.color || colors[0]?.name,
        },
        {
          label: "Return policy",
          value:
            product.returnPolicy ||
            product.return_policy ||
            "7 Days Easy Return",
        },
        { label: "Country of origin", value: "India" },
      ].filter((spec) => Boolean(spec.value));

  return {
    ...product,

    // Product identity
    id: product.id ?? product.productId ?? product.product_id,
    name: product.name ?? product.title ?? "",

    // Product images
    image: mainImage,
    images,

    // Pricing
    price: Number(
      product.mrp ??
        product.price ??
        product.sellingPrice ??
        product.selling_price ??
        0,
    ),

    sellingPrice: Number(
      product.sellingPrice ?? product.selling_price ?? product.price ?? 0,
    ),

    discountPercent: Number(
      product.discountPercent ??
        product.discountPercentage ??
        product.discount_percentage ??
        0,
    ),

    // Audience and pet details
    audience,
    twinFor: product.twinFor ?? product.twin_for ?? null,
    petType,

    // Colors
    color: product.color || colors[0]?.name || "",
    colors,

    colourCount: Number(
      product.colourCount ??
        product.colorCount ??
        product.color_count ??
        colors.length,
    ),

    // Ratings
    rating: Number(
      product.rating ?? product.ratingAverage ?? product.rating_average ?? 0,
    ),

    ratingSummary,

    // Human sizes
    humanSizes:
      parsedHumanSizes.length > 0
        ? parsedHumanSizes
        : isPetOnly
          ? []
          : ["S", "M", "L", "XL", "XXL"],

    // Pet sizes
    petSizes:
      parsedPetSizes.length > 0
        ? parsedPetSizes
        : isHumanOnly
          ? []
          : petType === "kitten"
            ? ["XS", "S", "M"]
            : ["XS", "S", "M", "L", "XL"],

    petCuts: parsedPetCuts,

    // Highlights
    highlights:
      parsedHighlights.length > 0
        ? parsedHighlights
        : [
            "Hand-finished in limited runs",
            "Skin-friendly, tested fabrics",
            "Machine washable on a gentle cycle",
          ],

    // Specifications
    specifications,

    // Additional product information
    offerTag: product.offerTag || product.offer_tag || "",

    returnPolicy: product.returnPolicy || product.return_policy || "",

    sellerName: product.sellerName || product.seller_name || "",

    sellerRating: product.sellerRating || product.seller_rating || null,

    // Availability
    codAvailable:
      product.codAvailable !== undefined
        ? Boolean(product.codAvailable)
        : product.cod_available === undefined
          ? true
          : String(product.cod_available) === "1",

    freeDelivery:
      Boolean(product.freeDelivery) || String(product.free_delivery) === "1",

    assuredBadge:
      Boolean(product.assuredBadge) || String(product.assured_badge) === "1",
  };
};
