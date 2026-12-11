import type { Product } from "./products";

// One main shop per product, plus MintLink for buyers in India (owner, 2026-12-11).
// The export lists shops in the studio's order for each kind (stickers: Payhip first; everything
// else: Gumroad first). MintLink is never the main button, except for India-only products.
// Payhip only shows when it leads (sticker kits).

/** Products made only for buyers in India: MintLink leads, Gumroad is for Indians abroad. */
export const indiaFirst: readonly string[] = ["salaried-tax-calculator"];

type Store = Product["data"]["stores"][number];

export interface BuyLinks {
  main: Store;
  /** The second way to buy: MintLink for India, or Gumroad for India-only products. */
  alt?: Store;
}

export function buyLinks(product: Product): BuyLinks {
  const stores = product.data.stores;
  const find = (platform: string) => stores.find((s) => s.platform === platform);
  const mintlink = find("mintlink");
  if (indiaFirst.includes(product.id) && mintlink) {
    return { main: mintlink, alt: find("gumroad") };
  }
  const main = stores.find((s) => s.platform !== "mintlink") ?? stores[0]!;
  return { main, alt: main === mintlink ? undefined : mintlink };
}
