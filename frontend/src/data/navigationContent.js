export const mainNavLinks = [
  { label: "Shop", to: "/shop" },
  {
    label: "People",
    children: [
      { label: "Men", to: "/shop?audience=men" },
      { label: "Women", to: "/shop?audience=women" },
    ],
  },
  { label: "Pets", to: "/shop?audience=pets" },
  { label: "Journal", to: "/journal" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const footerContent = {
  about:
    "Outfits for men, women and pets, and twinning sets made for you and your dog.",
  columns: [
    {
      title: "Collections",
      links: [
        { label: "Men", to: "/shop?audience=men" },
        { label: "Women", to: "/shop?audience=women" },
        { label: "Pets", to: "/shop?audience=pets" },
        { label: "Twinning", to: "/shop?audience=twin" },
      ],
    },
    {
      title: "House",
      links: [
        { label: "About", to: "/about" },
        { label: "Journal", to: "/journal" },
        { label: "Contact", to: "/contact" },
        { label: "Store", to: "/store" },
        { label: "Terms & Conditions", to: "/terms" },
      ],
    },
    {
      title: "Account",
      links: [
        { label: "Sign in", to: "/account" },
        { label: "My orders", to: "/orders" },
        { label: "Shopping bag", to: "/bag" },
      ],
    },
  ],
  address: "Jayanagar, Bengaluru, Karnataka",
  email: "zenve@fashion.com",
};

export const appContent = {
  eyebrow: "Take the showroom with you",
  text: "Browse every men, women, pets and twinning design, save your fits and track orders right from your phone.",
  steps: [
    "Tap the download button and wait for the file to finish.",
    'Open the file, then allow "Install unknown apps" if Android asks.',
    "Launch the app from your app drawer.",
  ],
  buttonLabel: "Download Android app",
  meta: "Version 1.0 · Android 7.0 or newer",
  note: "Direct download, no app store needed",
};
