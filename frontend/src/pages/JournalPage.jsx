import { useEffect, useState } from "react";

// Free Unsplash photography
const images = {
  twinning:
    "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=85",

  fitGuide:
    "https://images.unsplash.com/photo-1762652847811-5fcdff7f50fb?auto=format&fit=crop&w=1600&q=85",

  monsoon:
    "https://images.unsplash.com/photo-1587858343433-b640a4fd5935?auto=format&fit=crop&w=1200&q=85",

  winter:
    "https://images.unsplash.com/photo-1769097762831-e0da18ea3139?auto=format&fit=crop&w=1200&q=85",

  kittens:
    "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1200&q=85",

  showroom:
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85",
};

const posts = [
  {
    id: 1,
    tag: "Twinning",
    title: "How to match your outfit with your dog",
    excerpt:
      "A little coordination goes a long way. Discover how to create a beautiful look together.",
    image: images.twinning,
    readTime: "5 min read",
    intro:
      "Style is even better when shared. Discover how complementary colours, thoughtful textures and coordinated accessories bring your look and your pet's wardrobe together.",
    sections: [
      {
        heading: "Begin with a colour story",
        body: "Choose one colour that connects your outfit with your pet's clothing. Earthy greens, warm beige, soft browns and classic neutrals are wonderful starting points.",
      },
      {
        heading: "Coordinate, don't duplicate",
        body: "Matching does not mean wearing identical outfits. A shared colour, complementary pattern or similar accessory creates a coordinated appearance without looking excessive.",
      },
      {
        heading: "Comfort is always in fashion",
        body: "Choose soft, breathable materials for your pet. Every garment should allow comfortable movement and should not interfere with walking or breathing.",
      },
    ],
  },
  {
    id: 2,
    tag: "Fit Guide",
    title: "Measuring your pet for the right size",
    excerpt:
      "The perfect outfit begins with the perfect fit. Learn how to measure your pet accurately.",
    image: images.fitGuide,
    readTime: "7 min read",
    intro:
      "Every pet has a unique shape. Accurate measurements help you choose clothing that looks beautiful while allowing your companion to move comfortably.",
    sections: [
      {
        heading: "Before you begin",
        body: "Gather a flexible measuring tape and a notebook. Ask your pet to stand naturally on a flat surface. Keep the measuring tape comfortably close to the body without pulling it tight.",
      },
      {
        heading: "Measure the chest",
        body: "Wrap the measuring tape around the widest part of your pet's chest, usually just behind the front legs. Keep the tape level around the body.",
      },
      {
        heading: "Measure the neck",
        body: "Measure around the base of the neck where a collar would naturally rest. Leave enough room for comfortable movement.",
      },
      {
        heading: "Measure the back",
        body: "Start at the base of the neck and measure along the spine to the base of the tail. Keep your pet standing naturally.",
      },
      {
        heading: "Check the fit",
        body: "Compare all measurements against the individual product's size chart. If your pet falls between sizes, follow the specific product's sizing recommendation.",
      },
    ],
  },
  {
    id: 3,
    tag: "Seasons",
    title: "Dressing for the monsoon, together",
    excerpt:
      "Rainy-day adventures deserve thoughtful layers, comfortable fabrics and practical protection.",
    image: images.monsoon,
    readTime: "4 min read",
    intro:
      "Rainy days do not have to mean staying indoors. A thoughtfully selected rainwear collection can make everyday outings more comfortable.",
    sections: [
      {
        heading: "Choose practical rainwear",
        body: "Look for lightweight water-resistant materials that protect your pet without restricting movement.",
      },
      {
        heading: "Prioritise breathability",
        body: "A garment should not trap excessive heat or moisture. Choose a suitable design for your local weather.",
      },
      {
        heading: "After every rainy walk",
        body: "Remove wet clothing and dry your pet thoroughly, especially around the paws and belly. Allow garments to dry completely before storing them.",
      },
    ],
  },
  {
    id: 4,
    tag: "Winter",
    title: "Warm layers for him, her and the pup",
    excerpt:
      "Explore cosy textures and thoughtful winter styling for every member of the family.",
    image: images.winter,
    readTime: "5 min read",
    intro:
      "A winter wardrobe should bring together warmth, comfort and personal style. Discover how to choose layers that work beautifully for both you and your pet.",
    sections: [
      {
        heading: "Choose the right layers",
        body: "Consider the weather, your pet's natural coat and individual comfort when choosing winter clothing.",
      },
      {
        heading: "Explore comfortable textures",
        body: "Soft fleece, comfortable knits and suitable quilted materials can create a cosy seasonal wardrobe.",
      },
      {
        heading: "Find your winter colours",
        body: "Neutral colours, warm browns, forest greens and muted seasonal tones make it easy to create coordinated outfits.",
      },
    ],
  },
  {
    id: 5,
    tag: "Kittens",
    title: "Small outfits for little companions",
    excerpt:
      "A thoughtful introduction to kitten-friendly accessories and gentle styling.",
    image: images.kittens,
    readTime: "4 min read",
    intro:
      "Small companions deserve thoughtful care. When exploring accessories for kittens, comfort and safety should always come before appearance.",
    sections: [
      {
        heading: "Keep it lightweight",
        body: "Choose soft, lightweight accessories that do not restrict movement. Avoid tight elastic and small detachable decorations.",
      },
      {
        heading: "Know when to stop",
        body: "Not every kitten enjoys clothing. Remove an accessory immediately if your kitten shows signs of discomfort or stress.",
      },
      {
        heading: "Always supervise",
        body: "Do not leave kittens unattended while wearing clothing or accessories.",
      },
    ],
  },
  {
    id: 6,
    tag: "Our Store",
    title: "Inside the Jayanagar showroom",
    excerpt:
      "Discover the Zenve experience and explore our collection in person.",
    image: images.showroom,
    readTime: "3 min read",
    intro:
      "Welcome to the Zenve experience. Explore our collections, discover different styles and find pieces that reflect your personality.",
    sections: [
      {
        heading: "Discover the collection",
        body: "Explore the available designs, fabrics and accessories in a welcoming retail environment.",
      },
      {
        heading: "Find the right fit",
        body: "Compare available sizes and explore different designs to find an appropriate fit for your pet.",
      },
      {
        heading: "Plan your visit",
        body: "Visit our Jayanagar showroom to discover the collection in person. Check the latest store information before planning your trip.",
      },
    ],
  },
];

// Measurement illustrations built into React.
// No external illustration package required.
function MeasurementDiagram({ type }) {
  const descriptions = {
    chest: "Measuring around the widest part of the chest",
    neck: "Measuring around the base of the neck",
    back: "Measuring from the neck base to the tail base",
  };

  return (
    <svg
      viewBox="0 0 360 230"
      role="img"
      aria-label={descriptions[type]}
      className="h-full w-full"
    >
      {/* Dog body */}
      <g fill="#b7a68b" stroke="#776b58" strokeWidth="2">
        <ellipse cx="172" cy="112" rx="100" ry="43" />
        <ellipse cx="267" cy="87" rx="39" ry="37" />
        <ellipse cx="294" cy="99" rx="20" ry="13" />
        <path d="M245 57 Q228 25 250 30 Q271 37 262 72Z" />
        <path d="M75 105 Q43 84 36 103 Q49 124 77 117Z" />
        <rect x="95" y="137" width="22" height="53" rx="9" />
        <rect x="150" y="143" width="22" height="47" rx="9" />
        <rect x="220" y="137" width="20" height="53" rx="9" />
        <rect x="260" y="130" width="19" height="60" rx="9" />
      </g>

      <circle cx="282" cy="80" r="3" fill="#263c2e" />

      {/* Measurement line */}
      {type === "chest" && (
        <>
          <path
            d="M137 70 Q118 112 137 153"
            fill="none"
            stroke="#a68b52"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M126 69 L137 55 L148 69 M126 154 L137 168 L148 154"
            fill="none"
            stroke="#a68b52"
            strokeWidth="3"
          />
        </>
      )}

      {type === "neck" && (
        <>
          <path
            d="M239 55 Q218 88 242 121"
            fill="none"
            stroke="#a68b52"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M232 52 L242 38 L251 52 M232 124 L242 138 L251 124"
            fill="none"
            stroke="#a68b52"
            strokeWidth="3"
          />
        </>
      )}

      {type === "back" && (
        <>
          <path
            d="M75 59 L267 59"
            fill="none"
            stroke="#a68b52"
            strokeWidth="4"
            strokeDasharray="7 5"
          />
          <path
            d="M75 49 L75 70 M267 49 L267 70"
            stroke="#a68b52"
            strokeWidth="3"
          />
          <path
            d="M75 59 L88 52 M75 59 L88 66 M267 59 L254 52 M267 59 L254 66"
            stroke="#a68b52"
            strokeWidth="3"
            fill="none"
          />
        </>
      )}
    </svg>
  );
}

const measurementItems = [
  {
    number: "01",
    title: "Chest",
    type: "chest",
    description:
      "Measure around the widest part of the chest, just behind the front legs.",
  },
  {
    number: "02",
    title: "Neck",
    type: "neck",
    description:
      "Measure around the base of the neck where the collar naturally rests.",
  },
  {
    number: "03",
    title: "Back length",
    type: "back",
    description:
      "Measure from the base of the neck along the spine to the base of the tail.",
  },
];

function JournalPage() {
  const [selectedPost, setSelectedPost] = useState(null);

  const closeArticle = () => setSelectedPost(null);

  useEffect(() => {
    if (!selectedPost) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeArticle();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPost]);

  return (
    <main className="mx-auto max-w-[1280px] px-4 pb-24 pt-12 md:px-14 md:pt-16">
      {/* JOURNAL HEADER */}
      <header className="mb-14">
        <p className="text-xs uppercase tracking-[0.28em] text-muted">
          Stories, Style & Inspiration
        </p>

        <h1 className="mt-4 font-display text-5xl font-medium text-forest-900 md:text-[64px]">
          The Journal
        </h1>

        <span className="my-6 block h-px w-16 bg-gold-400" />

        <p className="max-w-xl text-base leading-8 text-muted">
          A collection of stories, styling inspiration, thoughtful fit guides
          and seasonal discoveries from the world of Zenve.
        </p>
      </header>

      {/* ARTICLE GRID */}
      <section className="grid gap-x-7 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
        {posts.map((post) => (
          <article key={post.id} className="group min-w-0">
            <button
              type="button"
              onClick={() => setSelectedPost(post)}
              className="block w-full cursor-pointer text-left"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#e8e5dc]">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 bg-ivory px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-forest-900">
                  {post.tag}
                </span>
              </div>

              <div className="pt-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-muted">
                    Zenve Editorial
                  </span>

                  <span className="text-xs text-muted">{post.readTime}</span>
                </div>

                <h2 className="font-display text-2xl leading-tight text-forest-900 transition-colors group-hover:text-[#a68b52]">
                  {post.title}
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {post.excerpt}
                </p>

                <span className="mt-5 inline-block border-b border-gold-400 pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-forest-900">
                  Read story →
                </span>
              </div>
            </button>
          </article>
        ))}
      </section>

      {/* ARTICLE POPUP */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-[100] overflow-y-auto bg-black/75 p-3 backdrop-blur-sm md:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeArticle();
          }}
        >
          <article
            role="dialog"
            aria-modal="true"
            aria-labelledby="journal-modal-title"
            className="relative mx-auto my-3 max-w-[1080px] overflow-hidden bg-ivory shadow-2xl md:my-5"
          >
            {/* HERO IMAGE */}
            <div className="relative flex min-h-[340px] items-end bg-[#343b32] md:min-h-[470px]">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />

              <button
                type="button"
                onClick={closeArticle}
                aria-label="Close article"
                className="absolute right-5 top-5 z-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-ivory text-xl text-forest-900 transition hover:bg-gold-400"
              >
                ×
              </button>

              <div className="relative z-[1] max-w-3xl px-7 pb-10 pt-24 md:px-14 md:pb-12">
                <p className="text-xs uppercase tracking-[0.25em] text-white">
                  {selectedPost.tag}
                </p>

                <h2
                  id="journal-modal-title"
                  className="mt-5 font-display text-4xl leading-tight text-white md:text-6xl"
                >
                  {selectedPost.title}
                </h2>
              </div>
            </div>

            {/* ARTICLE BODY */}
            <div className="px-6 py-9 md:px-16 md:py-14">
              <div className="mb-10 flex flex-wrap items-center gap-4 border-b border-line pb-7 text-[11px] uppercase tracking-[0.15em] text-muted">
                <span>Zenve Editorial</span>
                <span>•</span>
                <span>{selectedPost.readTime}</span>
              </div>

              <p className="mb-12 max-w-3xl font-display text-xl leading-relaxed text-forest-900 md:text-2xl">
                {selectedPost.intro}
              </p>

              {/* ARTICLE SECTIONS */}
              <div className="max-w-3xl space-y-10">
                {selectedPost.sections.map((section, index) => (
                  <section key={index}>
                    <h3 className="mb-4 font-display text-2xl text-forest-900 md:text-3xl">
                      {section.heading}
                    </h3>

                    <p className="text-sm leading-8 text-muted md:text-base">
                      {section.body}
                    </p>
                  </section>
                ))}
              </div>

              {/* FIT GUIDE */}
              {selectedPost.id === 2 && (
                <section className="mt-16 border-t border-line pt-12">
                  <div className="max-w-2xl">
                    <p className="text-xs uppercase tracking-[0.22em] text-muted">
                      The Zenve Fit Guide
                    </p>

                    <h3 className="mt-4 font-display text-3xl text-forest-900 md:text-4xl">
                      A better fit begins with a measurement.
                    </h3>

                    <p className="mt-4 text-sm leading-8 text-muted">
                      Follow these three simple measurements before choosing
                      your pet's clothing.
                    </p>
                  </div>

                  {/* MEASUREMENT CARDS */}
                  <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {measurementItems.map((item) => (
                      <div
                        key={item.number}
                        className="border border-line bg-white/60"
                      >
                        <div className="aspect-square bg-[#eeece4] p-3">
                          <MeasurementDiagram type={item.type} />
                        </div>

                        <div className="p-5">
                          <span className="text-xs tracking-widest text-[#a68b52]">
                            {item.number}
                          </span>

                          <h4 className="mt-2 font-display text-xl text-forest-900">
                            {item.title}
                          </h4>

                          <p className="mt-3 text-sm leading-7 text-muted">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* MEASUREMENT INSTRUCTIONS */}
                  <div className="mt-12 grid gap-10 md:grid-cols-2">
                    <div>
                      <h3 className="font-display text-2xl text-forest-900">
                        Before measuring
                      </h3>

                      <ul className="mt-5 space-y-4 text-sm leading-7 text-muted">
                        <li>01. Use a flexible measuring tape.</li>
                        <li>02. Let your pet stand naturally.</li>
                        <li>03. Keep the tape comfortably snug.</li>
                        <li>04. Record measurements in centimetres.</li>
                        <li>05. Repeat measurements to confirm accuracy.</li>
                      </ul>
                    </div>

                    <div className="bg-[#eae8df] p-7">
                      <h3 className="font-display text-2xl text-forest-900">
                        A little sizing advice
                      </h3>

                      <p className="mt-4 text-sm leading-8 text-muted">
                        Never force a garment onto your pet. Clothing should
                        allow natural movement and should not create pressure
                        around the neck, chest or legs.
                      </p>

                      <p className="mt-4 text-sm leading-8 text-muted">
                        Always check the individual product's size chart because
                        sizing can differ between styles.
                      </p>
                    </div>
                  </div>

                  {/* SIZE REFERENCE */}
                  <div className="mt-14">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted">
                      Finding your size
                    </p>

                    <h3 className="mt-3 font-display text-3xl text-forest-900">
                      Measurement reference
                    </h3>

                    <div className="mt-6 overflow-x-auto">
                      <table className="w-full min-w-[460px] border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-y border-line text-forest-900">
                            <th className="px-3 py-4">Measurement</th>
                            <th className="px-3 py-4">How to measure</th>
                            <th className="px-3 py-4">Unit</th>
                          </tr>
                        </thead>

                        <tbody className="text-muted">
                          <tr className="border-b border-line">
                            <td className="px-3 py-5">Chest</td>
                            <td className="px-3 py-5">
                              Widest chest circumference
                            </td>
                            <td className="px-3 py-5">cm</td>
                          </tr>

                          <tr className="border-b border-line">
                            <td className="px-3 py-5">Neck</td>
                            <td className="px-3 py-5">
                              Base of neck circumference
                            </td>
                            <td className="px-3 py-5">cm</td>
                          </tr>

                          <tr className="border-b border-line">
                            <td className="px-3 py-5">Back</td>
                            <td className="px-3 py-5">
                              Neck base to tail base
                            </td>
                            <td className="px-3 py-5">cm</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-7 border-l-2 border-gold-400 bg-[#eeece4] p-6">
                      <p className="text-sm font-semibold text-forest-900">
                        Important sizing note
                      </p>

                      <p className="mt-2 text-sm leading-7 text-muted">
                        This is a measurement reference, not a universal garment
                        size chart. Actual XS, S, M, L and XL measurements
                        should come from the manufacturer's specifications for
                        each product.
                      </p>
                    </div>
                  </div>
                </section>
              )}

              {/* BACK BUTTON */}
              <div className="mt-16 border-t border-line pt-8">
                <button
                  type="button"
                  onClick={closeArticle}
                  className="inline-flex cursor-pointer items-center gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-forest-900 transition hover:text-[#a68b52]"
                >
                  <span className="text-lg">←</span>
                  Back to Journal
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </main>
  );
}

export default JournalPage;
