# Charlottesville English Country Dance website

The [ecdcville.org](http://ecdcville.org) website, built with [Astro](https://astro.build), edited with
[Pages CMS](https://pagescms.org) and hosted on GitHub Pages.

## Editing

Sign in at [app.pagescms.org](https://app.pagescms.org) and open this repository. Saving a change commits it
here, and the site updates a minute or two later.

If a change doesn't show up, look at the **Actions** tab. When a build fails, the site stays as it was.

- All text is in `src/content`, and photos are in `src/assets/photos`.
- `home.md` and `schedule.md` have their own layouts. Every other file there is a page, so `workshops.md` would be
  at `/workshops/`. Rename or delete pages on GitHub, not in the CMS.
- `.pages.yml` defines the editing forms. If you add or rename a field, change `src/content.config.ts` too.

## Working on the code

Needs Node 24 and [pnpm](https://pnpm.io). If you don't have pnpm, run `corepack enable` once.

```sh
pnpm install
pnpm dev      # local preview with live reload
pnpm build    # production build in dist/
```

## Hosting

Every push to `main` runs `.github/workflows/deploy.yml`. It reads the site's address from
**Settings > Pages**, so after changing the custom domain there, run the workflow again.
