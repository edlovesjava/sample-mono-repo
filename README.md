# profile-monorepo

A minimal, opinionated sample monorepo that accompanies the Medium article on
how to set up a TypeScript monorepo. It is intentionally small enough to read in
one sitting while still showing the moving parts of a realistic project.

```
monorepo/
  apps/
    profile-ui/      # React + Vite frontend
    profile-api/     # Express HTTP API
  libs/
    profile-sdk/     # Shared TypeScript SDK consumed by ui + api
  db/
    migrations/      # SQL migration files + tiny runner
  e2e/
    profile-tests/   # Playwright tests that exercise ui -> api
```

## Why a monorepo?

- **One source of truth.** The `Profile` type lives in `libs/profile-sdk` and
  is imported by both the API and the UI. There is no drift between client and
  server contracts.
- **Atomic changes.** A breaking change to the SDK forces both consumers to be
  updated in the same commit. CI catches mismatches immediately.
- **Shared tooling.** A single `tsconfig.base.json`, lint config, and CI
  pipeline removes per-repo bikeshedding.

## Tooling choices

| Concern        | Choice                          |
| -------------- | ------------------------------- |
| Package mgr    | `pnpm` workspaces               |
| Language       | TypeScript                      |
| Frontend       | React 18 + Vite                 |
| Backend        | Express 4                       |
| DB migrations  | Plain SQL + tiny Node runner    |
| E2E            | Playwright                      |

`pnpm` is preferred over `npm` and `yarn` for monorepos because of its strict,
content-addressed `node_modules` layout and first-class workspace support.

## Getting started

```bash
# 1. install everything
pnpm install

# 2. apply database migrations (uses ./db/profile.sqlite by default)
pnpm db:migrate

# 3. run the API and UI in two terminals
pnpm dev:api    # http://localhost:4000
pnpm dev:ui     # http://localhost:5173

# 4. run the e2e tests against the running stack
pnpm test:e2e
```

## Workspace recipes

- Run a script in every package: `pnpm -r run <script>`
- Run a script in one package: `pnpm --filter @profile/api <script>`
- Add a workspace dep: `pnpm --filter @profile/api add @profile/sdk@workspace:*`

## Layout rules

1. **`apps/*`** are deployable units. They depend on libs, never on each other.
2. **`libs/*`** are pure libraries. They never depend on apps.
3. **`db/`** owns schema and migrations. Apps read from it, never the reverse.
4. **`e2e/*`** depends on the full stack but nothing depends on it.

These rules keep the dependency graph a DAG and make it obvious where new code
should live.
