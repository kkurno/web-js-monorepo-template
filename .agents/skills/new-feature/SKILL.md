---
name: new-feature
description: Add a feature that spans this monorepo - a contract in packages/contracts, a NestJS module in apps/api and a feature folder in apps/web. Use when adding a new endpoint, resource or page backed by the API.
---

# Add a feature

Use one kebab-case name for the feature in all three places. The examples use `notes`. The `health` feature is a complete, minimal example to copy from.

## 1. Contract

Create `packages/contracts/src/notes.ts` with a Zod schema and an inferred type for each request and response:

```ts
import { z } from 'zod';

export const createNoteSchema = z.object({ title: z.string().min(3) });
export type CreateNote = z.infer<typeof createNoteSchema>;

export const noteSchema = z.object({ id: z.number(), title: z.string() });
export type Note = z.infer<typeof noteSchema>;
```

Both apps import it as `@repo/contracts/notes`. No barrel file or `exports` change is needed.

## 2. API

Create `apps/api/src/modules/notes/` with `notes.module.ts`, `notes.controller.ts` and `notes.service.ts`, then add `NotesModule` to the `imports` in `apps/api/src/app.module.ts`.

Validate input by passing the contract schema to the parameter decorator. The global `StandardSchemaValidationPipe` answers an invalid body with a 400.

```ts
@Post()
create(@Body({ schema: createNoteSchema }) body: CreateNote): Note {
  return this.notes.create(body);
}
```

- Relative imports end in `.js`.
- Import an injected class as a value, not with `import type`, or Nest can't resolve it.

## 3. Web

Create `apps/web/src/features/notes/` for the components and data fetching, and render them from a route in `apps/web/src/app`. Parse every response with the contract schema:

```ts
const notes = await apiGet("/notes", z.array(noteSchema));
```

`apps/web/src/lib/api.ts` only has `apiGet`. Add a sibling helper there the first time another HTTP method is needed.

## 4. Test

Add a `*.spec.ts` beside the controller that calls the route with supertest and parses the body with the response schema, as `health.controller.spec.ts` does. Cover the 400 for an invalid body when the route takes input.

## 5. Verify

Run `pnpm check` from the repo root.
