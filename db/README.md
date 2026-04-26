# @profile/db

Schema-as-code for the profile service. Migrations are plain `.sql` files in
`migrations/`, applied in lexicographic order by `scripts/migrate.ts`. Applied
migrations are tracked in a `_migrations` table so each runs at most once.

## Usage

```bash
pnpm --filter @profile/db migrate           # apply pending migrations
DB_PATH=/tmp/profile.sqlite pnpm --filter @profile/db migrate
```

## Adding a migration

1. Create `migrations/NNNN_description.sql` with a higher `NNNN` than the
   previous file.
2. Make it idempotent where reasonable (`CREATE TABLE IF NOT EXISTS`,
   `INSERT OR IGNORE`).
3. Never edit a migration that has been applied in any environment - add a new
   one instead.
