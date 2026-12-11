import { getCollection, type CollectionEntry } from "astro:content";
import { categories, type Category } from "../data/categories";

export type Product = CollectionEntry<"products">;

/** Every product, grouped in category order, then by title. */
export async function allProducts(): Promise<Product[]> {
  const order = categories.map((c) => c.type as string);
  const items = await getCollection("products");
  return items.sort(
    (a, b) => order.indexOf(a.data.type) - order.indexOf(b.data.type) || a.data.title.localeCompare(b.data.title),
  );
}

export function inCategory(items: Product[], category: Category): Product[] {
  return items.filter((p) => p.data.type === category.type);
}

/** The products named in `ids`, in that order; ids not in the shop are skipped. */
export function pick(items: Product[], ids: readonly string[]): Product[] {
  return ids.map((id) => items.find((p) => p.id === id)).filter((p): p is Product => Boolean(p));
}
