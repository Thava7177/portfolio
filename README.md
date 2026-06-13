# Thavamurugan M — Portfolio

Personal portfolio and blog for **Thavamurugan M**, a GIS & full-stack web
developer. Built with Next.js (static export) and deployed for free on
Netlify.

- Hero, about, experience, projects, skills, certifications & education,
  blog, and a working contact form
- Light / dark theme toggle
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

This generates a fully static site in the `out/` directory (`npm run start`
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
  images/              profile photos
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

The hero and about-section photos are handled separately. Replace
`asset/profile-source.png` (hero/passport photo), `asset/profile-about-light-source.png`,
and `asset/profile-about-dark-source.png` (about section, shown in light/dark mode
respectively), then run:

```bash
node scripts/process-profile-images.mjs
```

This writes `public/images/profile.jpg`, `public/images/profile-about-light.jpg`,
and `public/images/profile-about-dark.jpg`.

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

- **Site URL**: `src/app/layout.tsx`, `src/app/sitemap.ts`, and
  `src/app/robots.ts` use a placeholder domain
  (`https://thavamurugan.dev`). Update these to your real Netlify URL or
  custom domain.
- **Social links**: verify the LinkedIn and HackerRank URLs in
  `src/data/resume.ts` (`personal.social`).
- **Personal projects**: the personal/academic projects in
  `src/data/resume.ts` (`projects`) don't have `github`/`live` links yet —
  add them if you'd like visitors to view the code or live demos.
