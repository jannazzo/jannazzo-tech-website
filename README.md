# Jannazzo Tech website

Single-page marketing site for Jannazzo Tech LLC. Next.js (App Router), TypeScript, Tailwind CSS. Fully static; contact is `mailto:` only.

All copy lives in `lib/content.ts`. Design reference: `design-reference/`.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
```

## Build

```bash
npm run build
npm start       # serve the production build
npm run lint
```

## Deploy (Vercel)

1. Push the repo to GitHub.
2. In Vercel, **Add New → Project**, import the repo (Next.js is auto-detected; no env vars needed).
3. Deploy, then add the `jannazzo.tech` domain under **Settings → Domains**.
