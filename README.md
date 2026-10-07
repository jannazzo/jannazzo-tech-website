# Jannazzo Tech website

Marketing site for Jannazzo Tech LLC, an IT consulting business offering account migrations, AI implementations, and website design for individuals and local businesses.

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
  globals.css      Tailwind import and color/font tokens
  icon.svg         Favicon
components/
  Header.tsx  Hero.tsx  Services.tsx  Process.tsx  Contact.tsx  Footer.tsx
lib/
  content.ts       All copy, the email address, and the services/process lists
```
