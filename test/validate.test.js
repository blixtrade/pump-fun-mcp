import test from "node:test";
import assert from "node:assert/strict";
import { handle } from "../lib/server.js";
import { TOOL_MAP } from "../lib/tools.js";

const mint = "So11111111111111111111111111111111111111112";
const address = "0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82";
const call = (name, args) => handle({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } });

for (const [name, args, argument] of [
  ["top_holders", { mint, limit: "ten" }, "limit"],
  ["whale_trades", { mint, minUsd: "1k" }, "minUsd"],
  ["whale_trades", { mint, limit: 0 }, "limit"],
  ["screen_tokens", { maxAgeMinutes: null }, "maxAgeMinutes"],
  ["screen_tokens", { limit: 0 }, "limit"],
  ["screen_tokens", { sort: "invalid" }, "sort"],
  ["top_holders", { mint, limit: 4 }, "limit"],
  ["top_holders", { mint, limit: 21 }, "limit"],
  ["top_holders", { mint, limit: 5.5 }, "limit"],
  ["whale_trades", { mint, minUsd: Infinity }, "minUsd"],
  ["screen_tokens", { minLiquidityUsd: NaN }, "minLiquidityUsd"],
  ["screen_tokens", { pumpOnly: "false" }, "pumpOnly"],
  ["token_info", {}, "mint"],
  ["token_info", { mint: null }, "mint"],
  ["token_info", { mint: undefined }, "mint"],
  ["multichain_rug_check", { address }, "chain"],
  ["multichain_rug_check", { address, chain: "mars" }, "chain"],
]) {
  test(`rejects ${name}.${argument}=${String(args[argument])} before the handler`, async (t) => {
    // A handler spy prevents every real network call, even before the fix.
    const run = t.mock.method(TOOL_MAP.get(name), "run", async () => ({}));
    const r = await call(name, args);
    assert.equal(run.mock.callCount(), 0);
    assert.equal(r.result.isError, true);
    assert.match(r.result.content[0].text, new RegExp(argument));
  });
}

test("tools/call passes schema defaults for omitted optional arguments", async (t) => {
  const run = t.mock.method(TOOL_MAP.get("screen_tokens"), "run", async () => ({}));
  const args = Object.freeze({});
  const r = await call("screen_tokens", args);
  assert.equal(r.result.isError, false);
  assert.deepEqual(run.mock.calls[0].arguments, [{ source: "trending", sort: "vol", limit: 15 }]);
  assert.deepEqual(args, {});
});

test("tools/call preserves supplied valid falsy values and admits unknown properties", async (t) => {
  const run = t.mock.method(TOOL_MAP.get("screen_tokens"), "run", async () => ({}));
  const args = Object.freeze({ maxAgeMinutes: 0, pumpOnly: false, minChange1hPct: -1.5, limit: 1, extension: "keep" });
  const r = await call("screen_tokens", args);
  assert.equal(r.result.isError, false);
  assert.deepEqual(run.mock.calls[0].arguments, [{ ...args, source: "trending", sort: "vol" }]);
});

test("tools/call accepts schema boundary values and uses required arguments", async (t) => {
  const run = t.mock.method(TOOL_MAP.get("top_holders"), "run", async () => ({}));
  for (const limit of [5, 20]) {
    const r = await call("top_holders", { mint, limit });
    assert.equal(r.result.isError, false);
  }
  assert.deepEqual(run.mock.calls.map((c) => c.arguments[0]), [{ mint, limit: 5 }, { mint, limit: 20 }]);
});

test("tools/call supplies numeric defaults without overriding supplied zero", async (t) => {
  const run = t.mock.method(TOOL_MAP.get("whale_trades"), "run", async () => ({}));
  assert.equal((await call("whale_trades", { mint })).result.isError, false);
  assert.equal((await call("whale_trades", { mint, minUsd: 0 })).result.isError, false);
  assert.deepEqual(run.mock.calls.map((c) => c.arguments[0]), [{ mint, minUsd: 1000, limit: 20 }, { mint, minUsd: 0, limit: 20 }]);
});
