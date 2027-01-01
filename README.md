# Mitosisphere website

Source for [mitosisphere.org](https://mitosisphere.org). Built with [Next.js](https://nextjs.org) (App Router) as a static export.

## Commands

Requires Node 20.9+.

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:3000 |
| `npm run build` | Build the site into `out/` |
| `npm run preview` | Serve `out/` |

## Structure

```
src/
  app/            one folder per page, plus layout.jsx, globals.css, sitemap.js
  components/     header, footer and other shared pieces
  data/           links, current exam, programs, testimonials, partners, team
  assets/         original photos
scripts/images.js resizes photos into public/img/ (generated, not committed)
public/           files served as they are (PDFs, logos)
```

## Common edits

- **Current exam or a link:** `src/data/site.js`. The hero button label in `src/app/page.jsx` names the season.
- **Team member:** add the photo to `src/assets/staff/`, then an entry in `src/data/team.js`.
- **Past paper:** add `<slug>-exam.pdf` and `<slug>-solutions.pdf` to `public/archives/`, then a line in `src/app/archives/page.jsx`.
- **New page:** add `src/app/<name>/page.jsx` and list it in `src/app/sitemap.js`.

Pushing to `main` deploys to GitHub Pages.

## Style

Sentence case, no all-caps text, one typeface (Figtree).
