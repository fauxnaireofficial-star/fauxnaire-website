# Fauxnaire Website + News Portal

Official website and business-crime news portal for **Fauxnaire** (`@Fauxnaire`), built with Next.js (App Router), Tailwind CSS, and MDX.

## Features

- **Auto-Synced YouTube Cases**: Fetches the `@Fauxnaire` YouTube RSS feed server-side (`revalidate = 3600`), filters out Shorts/trailers, and auto-parses chapters, sources, dollar amounts, and series from video descriptions.
- **News Portal (`/news`)**: MDX articles in `/content/news/` with category filters, verified sources, and linked documentary case files.
- **SEO & Structured Data**: Per-page metadata, Open Graph tags, `sitemap.xml`, `robots.txt`, `VideoObject` and `Article` JSON-LD schemas.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying on Vercel (from GitHub)

1. Push this repository to GitHub.
2. Import the repository in Vercel (`Framework Preset: Next.js`).
3. Optional environment variable when attaching your custom domain:
   - `NEXT_PUBLIC_SITE_URL=https://fauxnaire.com`
4. Click **Deploy**.
