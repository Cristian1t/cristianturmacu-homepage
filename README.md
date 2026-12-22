# cristianturmacu.com

Personal website of Cristian Turmacu. Next.js (App Router), TypeScript, Tailwind CSS and three.js.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
pnpm lint
pnpm typecheck
```

All projects, timeline entries, skills and links are in `lib/content.ts`. To add a project, add an entry to `projects` and a screenshot in `public/images/projects/`.

`public/computer.glb` is the [retro computer by Brandon Westlake](https://sketchfab.com/dr.badass2142), compressed with:

```bash
npx @gltf-transform/cli optimize original.glb public/computer.glb \
  --compress meshopt --texture-compress webp --texture-size 1024 --simplify false
```

`public/images/computer.webp` is the still image shown until the model loads. It must match the starting angle in `lib/computer-scene.ts`.
