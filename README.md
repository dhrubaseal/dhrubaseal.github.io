# dhrubaseal.github.io

Personal portfolio site, built with [Astro](https://astro.build) and deployed to GitHub Pages via GitHub Actions.

## Development

```sh
npm install
npm run dev       # start the dev server
npm run build      # build the static site to dist/
npm run preview    # preview the production build locally
```

## Editing content

All page content lives in typed data files under `src/data/`, separate from markup:

- `src/data/site.ts` — name, tagline, social links, email, CV path
- `src/data/experience.ts` — work history timeline (`emphasis: 'primary' | 'muted'` controls whether an entry is shown in full or collapsed behind a "Show role details" disclosure)
- `src/data/skills.ts` — skill tags, grouped into clusters
- `src/data/projects.ts` — project cards (omit `href` for unpublished/private repos — the card shows a "Private repository" label instead of a link)

Components live in `src/components/`, the shared page shell (meta tags, fonts, header, footer) is `src/layouts/BaseLayout.astro`, and global styles/design tokens are in `src/styles/global.css`.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes it via GitHub Pages (repo Settings → Pages → Source must be set to "GitHub Actions").
