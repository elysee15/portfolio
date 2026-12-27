/**
 * Fetching addresses a third party controls: an og:image comes from someone
 * else's HTML, and any site can redirect. Every hop is checked and no body is
 * read past its limit.
 */

import "server-only";

const MAX_REDIRECTS = 5;

/** IP literals (`URL` normalizes every IPv4 spelling) and names that never leave a network. */
const PRIVATE_HOST = /^(\[.*\]|[\d.]+|(.*\.)?(localhost|local|internal))\.?$/i;

/**
 * `https` only, and never an address inside the deployment's own network. A
 * public name resolving to a private address is stopped by TLS: the internal
 * host has no certificate for that name.
 */
export function isProxyable(url: URL): boolean {
  return url.protocol === "https:" && !PRIVATE_HOST.test(url.hostname);
}

/** `fetch`, with `isProxyable` applied to every redirect. Throws when a hop is refused. */
export async function fetchPublic(target: string, init: RequestInit): Promise<Response> {
  let url = new URL(target);

  for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
    if (!isProxyable(url)) throw new Error(`Refused to fetch ${url.origin}`);

    const response = await fetch(url, { ...init, redirect: "manual" });
    const location = response.headers.get("location");
    if (response.status < 300 || response.status >= 400 || !location) return response;

    await response.body?.cancel();
    url = new URL(location, url);
  }

  throw new Error(`Too many redirects from ${target}`);
}

/**
 * The body, abandoned as soon as it grows past `limit`: a result longer than
 * `limit` is truncated. `content-length` is optional, so it proves nothing.
 */
export async function readUpTo(response: Response, limit: number): Promise<ArrayBuffer> {
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  let size = 0;

  const reader = response.body?.getReader();
  while (reader && size <= limit) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    size += value.byteLength;
  }
  await reader?.cancel();

  return new Blob(chunks).arrayBuffer();
}
