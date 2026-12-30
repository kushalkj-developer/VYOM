# VYOM

## Project structure

- `app/` — Next.js App Router pages, layout, styles, and metadata routes
- `components/` — reusable UI components
- `libs/` — shared site settings and FAQ content
- `public/` — static assets served from the site root
- `scripts/` — build helpers, including the font downloader

## Development and deployment

Install dependencies with `npm install`, then run `npm run dev` for local development.
Run `npm run build` to create the static production site in `out/`. The build
downloads the site's font files into `public/fonts/` when they are not already
present.

For Cloudflare Pages, set the build command to `npm run build` and the output
directory to `out`. Other static hosts can deploy the same `out/` directory.
