# AGENTS.md

A pnpm + Turborepo monorepo: a Next.js web app, a NestJS API, and a contracts package they share.

## Layout

- `apps/web`: Next.js, App Router. Has its own `AGENTS.md`.
- `apps/api`: NestJS, ESM. Has its own `AGENTS.md`.
- `packages/contracts`: Zod schemas and their inferred types for every request and response. One file per feature, imported as `@repo/contracts/<feature>`.
- `.agents/skills`: Agent Skills for every coding agent. `.claude/skills` is a symlink to it.

A feature has the same name in all three places: `packages/contracts/src/<feature>.ts`, `apps/api/src/modules/<feature>/` and `apps/web/src/features/<feature>/`.

## Commands

Run these from the repo root. Use pnpm, never npm or npx (`pnpm dlx` replaces `npx`): pnpm downloads the Node.js version pinned in `package.json`, and npm refuses to run on any other version.

- `pnpm install`
- `pnpm dev`: web on http://localhost:3000, API on http://localhost:4000
- `pnpm check`: lint, typecheck and test in every package. Run it before calling a task done.
- `pnpm build`
- One package: `pnpm turbo run test --filter=api`

## Rules

- The contract comes first. Define or change the schema in `packages/contracts`, then use it on both sides: the API validates with it and the web app parses responses with it. Don't redeclare a request or response type inside an app.
- Apps never import from each other. Shared code goes in `packages/`.
- Add a dependency to the package that uses it: `pnpm add <pkg> --filter <package>`. A version used by more than one package goes in the `catalog` in `pnpm-workspace.yaml`.
- Keep agent instructions tool-neutral: `AGENTS.md` files and `.agents/skills` only. Don't add a `CLAUDE.md`, because Claude Code stops reading `AGENTS.md` when one exists.
