import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { handle } from "../lib/server.js";
import { TOOLS } from "../lib/tools.js";

const mint = "A".repeat(32);
const pairs = "https://api.dexscreener.com/tokens/v1/solana/" + mint;
const fixture = name => JSON.parse(readFileSync(new URL("./fixtures/" + name + ".json", import.meta.url)));

function mockApi(t, routes) {
  const urls = [];
  t.mock.method(globalThis, "fetch", async url => {
    urls.push(url);
    return Object.hasOwn(routes, url) ? Response.json(routes[url]) : new Response("", { status: 404 });
  });
  return urls;
}

async function call(name, args) {
  const { result } = await handle({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } });
  assert.equal(result.isError, false, result.content[0].text);
  return JSON.parse(result.content[0].text);
}

test("token_info reports the deepest pair and its age in hours", async t => {
  t.mock.method(Date, "now", () => Date.parse("2024-01-01T02:30:00Z"));
  mockApi(t, { [pairs]: fixture("pairs") });
  const info = await call("token_info", { mint });
  assert.deepEqual([info.found, info.pool, info.symbol, info.liquidityUsd, info.priceUsd, info.ageHours],
    [true, "deep", "ABC", 800, 0.25, 2.5]);
});

test("token_info explains an empty result", async t => {
  mockApi(t, { [pairs]: [] });
  const info = await call("token_info", { mint });
  assert.equal(info.found, false);
  assert.match(info.note, /No DEX pool/);
});

test("screen_tokens applies the inclusive age threshold in minutes and pump suffix", async t => {
  t.mock.method(Date, "now", () => Date.parse("2024-01-01T00:10:00Z"));
  const page = "https://api.geckoterminal.com/api/v2/networks/solana/trending_pools?include=base_token&page=1";
  const urls = mockApi(t, { [page]: fixture("gecko") });
  const data = await call("screen_tokens", { maxAgeMinutes: 5, pumpOnly: true });
  assert.deepEqual(urls, [page]);
  assert.equal(data.count, 1);
  assert.deepEqual(data.tokens.map(row => [row.mint, row.ageMinutes]), [["Apump", 5]]);
  assert.ok(!("ageMs" in data.tokens[0]));
});

test("screen_tokens caps oversized limits even when invoked directly", async t => {
  const ids = Array.from({ length: 55 }, (_, i) => "T" + i);
  // Many pairs can be returned by one boosted lookup.
  mockApi(t, {
    "https://api.dexscreener.com/token-boosts/top/v1": [{ chainId: "solana", tokenAddress: "T0" }],
    "https://api.dexscreener.com/tokens/v1/solana/T0": ids.map(address => ({ baseToken: { address } })),
  });
  const result = await TOOLS.find(tool => tool.name === "screen_tokens").run({ source: "boosted", limit: 100 });
  assert.equal(result.count, 50);
  assert.equal(result.tokens.length, 50);
});
