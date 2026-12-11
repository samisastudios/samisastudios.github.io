// @ts-check
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://samisastudios.github.io",
  // Keeps the old addresses exactly: privacy/index.html, barakah-beads/privacy-policy.html.
  build: { format: "preserve" },
  compressHTML: true,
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
