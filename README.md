# project-repo-template

A lean monorepo template: Next.js (`apps/web`), NestJS (`apps/api`) and shared Zod contracts (`packages/contracts`), on pnpm workspaces and Turborepo.

## Start

You need pnpm 12 (`corepack enable`, or `brew upgrade pnpm`). pnpm downloads the pinned Node.js version itself.

```sh
pnpm install
pnpm dev      # web: http://localhost:3000, API: http://localhost:4000
pnpm check    # lint, typecheck, test
pnpm build
```

Conventions for people and coding agents are in [AGENTS.md](AGENTS.md). The steps for adding a feature are in [.agents/skills/new-feature/SKILL.md](.agents/skills/new-feature/SKILL.md).
