// All page text, one object per area. Buyer-facing copy: US English, soft tone,
// no prices, never "handmade" or "AI".
export const brand = {
  name: "Samisa Studios",
  email: "samisa.studios@gmail.com",
  description: "Printable planners, sticker kits and spreadsheets, and Barakah Beads, a calm tasbih app.",
} as const;

export const nav = {
  skip: "Skip to content",
  menu: "Menu",
  close: "Close",
  links: [
    { label: "Planners", href: "/shop/planners/" },
    { label: "Sticker kits", href: "/shop/sticker-kits/" },
    { label: "Spreadsheets", href: "/shop/spreadsheets/" },
    { label: "Barakah Beads", href: "/barakah-beads/" },
  ],
} as const;

export const home = {
  title: "Samisa Studios: planners, sticker kits and a calm tasbih app",
  kicker: "Printables and apps",
  h1: "Beautiful tools for days that matter",
  lead: "Planners for Ramadan, celebrations and new seasons of life. Sticker kits and spreadsheets for every day. And Barakah Beads, a calm tasbih app.",
  primary: "Explore the collection",
  secondary: "Meet Barakah Beads",
  heroLabel: "A selection of our planners and sticker kits",
  collection: {
    h2: "The collection",
    lead: "Every design starts with one everyday need, made to be clear, calm and easy to use.",
  },
  featured: { h2: "From the collection", all: "See every product" },
  about: {
    h2: "A small studio, made with care",
    body: "Find our printables on Gumroad, or on MintLink if you are in India, and Barakah Beads on Google Play. Questions are always welcome.",
  },
} as const;

export const shop = {
  title: "Shop all printables",
  h2: "Everything in the shop",
  lead: "Download in a minute, print at home or use on a tablet.",
  all: "All",
  free: "Free",
  view: "View",
} as const;

export const product = {
  buy: "Get it on",
  getFree: "Get it free on",
  what: "What's inside",
  more: "You may also like",
  back: "Back to the shop",
  inIndia: "In India? Pay in ₹ on MintLink",
  outsideIndia: "Outside India? Get it on Gumroad",
} as const;

export const stores: Record<string, string> = {
  gumroad: "Gumroad",
  payhip: "Payhip",
  mintlink: "MintLink",
  "google-play": "Google Play",
};

export const app = {
  name: "Barakah Beads",
  playUrl: "https://play.google.com/store/apps/details?id=com.samisastudios.barakahbeads",
  get: "Get it free on Google Play",
  band: {
    h2: "A tasbih that feels real in your hand",
    lead: "A calm counter for your daily dhikr, after salah or through the day, in Ramadan and all year.",
    points: [
      "Real-looking beads and a gentle tap on every count",
      "Ready-made adhkar in Arabic and English",
      "Goals, history and streaks to keep you steady",
      "No account, no ads, everything stays on your phone",
    ],
    more: "More about the app",
  },
  page: {
    title: "Barakah Beads: a calm tasbih counter for Android",
    description: "A calm digital tasbih for your daily dhikr. Real-looking beads, goals and streaks. Private and offline.",
    h1: "A tasbih that feels real",
    lead: "Like a misbaha in your pocket. Tap the count button or the bead ring, feel each bead with a gentle vibration, and watch your progress fill the ring.",
    features: [
      {
        h3: "Ready-made adhkar",
        body: "SubhanAllah, Alhamdulillah and Allahu Akbar, istighfar, salawat and more, in Arabic and English. Or create your own.",
      },
      {
        h3: "Count your way",
        body: "Tap the button or the bead ring, or use your volume keys. Choose vibrations for each count, each round and your goal.",
      },
      {
        h3: "Stay consistent",
        body: "Daily history, a weekly chart and streaks, with an optional daily reminder that can skip days you have already counted.",
      },
      {
        h3: "Made to feel calm",
        body: "Elegant designs with light and dark mode, real stone beads to choose from, and no clutter.",
      },
    ],
    pro: {
      h2: "Barakah Beads Pro",
      body: "Everything above is free. One optional payment, with no subscription, adds three things.",
      note: "One payment through Google Play. No subscription.",
      widget: {
        h3: "Count from your home screen",
        wide: {
          body: "Tap + on the widget to count without opening the app.",
          alt: "A wide Barakah Beads widget with a + button",
        },
        square: {
          body: "Pick the size that fits, in your own colors or over a photo.",
          alt: "A square Barakah Beads widget with a large count and a + button",
        },
      },
      designs: {
        h3: "9 more designs, 14 in all",
        body: "Calm backgrounds for the counter and the whole app: rich patterns, soft leaves and painted roses.",
        names: ["Arabesque", "Eucalyptus", "Rose leaves", "Rose garden", "Midnight leaves", "Olive branch"],
      },
      history: {
        h3: "Your months and years",
        body: "History opens up beyond the week: see each month and each year, with totals for each dhikr.",
      },
    },
    widget: {
      kicker: "Home screen widget · Pro",
      h2: "Make the widget yours",
      lead: "Add it once, then give it the look you like. One style for every widget you place.",
      cards: {
        closed: {
          h3: "Count with the app closed",
          body: "Tap + and the count is saved straight away, even with the app closed or battery saver on.",
        },
        sizes: {
          h3: "Any size",
          body: "A slim strip, a narrow column, a wide bar or a large square. Resize it and it picks the layout that fits.",
          shapes: ["Strip", "Narrow", "Wide", "Large"],
        },
        colors: {
          h3: "Your colors",
          body: "Match the app's design, pick one of five themes, or follow your wallpaper's colors and dark mode (Android 12 and later).",
          wallpaper: "Wallpaper",
        },
        clear: {
          h3: "See-through or a photo",
          body: "Slide the background from solid to clear: at 0% only the count and + show over your wallpaper. Or use a photo from your gallery, gently darkened so the count stays easy to read.",
          solid: "Solid",
          see: "Clear",
        },
      },
      setup:
        "To style it: long-press the widget and tap the pencil (Android 12 and later), or open Settings, then Home screen widget.",
    },
    privacy: {
      h2: "Private by design",
      body: "No account and no sign-in. No ads and no tracking. Everything you count stays on your phone.",
      link: "Read the privacy policy",
    },
    shots: "Screens from the app",
  },
} as const;

export const footer = {
  shops: "Where to buy",
  privacyApp: "Barakah Beads privacy policy",
  privacyStats: "Studio Stats privacy policy",
  rights: "Samisa Studios",
} as const;

export const notFound = {
  title: "Page not found",
  h1: "This page isn't here",
  body: "It may have moved. The shop and the app are a click away.",
  home: "Go to the home page",
} as const;
