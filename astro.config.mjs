// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://samisastudios.github.io",
  // Keeps the old addresses exactly: privacy/index.html, barakah-beads/privacy-policy.html.
  build: { format: "preserve" },
  compressHTML: true,
  // sitemap-index.xml + sitemap-0.xml; the 404 page stays out.
  // URLs written exactly as the pages' canonical addresses: folders end in "/", the app's
  // policy keeps ".html" (Google Play links to it).
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
      serialize: (item) => {
        if (item.url.endsWith("/barakah-beads/privacy-policy")) item.url += ".html";
        else if (!item.url.endsWith("/")) item.url += "/";
        return item;
      },
    }),
  ],
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Marcellus",
      cssVariable: "--font-heading-face",
      weights: [400],
      fallbacks: ["Georgia", "serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Jost",
      cssVariable: "--font-body-face",
      weights: [400, 500],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],
});
