import test from "node:test";
import assert from "node:assert/strict";

process.env.SOLANA_RPC_GAP_MS = "0";

const { TOOL_MAP } = await import("../lib/tools.js");

test("wallet_trades counts unreadable transactions", async () => {
  const originalFetch = globalThis.fetch;

  const signatures = Array.from({ length: 5 }, (_, i) => ({
    signature: `signature-${i + 1}`,
    err: null,
  }));

  globalThis.fetch = async (url, options = {}) => {
    if (String(url).includes("api.dexscreener.com")) {
      return {
        ok: true,
        status: 200,
        text: async () => "[]",
      };
    }

    const request = JSON.parse(options.body);

    if (request.method === "getSignaturesForAddress") {
      return {
        status: 200,
        text: async () => JSON.stringify({ result: signatures }),
      };
    }

    if (request.method === "getTransaction") {
      const signature = request.params[0];
      const index = Number(signature.split("-")[1]);

      if (index <= 2) {
        return {
          status: 200,
          text: async () => JSON.stringify({
            error: { code: -32000, message: "Transaction unavailable" },
          }),
        };
      }

      return {
        status: 200,
        text: async () => JSON.stringify({ result: null }),
      };
    }

    throw new Error(`Unexpected request: ${request.method}`);
  };

  try {
    const result = await TOOL_MAP.get("wallet_trades").run({
      wallet: "11111111111111111111111111111111",
      transactions: 5,
    });

    assert.equal(result.transactionsRead, 3);
    assert.equal(result.transactionsSkipped, 2);
    assert.match(result.note, /SOLANA_RPC_URL/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});