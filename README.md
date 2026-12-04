# Stoneyarts

Portfolio site for Stoney Artz: paintings, mask studies and hand-painted wearables.

Next.js (App Router), deployed on Vercel.

- `lib/works.ts`: every piece (title, category, blurb, images)
- `lib/site.ts`: name, description, contact links
- `public/works/full` (1800px) and `public/works/thumb` (800px): pre-compressed JPEGs

`images.unoptimized` is on in `next.config.ts`, so the Vercel image optimiser is bypassed and images are served as-is. To add a piece, resize it into both folders and add an entry to `lib/works.ts`.

```bash
npm install
npm run dev
```
