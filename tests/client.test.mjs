import test from "node:test";
import assert from "node:assert/strict";

import { ScrapeCreators, ScrapeCreatorsError } from "../dist/index.js";

test("GET serializes query values and authenticates without leaking the key", async () => {
  const calls = [];
  const client = new ScrapeCreators({
    apiKey: "secret-key",
    baseUrl: "https://example.test/",
    fetch: async (input, init) => {
      calls.push({ input: String(input), init });
      return Response.json({ ok: true });
    },
  });

  const response = await client.getV2InstagramUserPosts({
    handle: "instagram",
    trim: false,
    next_max_id: "a cursor",
  });

  assert.deepEqual(response, { ok: true });
  assert.equal(calls.length, 1);
  const requestUrl = new URL(calls[0].input);
  assert.equal(requestUrl.origin + requestUrl.pathname, "https://example.test/v2/instagram/user/posts");
  requestUrl.searchParams.sort();
  assert.deepEqual([...requestUrl.searchParams], [
    ["handle", "instagram"],
    ["next_max_id", "a cursor"],
    ["trim", "false"],
  ]);
  assert.equal(new Headers(calls[0].init.headers).get("x-api-key"), "secret-key");
  assert.equal(calls[0].init.method, "GET");
});

test("POST sends params as JSON", async () => {
  let captured;
  const client = new ScrapeCreators({
    apiKey: "secret-key",
    fetch: async (input, init) => {
      captured = { input: String(input), init };
      return Response.json({ success: true });
    },
  });

  await client.postV1RedditPostComments({ url: "https://reddit.com/r/test/comments/1" });

  assert.equal(captured.input, "https://api.scrapecreators.com/v1/reddit/post/comments");
  assert.equal(captured.init.method, "POST");
  assert.equal(new Headers(captured.init.headers).get("content-type"), "application/json");
  assert.deepEqual(JSON.parse(captured.init.body), { url: "https://reddit.com/r/test/comments/1" });
});

test("non-2xx responses throw a structured ScrapeCreatorsError", async () => {
  const body = { error: "invalid handle", code: "bad_request" };
  const client = new ScrapeCreators({
    apiKey: "secret-key",
    fetch: async () => Response.json(body, { status: 400 }),
  });

  await assert.rejects(client.getV2InstagramUserPosts({ handle: "missing" }), (error) => {
    assert.ok(error instanceof ScrapeCreatorsError);
    assert.equal(error.status, 400);
    assert.deepEqual(error.body, body);
    assert.equal(error.message, "ScrapeCreators API request failed with status 400");
    return true;
  });
});

test("constructor rejects a missing API key", () => {
  assert.throws(() => new ScrapeCreators({ apiKey: "  " }), /apiKey is required/);
});

test("per-request AbortSignal is forwarded deterministically", async () => {
  let receivedSignal;
  const client = new ScrapeCreators({
    apiKey: "secret-key",
    fetch: async (_input, init) => {
      receivedSignal = init.signal;
      return new Promise((_resolve, reject) => {
        init.signal.addEventListener("abort", () => reject(init.signal.reason), { once: true });
      });
    },
  });
  const controller = new AbortController();
  const request = client.getV2InstagramUserPosts({ handle: "instagram" }, { signal: controller.signal });
  const reason = new DOMException("cancelled", "AbortError");
  controller.abort(reason);

  await assert.rejects(request, (error) => error === reason);
  assert.equal(receivedSignal.aborted, true);
});

test("timeout aborts a pending fetch with TimeoutError", async () => {
  const client = new ScrapeCreators({
    apiKey: "secret-key",
    timeoutMs: 5,
    fetch: async (_input, init) => new Promise((_resolve, reject) => {
      init.signal.addEventListener("abort", () => reject(init.signal.reason), { once: true });
    }),
  });

  await assert.rejects(
    client.getV2InstagramUserPosts({ handle: "instagram" }),
    (error) => error instanceof DOMException && error.name === "TimeoutError",
  );
});

test("timeout remains active while the response body is streaming", { timeout: 500 }, async () => {
  const client = new ScrapeCreators({
    apiKey: "key",
    timeoutMs: 5,
    fetch: async (_input, init) =>
      new Response(
        new ReadableStream({
          start(controller) {
            init.signal.addEventListener(
              "abort",
              () => controller.error(init.signal.reason),
              { once: true },
            );
          },
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      ),
  });

  await assert.rejects(
    client.getV1AccountCreditBalance(),
    (error) => error instanceof DOMException && error.name === "TimeoutError",
  );
});
