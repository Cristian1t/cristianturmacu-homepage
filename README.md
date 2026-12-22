# cristianturmacu.com

Personal website of Cristian Turmacu. Next.js (App Router), TypeScript and Tailwind CSS.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
pnpm lint
pnpm typecheck
```

## Content

- `lib/content.ts` holds facts that are the same everywhere: projects, links, screenshots, skills.
- `lib/locales/en.ts`, `ro.ts` and `it.ts` hold the words. TypeScript reports any text missing from a language.

English lives at `/`, Romanian at `/ro` and Italian at `/it`.

To add a project, add an entry to `projects` in `lib/content.ts`, 1600 × 1012 screenshots in `public/images/projects/`, and its text in all three languages. It then appears on the monitor, in the project list and on its own page.

Colours for both themes are at the top of `app/globals.css`. The share images are `public/images/og-*.png`.
