# @profile/ui

React + Vite frontend. Talks to `@profile/api` through `/api/*`, which Vite
proxies to `http://localhost:4000` in dev. Both the request shapes and the HTTP
client come from `@profile/sdk`.

## Run

```bash
pnpm --filter @profile/api dev   # start the API first
pnpm --filter @profile/ui dev    # http://localhost:5173
```
