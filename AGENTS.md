<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Design and copy rules

- Keep the existing palette, Instrument Sans, IBM Plex Mono for the email address, and the dark contact section.
- All copy lives in `lib/content.ts`. The headline says what the company does and for whom. Use plain sentences, no slogans, and don't repeat a claim.
- No badges, eyebrow labels, numbered or icon cards, stats rows, gradients, or decorative motion. One primary button in the hero.
- Only state what is true today. No invented clients, testimonials, or numbers.
- Text meets WCAG AA contrast and links are at least 44px tall.
- If the headline changes, update `app/opengraph-image.png` and its alt text.
