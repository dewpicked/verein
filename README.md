# Dewpicked

A Next.js App Router site for Dewpicked. Requires Node.js 20.9 or later and pnpm.

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000. Use `pnpm typecheck` and `pnpm build` to validate changes. Run `pnpm start` to preview a production build.

## Content

Studio and project copy, image paths, and image descriptions live in `content/studio.ts`. Replace the artwork in `public/images/` or update the paths and descriptions there. Project pages use the shared template in `app/[project]/page.tsx`. Future sections can be added to the relevant project content and rendered by that template.

## Deployment

Commit this directory to a GitHub repository and import it into Vercel. Use the Next.js framework preset and set the root directory to the directory containing `package.json`. No environment variables are required. Add `dewpicked.se` under the Vercel project's domains and follow the DNS instructions Vercel provides.
