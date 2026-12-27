import { afterEach, expect, it, vi } from "vitest";

import { fetchPublic, isProxyable, readUpTo } from "@/features/projects/server/safe-fetch";

afterEach(() => vi.unstubAllGlobals());

const redirect = (location: string) => new Response(null, { status: 302, headers: { location } });

it.each([
  "http://example.com/",
  "https://localhost/",
  "https://localhost./",
  "https://127.0.0.1/",
  "https://2130706433/",
  "https://0.0.0.0/",
  "https://169.254.169.254/",
  "https://[::1]/",
  "https://[fd00::1]/",
  "https://printer.local/",
  "https://metadata.google.internal/",
])("refuses %s", (url) => {
  expect(isProxyable(new URL(url))).toBe(false);
});

it.each(["https://example.com/", "https://10.example.com/", "https://localhost.example.com/"])(
  "accepts %s",
  (url) => {
    expect(isProxyable(new URL(url))).toBe(true);
  },
);

it("follows a relative redirect on a public host", async () => {
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(redirect("/final.png"))
    .mockResolvedValueOnce(new Response("ok"));
  vi.stubGlobal("fetch", fetchMock);

  expect(await (await fetchPublic("https://example.com/a", {})).text()).toBe("ok");
  expect(String(fetchMock.mock.calls[1][0])).toBe("https://example.com/final.png");
});

it("never requests a private host reached by redirect", async () => {
  const fetchMock = vi.fn().mockResolvedValue(redirect("https://169.254.169.254/"));
  vi.stubGlobal("fetch", fetchMock);

  await expect(fetchPublic("https://example.com/a", {})).rejects.toThrow("Refused");
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

it("gives up on a redirect loop", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => redirect("https://example.com/a")),
  );
  await expect(fetchPublic("https://example.com/a", {})).rejects.toThrow("Too many redirects");
});

it("stops reading an endless body just past the limit", async () => {
  const cancel = vi.fn();
  const body = new ReadableStream({
    pull: (controller) => controller.enqueue(new Uint8Array(10)),
    cancel,
  });

  expect((await readUpTo(new Response(body), 25)).byteLength).toBe(30);
  expect(cancel).toHaveBeenCalled();
});

it("returns a short body whole", async () => {
  expect((await readUpTo(new Response("hello"), 25)).byteLength).toBe(5);
});
