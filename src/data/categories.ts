// Product type (from products.json) → the shop category it shows under.
// A new product type must be added here, or the build fails (content.config.ts).
export const categories = [
  {
    slug: "planners",
    type: "planner",
    label: "Planners",
    title: "Printable planners",
    blurb: "Celebrations, Ramadan and Eid, cycle care and the weeks after birth.",
    count: (n: number) => `${n} printable planners`,
    icon: "plan",
    tile: "var(--gradient-tile-1)",
  },
  {
    slug: "sticker-kits",
    type: "sticker-sheet",
    label: "Sticker kits",
    title: "Printable sticker kits",
    blurb: "Ready-to-cut sticker sheets for journals, planners and jars.",
    count: (n: number) => `${n} ready-to-cut designs`,
    icon: "sticker",
    tile: "var(--gradient-tile-2)",
  },
  {
    slug: "spreadsheets",
    type: "sheet",
    label: "Spreadsheets",
    title: "Excel spreadsheets",
    blurb: "Editable Excel tools for your money.",
    count: (n: number) => `${n} editable Excel tools`,
    icon: "sheet",
    tile: "var(--gradient-tile-3)",
  },
] as const;

export type Category = (typeof categories)[number];
export const productTypes = categories.map((c) => c.type) as [Category["type"], ...Category["type"][]];

export function categoryOf(type: string): Category {
  const found = categories.find((c) => c.type === type);
  if (!found) throw new Error(`No shop category for product type "${type}" (src/data/categories.ts).`);
  return found;
}

// Kind of item a product's card names (singular).
export const itemLabel: Record<Category["type"], string> = {
  planner: "Planner",
  "sticker-sheet": "Sticker kit",
  sheet: "Spreadsheet",
};
