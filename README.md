# Nexframe Portfolio

React / Express / tRPC / Drizzle starter adapted into the Nexframe camera-themed developer portfolio.

- `pnpm dev`: development server; honors `PORT` (default 3000).
- `pnpm build` / `pnpm start`: build and serve `dist/index.js` and `dist/public/`.
- `pnpm db:migrate`: apply checked-in migrations. `pnpm db:push`: generate and apply new schema changes.
- `pnpm check` / `pnpm test`: types and application tests.
- `pnpm build:static`: build the frontend-only site for static hosting.

## GitHub Pages

See [GITHUB_PAGES.md](./GITHUB_PAGES.md) for repository upload steps and the included deployment workflow.

The GitHub Pages workflow uses only the static React build. It does not start Express, tRPC, or Drizzle because this portfolio currently has no backend requirement.

The original preview project is not modified by this GitHub Pages copy. Platform-managed `/manus-storage/` image references remain in `client/src/lib/assets.ts`; replace them with your own public image URLs or repository-local assets before publishing the final portfolio.
