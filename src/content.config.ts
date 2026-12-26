import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The CMS may save a cleared field as null or an empty string; treat both as "not set".
const blankToUndefined = (value: unknown) => (value === null || value === '' ? undefined : value);
const optionalText = z.preprocess(blankToUndefined, z.string().optional());
// Smaller numbers come first in the menu; pages without one go last.
const menuPosition = z.preprocess(blankToUndefined, z.number().default(1000));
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

// Every other Markdown file is a page, at an address that matches its file name.
const pages = defineCollection({
  loader: glob({ base, pattern: ['*.md', '!home.md', '!schedule.md'] }),
  schema: z.object({
    title: z.string(),
    description: optionalText,
    showInMenu: z.preprocess(blankToUndefined, z.boolean().default(false)),
    menuLabel: optionalText,
    menuPosition,
    map: z
      .object({
        latitude: z.preprocess(blankToUndefined, z.number().optional()),
        longitude: z.preprocess(blankToUndefined, z.number().optional()),
      })
      .nullish(),
  }),
});

const schedule = defineCollection({
  loader: glob({ base, pattern: 'schedule.md' }),
  schema: z.object({
    title: z.string(),
    menuPosition,
    dances: z.array(
      z.object({
        // Shown as written, but YAML turns something like 2026-12-11 into a date object.
        date: z.preprocess(
          (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
          z.string(),
        ),
        leaders: optionalText,
        musicians: optionalText,
        notes: optionalText,
      }),
    ),
  }),
});

export const collections = { home, pages, schedule };
