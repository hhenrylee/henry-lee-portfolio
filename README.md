# Henry Lee — Portfolio

Personal portfolio site built with Next.js (App Router), React, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Project structure

- `app/page.js` — assembles the homepage from the section components
- `app/layout.js` — root layout, fonts, page metadata (title/description for SEO)
- `app/globals.css` — color theme (navy + amber) and global styles
- `components/` — one file per section: `Nav`, `Hero`, `About`, `Experience`, `Projects`, `Skills`, `Contact`, `Footer`

## Before you deploy

1. **Add your resume PDF.** Drop your resume file into `public/` and name it
   `HenryLee_Resume.pdf` (or update the `href` in `components/Nav.js` and
   `components/Contact.js` to match whatever filename you use).
2. **Add a photo (optional).** The hero currently has no headshot. If you want
   one, drop an image into `public/` and render it with `next/image` in
   `components/Hero.js`.
3. **Update content as your resume changes** — experience, projects, and
   skills are plain data arrays at the top of each component file in
   `components/`, so no HTML digging required to edit copy.
4. **Favicon** — replace `app/favicon.ico` with your own if you'd like.

## Deploying

The easiest option is [Vercel](https://vercel.com/new) (made by the Next.js
team, free for personal sites):

1. Push this project to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, and click Deploy.
3. Vercel will give you a live URL (e.g. `henrylee.vercel.app`), and you can
   attach a custom domain later if you want one.

Every time you push to the repo's main branch afterward, Vercel redeploys
automatically.
