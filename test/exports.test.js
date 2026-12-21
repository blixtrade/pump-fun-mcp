import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as api from "../index.js";

test("programmatic entrypoint exports public API", () => {
  assert.ok("TOOLS" in api, "missing export TOOLS");
  assert.ok("TOOL_MAP" in api, "missing export TOOL_MAP");
  assert.ok("handle" in api, "missing export handle");
});
