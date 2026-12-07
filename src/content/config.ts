import { defineCollection, z } from 'astro:content';

const item = z.object({
  name: z.string(),
  order: z.number(),
  title: z.string(),
  answer: z.string(),
  steps: z.array(z.string()),
  body: z.array(z.string()),
  shortId: z.string(),
  youtubeUrl: z.string(),
  status: z.string(),
  postedAt: z.string(),
  durationSec: z.number(),
  episode: z.string(),
});

const vehicles = defineCollection({
  type: 'data',
  schema: item.extend({ note: z.string() }),
});
const methods = defineCollection({
  type: 'data',
  schema: item.extend({ payout: z.string() }),
});
const myths = defineCollection({
  type: 'data',
  schema: item.extend({ claim: z.string(), verdict: z.string() }),
});
const spots = defineCollection({ type: 'data', schema: item });
const topics = defineCollection({ type: 'data', schema: item });

const residents = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    line: z.string(),
    img: z.string(),
    order: z.number(),
    episodeUrl: z.string(),
    episodeTitle: z.string(),
  }),
});
const regions = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    img: z.string(),
    stills: z.number(),
    line: z.string(),
    order: z.number(),
  }),
});

export const collections = { vehicles, methods, myths, spots, topics, residents, regions };
