import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";
import { productTypes } from "./data/categories";

// Written by the studio's export command — never edit products.json by hand.
const products = defineCollection({
  loader: file("src/content/products.json"),
  schema: ({ image }) =>
    z.object({
      type: z.enum(productTypes),
      title: z.string(),
      subtitle: z.string(),
      summary: z.string(),
      points: z.array(z.string()),
      format: z.string(),
      free: z.boolean(),
      image: image(),
      stores: z.array(z.object({ platform: z.string(), url: z.url() })).min(1),
    }),
});

export const collections = { products };
