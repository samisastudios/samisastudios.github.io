// schema.org data (JSON-LD) for search engines. Never a price for printables (owner rule);
// the app is free, so its offer says 0.
import { app, brand } from "../copy/site";
import type { Product } from "./products";

const SITE = "https://samisastudios.github.io";
const abs = (path: string) => new URL(path, SITE).href;

export const profiles = [
  "https://www.instagram.com/samisa.studios/",
  "https://samisastudios.gumroad.com/",
  "https://payhip.com/samisastudios",
  "https://mintlink.in/c/samisastudios",
] as const;

const org = { "@type": "Organization", "@id": `${SITE}/#org`, name: brand.name, url: `${SITE}/` };

export function homeLd() {
  return [
    { "@context": "https://schema.org", ...org, email: brand.email, logo: abs("/favicon.svg"), sameAs: profiles },
    { "@context": "https://schema.org", "@type": "WebSite", name: brand.name, url: `${SITE}/`, publisher: { "@id": org["@id"] } },
  ];
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function productLd(product: Product, imageSrc: string, kind: string) {
  const d = product.data;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: d.title,
    description: d.summary,
    image: abs(imageSrc),
    url: abs(`/products/${product.id}/`),
    category: kind,
    brand: { "@type": "Brand", name: brand.name },
  };
}

export function appLd(description: string, imageSrc: string) {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: app.name,
    description,
    image: abs(imageSrc),
    operatingSystem: "Android",
    applicationCategory: "LifestyleApplication",
    installUrl: app.playUrl,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": org["@id"] },
  };
}
