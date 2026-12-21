# Jannazzo Tech website

Website for Jannazzo Tech LLC, which takes on defined technology projects for small businesses.

It's a single static page. There are no forms, API routes, or analytics. Contact is by email only: info@jannazzo.tech.

## Stack

- [Next.js](https://nextjs.org) (App Router) and React, in TypeScript
- Tailwind CSS v4
- Fonts via `next/font/google`: Instrument Sans and IBM Plex Mono

## Project structure

```
app/
  layout.tsx       Fonts, metadata, base <body>
  page.tsx         Composes the sections
  not-found.tsx    404 page
  globals.css      Tailwind import and color/font tokens
  icon.svg         Favicon
  opengraph-image.png  Share image (alt text in the .alt.txt file)
components/
  Header.tsx  Hero.tsx  Services.tsx  Contact.tsx  Footer.tsx
lib/
  content.ts       All copy, the email address, and the example projects list
```
