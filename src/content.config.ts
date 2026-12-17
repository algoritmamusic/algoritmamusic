import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
  }),
});

const albums = defineCollection({
  loader: glob({ base: "./src/content/albums", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    artist: z.string(),
    releaseDate: z.coerce.date(),
    genre: z.string().optional(),
    cover: z.string(),
    label: z.string().optional(),
    youtube: z.string().optional(),
    spotify: z.string().optional(),
    apple: z.string().optional(),
    tracks: z.array(z.object({ title: z.string(), duration: z.string() })).optional(),
    songwriter: z.string().optional(),
    composer: z.string().optional(),
    producer: z.string().optional(),
  }),
});

export const collections = { blog, albums };
