# Jannazzo Tech website

Marketing site for Jannazzo Tech LLC, an IT consulting business offering account migrations, AI implementations, and website design for individuals and local businesses.

It's a single static page. There are no forms, API routes, or analytics. Contact is by `mailto:info@jannazzo.tech` only.

## Stack

- [Next.js](https://nextjs.org) (App Router) and React, in TypeScript
- Tailwind CSS v4, with design tokens defined in `app/globals.css`
- Fonts via `next/font/google`: Instrument Sans and IBM Plex Mono

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command         | What it does                      |
| --------------- | --------------------------------- |
| `npm run dev`   | Start the dev server              |
| `npm run build` | Create a production build         |
| `npm start`     | Serve the production build        |
| `npm run lint`  | Run ESLint                        |

## Project structure

```
app/
  layout.tsx       Fonts, metadata, base <body>
  page.tsx         Composes the sections
  globals.css      Tailwind import and color/font tokens
  icon.svg         Favicon
components/
  Header.tsx  Hero.tsx  Services.tsx  Process.tsx  Contact.tsx  Footer.tsx
lib/
  content.ts       All copy, the email address, and the services/process lists
```

## Editing content

Almost everything you'd want to change lives in `lib/content.ts`: headline, services, process steps, contact copy, and the email address. Colors and fonts are tokens in `app/globals.css`.

The copy uses "we" throughout and avoids stating the size of the company. Keep that in mind when adding text.

## Deploying to Vercel

1. Push this repo to GitHub.
2. In Vercel, choose **Add New → Project** and import the repo. Next.js is detected automatically and no environment variables are needed.
3. Deploy.
4. To use the custom domain, add `jannazzo.tech` under **Settings → Domains** and set the DNS records Vercel shows you.

The footer year is computed at build time, so redeploy after New Year to refresh it.
