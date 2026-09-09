export interface ScrapeCreatorsOptions {
  apiKey: string;
  baseUrl?: string;
  fetch?: typeof globalThis.fetch;
  timeoutMs?: number;
}

export interface RequestOptions {
  signal?: AbortSignal;
  timeoutMs?: number;
  headers?: HeadersInit;
}

export class ScrapeCreatorsError extends Error {
  readonly status: number;
  readonly body: unknown;
  readonly headers: Headers;

  constructor(status: number, body: unknown, headers: Headers) {
    super(`ScrapeCreators API request failed with status ${status}`);
    this.name = "ScrapeCreatorsError";
    this.status = status;
    this.body = body;
    this.headers = headers;
  }
}

export abstract class BaseClient {
  readonly apiKey: string;
  readonly baseUrl: string;
  readonly timeoutMs: number;
  private readonly fetchFn: typeof globalThis.fetch;

  constructor(options: ScrapeCreatorsOptions) {
    if (!options?.apiKey?.trim()) throw new TypeError("apiKey is required");
    if (options.timeoutMs !== undefined && (!Number.isFinite(options.timeoutMs) || options.timeoutMs < 0)) {
      throw new TypeError("timeoutMs must be a non-negative finite number");
    }

    this.apiKey = options.apiKey;
    this.baseUrl = (options.baseUrl || "https://api.scrapecreators.com").replace(/\/+$/, "");
    this.timeoutMs = options.timeoutMs ?? 30_000;
    this.fetchFn = options.fetch || globalThis.fetch;
    if (!this.fetchFn) throw new TypeError("A fetch implementation is required");
  }

  protected async request<T>(
    method: string,
    apiPath: string,
    params: Record<string, unknown> | undefined,
    queryKeys: readonly string[],
    bodyKeys: readonly string[],
    pathKeys: readonly string[],
    options?: RequestOptions,
  ): Promise<T> {
    const values = params || {};
    const bodyKeySet = new Set(bodyKeys);
    const pathKeySet = new Set(pathKeys);
    let resolvedPath = apiPath;

    for (const key of pathKeys) {
      const value = values[key];
      if (value === undefined || value === null) throw new TypeError(`${key} is required`);
      resolvedPath = resolvedPath.replace(`{${key}}`, encodeURIComponent(String(value)));
    }

    const url = new URL(`${this.baseUrl}${resolvedPath}`);
    for (const key of queryKeys) {
      const value = values[key];
      if (value === undefined || value === null || bodyKeySet.has(key) || pathKeySet.has(key)) continue;
      if (Array.isArray(value)) {
        for (const item of value) url.searchParams.append(key, String(item));
      } else {
        url.searchParams.set(key, String(value));
      }
    }

    let body: string | undefined;
    if (bodyKeys.length) {
      const payload = Object.fromEntries(
        bodyKeys
          .filter((key) => values[key] !== undefined)
          .map((key) => [key, values[key]]),
      );
      body = JSON.stringify(payload);
    }

    const headers = new Headers(options?.headers);
    headers.set("accept", "application/json");
    headers.set("x-api-key", this.apiKey);
    if (body !== undefined) headers.set("content-type", "application/json");

    const controller = new AbortController();
    const externalSignal = options?.signal;
    const forwardAbort = () => controller.abort(externalSignal?.reason);
    if (externalSignal?.aborted) forwardAbort();
    else externalSignal?.addEventListener("abort", forwardAbort, { once: true });

    const timeoutMs = options?.timeoutMs ?? this.timeoutMs;
    const timer = timeoutMs > 0
      ? setTimeout(
          () => controller.abort(new DOMException(`Request timed out after ${timeoutMs}ms`, "TimeoutError")),
          timeoutMs,
        )
      : undefined;

    try {
      const response = await this.fetchFn(url, {
        method,
        headers,
        ...(body === undefined ? {} : { body }),
        signal: controller.signal,
      });

      const text = await response.text();
      let responseBody: unknown;
      if (text) {
        try {
          responseBody = JSON.parse(text);
        } catch {
          responseBody = text;
        }
      }

      if (!response.ok) {
        throw new ScrapeCreatorsError(response.status, responseBody, response.headers);
      }
      return responseBody as T;
    } finally {
      if (timer !== undefined) clearTimeout(timer);
      externalSignal?.removeEventListener("abort", forwardAbort);
    }
  }
}
