import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { handle } from "../lib/server.js";
import packageJson from "../package.json" with { type: "json" };

test("initialize negotiates the protocol version", async () => {
  const r = await handle({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "t", version: "1" } } });
  assert.equal(r.result.protocolVersion, "2025-03-26");
  assert.equal(r.result.serverInfo.name, "pump-fun-mcp");
  assert.equal(r.result.serverInfo.version, packageJson.version);
  assert.ok(r.result.capabilities.tools);
  const future = await handle({ jsonrpc: "2.0", id: 2, method: "initialize", params: { protocolVersion: "2099-01-01" } });
  assert.equal(future.result.protocolVersion, "2025-06-18");
});
test("tools/list returns seven tools with object schemas", async () => {
  const r = await handle({ jsonrpc: "2.0", id: 3, method: "tools/list" });
  assert.equal(r.result.tools.length, 7);
  for (const t of r.result.tools) {
    assert.ok(typeof t.title === "string" && t.title.length > 0);
    assert.strictEqual(t.annotations?.readOnlyHint, true);
    assert.equal(t.inputSchema.type, "object");
    assert.ok(t.description.length > 20);
  }
});

test("multichain_rug_check rejects invalid EVM address and unsupported chains", async () => {
  const r1 = await handle({ jsonrpc: "2.0", id: 40, method: "tools/call", params: { name: "multichain_rug_check", arguments: { address: "bad", chain: "bnb" } } });
  assert.equal(r1.result.isError, true);
  assert.match(r1.result.content[0].text, /0x-prefixed/);
  const r2 = await handle({ jsonrpc: "2.0", id: 41, method: "tools/call", params: { name: "multichain_rug_check", arguments: { address: "0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82", chain: "mars" } } });
  assert.equal(r2.result.isError, true);
  assert.match(r2.result.content[0].text, /Unsupported chain/);
});

test("bad input becomes a tool error the model can read, not a crash", async () => {
  const r = await handle({ jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "rug_check", arguments: { mint: "not-an-address" } } });
  assert.equal(r.result.isError, true);
  assert.match(r.result.content[0].text, /must be a Solana address/);
});

test("unknown tools and methods are protocol errors; notifications get no reply", async () => {
  assert.equal((await handle({ jsonrpc: "2.0", id: 5, method: "tools/call", params: { name: "nope" } })).error.code, -32602);
  assert.equal((await handle({ jsonrpc: "2.0", id: 6, method: "resources/list" })).error.code, -32601);
  assert.equal(await handle({ jsonrpc: "2.0", method: "notifications/initialized" }), null);
  assert.equal((await handle({ jsonrpc: "2.0", id: 7, method: "ping" })).result && true, true);
  assert.equal((await handle({ id: 8 })).error.code, -32600);
});

test("the stdio server answers line by line and exits when input closes", async () => {
  const child = spawn(process.execPath, [fileURLToPath(new URL("../bin/pump-fun-mcp.js", import.meta.url))]);
  let out = "";
  child.stdout.on("data", (d) => (out += d));
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18" } }) + "\n");
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
  child.stdin.write("{not json\n");
  child.stdin.end(JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list" }) + "\n");
  const code = await new Promise((r) => child.on("close", r));
  const lines = out.trim().split("\n").map((l) => JSON.parse(l));
  assert.equal(code, 0);
  assert.equal(lines.length, 3);
  assert.equal(lines.find((l) => l.id === 1).result.serverInfo.name, "pump-fun-mcp");
  assert.equal(lines.find((l) => l.error)?.error.code, -32700);
  assert.equal(lines.find((l) => l.id === 2).result.tools.length, 7);
});

test("null params are treated as empty for methods that ignore them", async () => {
  const r = await handle({ jsonrpc: "2.0", id: 10, method: "initialize", params: null });
  assert.equal(r.result.protocolVersion, "2025-06-18");
  assert.equal(r.result.serverInfo.name, "pump-fun-mcp");
  assert.equal((await handle({ jsonrpc: "2.0", id: 11, method: "ping", params: null })).result && true, true);
  assert.equal((await handle({ jsonrpc: "2.0", id: 12, method: "tools/list", params: null })).result.tools.length, 7);
});

test("null params and non-object arguments on tools/call are invalid params, not crashes", async () => {
  const missing = await handle({ jsonrpc: "2.0", id: 13, method: "tools/call", params: null });
  assert.equal(missing.error.code, -32602);
  assert.doesNotMatch(missing.error.message, /undefined/);

  const badArgs = await handle({ jsonrpc: "2.0", id: 14, method: "tools/call", params: { name: "token_info", arguments: "x" } });
  assert.equal(badArgs.error.code, -32602);

  const badName = await handle({ jsonrpc: "2.0", id: 15, method: "tools/call", params: { name: 42 } });
  assert.equal(badName.error.code, -32602);
});

test("--help prints a quoted, unencoded path when the clone path has spaces", async () => {
  const { cpSync, mkdtempSync, realpathSync, rmSync } = await import("node:fs");
  const { spawnSync } = await import("node:child_process");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");

  const tempDir = realpathSync(mkdtempSync(join(tmpdir(), "pump fun mcp ")));
  try {
    cpSync("bin", join(tempDir, "bin"), { recursive: true });
    cpSync("lib", join(tempDir, "lib"), { recursive: true });
    cpSync("package.json", join(tempDir, "package.json"));

    const binPath = join(tempDir, "bin", "pump-fun-mcp.js");
    const res = spawnSync(process.execPath, [binPath, "--help"], {
      encoding: "utf8",
    });
    assert.equal(res.status, 0);
    assert.ok(res.stderr.includes(`"${binPath}"`));
    assert.ok(!res.stderr.includes("%20"));
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});

test("invalid requests without id return -32600 with id null, and empty batch [] returns -32600", async () => {
  for (const bad of [{ foo: 1 }, { jsonrpc: "2.0", method: 1 }, null]) {
    const res = await handle(bad);
    assert.deepEqual(res, { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid request" } });
  }
  assert.equal(await handle({ jsonrpc: "2.0", method: "notifications/initialized" }), null);

  const { execFileSync } = await import("node:child_process");
  const out = execFileSync(process.execPath, ["bin/pump-fun-mcp.js"], {
    input: "[]\n",
    encoding: "utf8",
  }).trim();
  assert.deepEqual(JSON.parse(out), { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid request" } });
});
test("CLI --version and -v print the package version and exit successfully", async () => {
  const { spawnSync } = await import("node:child_process");
  const binPath = fileURLToPath(
    new URL("../bin/pump-fun-mcp.js", import.meta.url),
  );

  for (const flag of ["--version", "-v"]) {
    const res = spawnSync(process.execPath, [binPath, flag], {
      encoding: "utf8",
    });

    assert.equal(res.status, 0);
    assert.equal(res.stdout.trim(), packageJson.version);
    assert.equal(res.stderr, "");
  }
});