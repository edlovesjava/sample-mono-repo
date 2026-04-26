# @profile/sdk

Shared domain types and HTTP client for the profile service. Imported by both
`@profile/api` (server-side, for response shapes) and `@profile/ui` (browser
client). Centralizing this code is the main reason the monorepo exists.

## Usage

```ts
import { ProfileClient } from "@profile/sdk";

const client = new ProfileClient({ baseUrl: "http://localhost:4000" });
const profiles = await client.list();
```
