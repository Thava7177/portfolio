# Thavamurugan M — Portfolio

Personal portfolio and blog for **Thavamurugan M**, a GIS & full-stack web
developer. Built with Next.js (static export) and deployed for free on
Netlify.

- Hero, about, experience, projects, skills, certifications & education,
  blog, and a working contact form
- Cartographic design: topographic contours, live cursor lat/long readout,
  "feature inspector" profile card
- Light / dark theme, Ctrl/⌘ + K command palette, filterable projects,
  certificate gallery lightbox, active-section navigation
- SEO: Open Graph image, sitemap, JSON-LD (Person + BlogPosting), custom 404
- Fully static output — no server required

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, static export)
- TypeScript
- Tailwind CSS v4
- [next-themes](https://github.com/pacocoursey/next-themes) for the
  light/dark toggle
- [Framer Motion](https://www.framer.com/motion/) for section animations
- [lucide-react](https://lucide.dev/) for icons
- Markdown blog posts via `gray-matter` + `remark`
- [Netlify Forms](https://docs.netlify.com/forms/setup/) for the contact form

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
```

This generates a fully static site in the `out/` directory. A `postbuild`
step (`scripts/fix-export-prefetch.mjs`) then fixes a Next.js 16 static-export
quirk so client-side page prefetching works on static hosts like Netlify. Always
build with `npm run build` (not `npx next build`) so this step runs. The site
is written to `out/` (`npm run start`
does **not** apply — the site is static, not server-rendered). To preview the
static build locally:

```bash
npx serve out
```

## Project structure

```
src/
  app/                 routes, layout, SEO (sitemap, robots, OG image)
  components/          shared UI (navbar, footer, cards, theme toggle, ...)
  components/sections/ homepage sections (hero, about, experience, ...)
  content/blog/        blog posts (Markdown with frontmatter)
  data/resume.ts        all resume/profile content — single source of truth
  lib/blog.ts           blog post loading & parsing helpers
public/
  images/              profile photo
  certificates/        certificate images shown in the Education section
scripts/optimize-images.mjs   resizes/compresses images from asset/ into public/
```

## Customizing content

Almost everything on the site is driven by **[src/data/resume.ts](src/data/resume.ts)**:
personal info, social links, summary, experience, skills, projects,
education, and certifications. Edit this file to update the content shown on
the site.

### Adding a blog post

Add a new Markdown file to `src/content/blog/` with frontmatter:

```markdown
---
title: "Post title"
date: "2026-06-13"
excerpt: "Short summary shown on cards."
tags: ["Tag1", "Tag2"]
---

Post content in Markdown...
```

The post is automatically picked up by the blog listing, homepage preview,
and `sitemap.xml`.

### Updating images

Drop new certificate images into `asset/`, then run:

```bash
node scripts/optimize-images.mjs
```

This resizes and compresses them into `public/certificates/`.

Photos are handled separately. Put the originals in `asset/`
(`thavam_image_2.png` = hero photo, `thavam_image_1.png` = About portrait),
then run:

```bash
node scripts/process-profile-images.mjs
```

This writes `public/images/profile.jpg` and `public/images/about-portrait.jpg`.
Keep large originals out of `public/`: everything there is deployed.

## Deploying to Netlify

1. Push this repo to GitHub.
2. In Netlify, **Add new site → Import an existing project** and select the
   repo.
3. Build settings are already configured in [netlify.toml](netlify.toml):
   - Build command: `npm run build`
   - Publish directory: `out`
4. Deploy. The contact form works automatically via Netlify Forms once the
   site is live (no extra setup needed).

## Things to double-check before/after deploying

- **Site URL**: `siteUrl` in `src/data/resume.ts` is read from Netlify's `URL`
  build variable, so it always matches your live address (custom domain once
  connected). Set a `SITE_URL` environment variable in Netlify to override it.
- **Map coordinates / availability**: `personal.coordinates`, `personal.available`
  and `personal.roles` (the rotating hero words) are also in `src/data/resume.ts`.
- **Social links**: verify the LinkedIn and HackerRank URLs in
  `src/data/resume.ts` (`personal.social`).
- **Personal projects**: the personal/academic projects in
  `src/data/resume.ts` (`projects`) don't have `github`/`live` links yet —
  add them if you'd like visitors to view the code or live demos.
