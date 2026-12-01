# Web

- `src/app` is for routing only. `page.tsx` and `layout.tsx` files stay thin and render components from `src/features`.
- `src/features/<feature>/` holds a feature's components, server actions and data fetching.
- Call the API with the helpers in `src/lib/api.ts` and a schema from `@repo/contracts`. `API_URL` sets the API address.
- Cache Components is on: a component that reads uncached data needs a `<Suspense>` boundary above it or `"use cache"`, otherwise the build fails.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
