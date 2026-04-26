# @profile/e2e

Playwright tests that exercise `@profile/ui` against a live `@profile/api`. In
local dev, `playwright.config.ts` boots both servers via `webServer`. In CI,
set `CI=true` and start the servers yourself - that lets the pipeline cache and
parallelize them however it likes.

## Run

```bash
pnpm --filter @profile/db migrate
pnpm --filter @profile/e2e test          # boots ui + api automatically
pnpm --filter @profile/e2e test:headed   # watch it run
pnpm --filter @profile/e2e report        # open the HTML report
```
