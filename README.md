# ScrapeCreators TypeScript SDK

Official TypeScript SDK for the [ScrapeCreators API](https://docs.scrapecreators.com/).

The client and its request/response types are generated from ScrapeCreators' published OpenAPI sample responses. The initial release covers all 186 documented operations.

## Install

```bash
pnpm add @scrapecreators/sdk
```

Node.js 20 or newer is required. Modern browsers with `fetch` are also supported.

## Usage

```ts
import { ScrapeCreators } from "@scrapecreators/sdk";

const scrapeCreators = new ScrapeCreators({
  apiKey: process.env.SCRAPECREATORS_API_KEY!,
});

const response = await scrapeCreators.getV2InstagramUserPosts({
  handle: "instagram",
  trim: true,
});

for (const item of response.items ?? []) {
  console.log(item.caption?.user?.pk); // string | undefined
}
```

POST endpoints use the same typed-parameter style:

```ts
const response = await scrapeCreators.postV1RedditPostComments({
  url: "https://www.reddit.com/r/example/comments/example",
});
```

## Request options

Every operation accepts request options after its API parameters:

```ts
const controller = new AbortController();

await scrapeCreators.getV2InstagramUserPosts(
  { handle: "instagram" },
  {
    signal: controller.signal,
    timeoutMs: 10_000,
    headers: { "x-request-id": "example" },
  },
);
```

The default timeout is 30 seconds. Set constructor or per-request `timeoutMs` to `0` to disable it.

## Errors

Non-2xx responses throw `ScrapeCreatorsError` with the HTTP status, parsed response body, and response headers:

```ts
import { ScrapeCreatorsError } from "@scrapecreators/sdk";

try {
  await scrapeCreators.getV2InstagramUserPosts({ handle: "missing" });
} catch (error) {
  if (error instanceof ScrapeCreatorsError) {
    console.error(error.status, error.body);
  }
}
```

## Contract and generation

- `openapi/openapi.json` is the pinned API contract used for a release.
- `pnpm generate` regenerates `src/generated.ts` deterministically.
- `pnpm check` verifies generated-code freshness, types, tests, and the production build.
- Response types come from the published sample responses, with formal OpenAPI schemas preferred when one is available.
- Sample-derived properties are optional because third-party payloads can add or omit fields.
- The SDK does not coerce or runtime-validate response fields. Existing production types remain unchanged.
- Opaque IDs shown as strings in the samples, including `items[].caption.user.pk`, are generated as strings.

## Development

```bash
pnpm install
pnpm generate
pnpm check
pnpm pack
```

Dependencies must satisfy the repository's 24-hour minimum release age policy.
