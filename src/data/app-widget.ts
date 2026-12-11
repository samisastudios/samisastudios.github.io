// The Barakah Beads widget's colour themes, as the app draws its swatches (card + accent dot).
// Copied from the app (barakah-beads src/constants/theme.ts, THEMES deep900 / accent): app data,
// not site styling, so the hex values live here and not in tokens.css.
export const widgetThemes = [
  { name: "Burgundy", card: "#24070F", dot: "#CDA45E" },
  { name: "Emerald", card: "#0F2A1F", dot: "#C9A55C" },
  { name: "Midnight", card: "#0B1626", dot: "#D1B06B" },
  { name: "Sandalwood", card: "#22160C", dot: "#C99A5B" },
  { name: "Rose", card: "#4A2030", dot: "#DDA48F" },
] as const;

// The "Wallpaper" choice: the app shows a hint of a tonal palette (real colours come from the phone).
export const wallpaperTones = ["#D9E3F7", "#E9DDF4", "#F6DED8", "#DDEDDC"] as const;
