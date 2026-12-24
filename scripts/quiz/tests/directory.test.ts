import test from "node:test";
import assert from "node:assert/strict";
import { openQuestionDirectory } from "../src/data.js";
import type { Manifest } from "../src/types.js";
const url = new URL("https://example.test/manifest.json");
const manifest = {
  schemaVersion: 3,
  bankFingerprint: "v",
  preview: false,
  catalogs: { questions: "all", questionIndex: "index" }
} as Manifest;
const rows = ["a", "b", "c"].map((id, i) => ({
  id,
  version: 1,
  status: "published",
  part: i < 2 ? 0 : 1,
  stemHtml: "<p>" + id + "</p>"
}));
test("catalog requests only referenced parts and coalesces repeated reads", async t => {
  const calls: string[] = [];
  const files: Record<string, unknown> = {
    index: { bankFingerprint: "v", version: 1, rows, parts: ["one", "two"], search: "text" },
    one: { bankFingerprint: "v", questions: rows.slice(0, 2) },
    two: { bankFingerprint: "v", questions: rows.slice(2) },
    all: rows,
    text: { bankFingerprint: "v", text: ["a", "b", "c"] }
  };
  t.mock.method(globalThis, "fetch", async (url: URL) => {
    const key = url.pathname.slice(1);
    calls.push(key);
    return Response.json(files[key]);
  });
  const dir = await openQuestionDirectory(url, manifest, new AbortController().signal);
  await Promise.all([dir.get(["a"]), dir.get(["b"])]);
  assert.deepEqual(calls, ["index", "one"]);
  assert.deepEqual(
    (await dir.get(["c", "a", "missing"])).map(q => q.id),
    ["c", "a"]
  );
  assert.equal((await dir.text()).get("b"), "b");
  const legacy = await openQuestionDirectory(
    url,
    { ...manifest, catalogs: { ...manifest.catalogs, questionIndex: undefined } },
    new AbortController().signal
  );
  assert.equal((await legacy.get(["c"]))[0].id, "c");
});
test("inconsistent versions refresh once without mixing catalogs", async t => {
  const calls: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: URL) => {
    calls.push(url.pathname);
    return Response.json({ ...manifest, bankFingerprint: "other" });
  });
  await assert.rejects(() => openQuestionDirectory(url, manifest, new AbortController().signal), /已更新/);
  assert.deepEqual(calls, ["/index", "/manifest.json"]);
});
