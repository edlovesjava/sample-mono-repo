# @profile/api

Express HTTP API for the profile service. Persists to a SQLite file managed by
the `@profile/db` package and returns shapes defined in `@profile/sdk`.

## Endpoints

| Method | Path        | Description                |
| ------ | ----------- | -------------------------- |
| GET    | /health     | Liveness probe             |
| GET    | /profiles   | List all profiles          |
| POST   | /profiles   | Create a profile           |

## Run

```bash
pnpm --filter @profile/db migrate   # ensure schema exists
pnpm --filter @profile/api dev      # http://localhost:4000
```
