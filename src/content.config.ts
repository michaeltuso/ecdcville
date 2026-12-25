import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The CMS may save a cleared field as null or an empty string; treat both as "not set".
const blankToUndefined = (value: unknown) => (value === null || value === '' ? undefined : value);
const optionalText = z.preprocess(blankToUndefined, z.string().optional());
const base = './src/content';

const home = defineCollection({
  loader: glob({ base, pattern: 'home.md' }),
  schema: ({ image }) =>
    z.object({
      description: optionalText,
      nextDance: z.preprocess(
        blankToUndefined,
        z
          .object({
            date: z.preprocess(blankToUndefined, z.coerce.date().optional()),
            details: optionalText,
            caller: optionalText,
            musicians: z.preprocess((value) => value || [], z.array(z.string())),
            note: optionalText,
          })
          .optional(),
      ),
      photos: z.preprocess(
        (value) => value || [],
        z.array(z.object({ image: image(), caption: optionalText })),
      ),
    }),
});

const pages = defineCollection({
  loader: glob({ base, pattern: '{about,contacts,directions}.md' }),
  schema: z.object({
    title: z.string(),
    description: optionalText,
    map: z.object({ latitude: z.number(), longitude: z.number() }).optional(),
  }),
});

const schedule = defineCollection({
  loader: glob({ base, pattern: 'schedule.yml' }),
  schema: z.object({
    title: z.string(),
    dances: z.array(
      z.object({
        date: z.string(),
        leaders: optionalText,
        musicians: optionalText,
        notes: optionalText,
      }),
    ),
  }),
});

export const collections = { home, pages, schedule };
