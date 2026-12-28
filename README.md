<p align="center">
  <img src="assets/hero.png" alt="Pump Fun MCP" width="100%">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/claude.svg" alt="claude" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/cursor.svg" alt="cursor" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/solana.png" alt="solana" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/pumpfun.png" alt="pumpfun" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/blix.png" alt="blix" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/nodejs.svg" alt="nodejs" height="26">
</p>

<p align="center">
  <a href="https://github.com/blixtrade/pump-fun-mcp/stargazers"><img src="https://img.shields.io/github/stars/blixtrade/pump-fun-mcp?style=for-the-badge&logo=github&color=8b5cf6&labelColor=0b101b" alt="Stars"></a>
  <a href="https://github.com/blixtrade/pump-fun-mcp/actions"><img src="https://img.shields.io/github/actions/workflow/status/blixtrade/pump-fun-mcp/test.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=CI&labelColor=0b101b" alt="CI"></a>
  <img src="https://img.shields.io/badge/Dependencies-0-14f195?style=for-the-badge&labelColor=0b101b" alt="0 Dependencies">
  <img src="https://img.shields.io/badge/MCP-Ready-8b5cf6?style=for-the-badge&logo=anthropic&logoColor=white&labelColor=0b101b" alt="MCP">
  <img src="https://img.shields.io/badge/Node-%E2%89%A518-5FA04E?style=for-the-badge&logo=node.js&logoColor=white&labelColor=0b101b" alt="Node">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-38bdf8?style=for-the-badge&labelColor=0b101b" alt="MIT"></a>
</p>

<p align="center">
  <b><a href="https://blixtrade.github.io">🌐 Live Web Scanner</a></b> ·
  <b><a href="https://github.com/blixtrade">🛠️ All 45+ Blix Trade Tools</a></b> ·  <b><a href="https://memecoinapi.com/?utm_source=github&utm_medium=readme&utm_campaign=pump-fun-mcp">🔌 Memecoin API</a></b> ·

  <b><a href="https://blixvip.com/?utm_source=github&utm_medium=pump-fun-mcp">⚡ Open BLIX (0% Fees)</a></b> ·
  <b><a href="https://github.com/blixtrade/pump-fun-mcp/issues">🤝 Good First Issues</a></b>
</p>

---

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-blixtrade-pump-fun-mcp-8510425e/badge.svg)](https://www.tensorblock.co/mcp/servers/github-blixtrade-pump-fun-mcp-8510425e)

An MCP server that gives Claude, Cursor and other AI assistants six Solana memecoin research tools: token info, rug check, top holders, a screener, whale trades and wallet trades. Read-only, no keys.

[![npm version](https://img.shields.io/npm/v/%40blixtrade%2Fpump-fun-mcp?color=14f195)](https://www.npmjs.com/package/@blixtrade/pump-fun-mcp) [![npm downloads](https://img.shields.io/npm/dm/%40blixtrade%2Fpump-fun-mcp)](https://www.npmjs.com/package/@blixtrade/pump-fun-mcp) [![GitHub stars](https://img.shields.io/github/stars/blixtrade/pump-fun-mcp?style=flat&color=14f195)](https://github.com/blixtrade/pump-fun-mcp/stargazers) ![Node 22+](https://img.shields.io/badge/node-%E2%89%A522-5FA04E?logo=node.js&logoColor=white) ![Dependencies: 0](https://img.shields.io/badge/dependencies-0-2ea44f) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![Website](https://img.shields.io/badge/website-blixtrade.github.io-8b5cf6)](https://blixtrade.github.io/pump-fun-mcp/) [![blixtrade/pump-fun-mcp MCP server](https://glama.ai/mcp/servers/blixtrade/pump-fun-mcp/badges/score.svg)](https://glama.ai/mcp/servers/blixtrade/pump-fun-mcp) [![CI](https://github.com/blixtrade/pump-fun-mcp/actions/workflows/test.yml/badge.svg)](https://github.com/blixtrade/pump-fun-mcp/actions/workflows/test.yml) [![Good first issues](https://img.shields.io/github/issues/blixtrade/pump-fun-mcp/good%20first%20issue?label=good%20first%20issues&color=7c3aed)](https://github.com/blixtrade/pump-fun-mcp/labels/good%20first%20issue)

<p align="center">
  <img src="assets/demo.svg" alt="pump-fun-mcp terminal demo" width="820">
</p>

<p align="center">
  <b>Building a bot, scanner, or AI agent?</b> <a href="https://memecoinapi.com/?utm_source=github&utm_medium=readme&utm_campaign=pump-fun-mcp"><b>memecoinapi.com</b></a> gives you 88 hosted Solana, pump.fun &amp; multi-chain endpoints + live WebSocket + hosted MCP. &nbsp;<a href="https://memecoinapi.com/keys?utm_source=github&utm_medium=readme&utm_campaign=pump-fun-mcp"><b>Get an API key &rarr;</b></a>
</p>


> Free and open source, part of the [Blix Trade](https://github.com/blixtrade) toolkit. For the live version with AI ratings on every coin, wallet tracking and one-click trading at 0% fees, see **[BLIX, the Solana memecoin terminal](https://blixvip.com/pump-fun-mcp?utm_source=github&utm_medium=readme&utm_campaign=pump-fun-mcp)**.

## What it does

- `token_info`: price, market cap, liquidity, volume, price change and age.
- `rug_check`: the full 0 to 100 risk score from solana-rug-checker, with findings.
- `top_holders`: chain-verified top holders with pool and insider labels.
- `screen_tokens`: the solana-memecoin-screener filters over trending, new or boosted tokens.
- `whale_trades`: large trades, net flow and the biggest buyers and sellers.
- `wallet_trades`: a wallet's recent memecoin buys and sells, read from the chain.

## Quick start

You need [Node.js](https://nodejs.org) 22 or newer. There is nothing else to install: no dependencies, no API keys.

Add it to Claude Code:

```bash
claude mcp add pump-fun -- npx -y @blixtrade/pump-fun-mcp
```

Or to any client that takes an `mcpServers` config (Claude Desktop, Cursor, Windsurf):

```json
{
  "mcpServers": {
    "pump-fun": {
      "command": "npx",
      "args": [
        "-y",
        "@blixtrade/pump-fun-mcp"
      ]
    }
  }
}
```

Then ask things like *"Is this token a rug? <mint>"*, *"Who are the biggest whales selling DCTY today?"* or *"Find new pump.fun coins with over $20k liquidity"*.

To run from a clone instead:

```bash
git clone https://github.com/blixtrade/pump-fun-mcp.git

# Run this command from the parent directory containing pump-fun-mcp/
claude mcp add pump-fun -- node "$(pwd)/pump-fun-mcp/bin/pump-fun-mcp.js"
```

## Example output

Real output from a run on 18 November 2026:

```json
// tools/call rug_check {"mint": "9hjBLBrc7WZW2H8UQvBAvG5WiTZotXUv2Bdcn4f4pump"} (findings trimmed to 4)
{
  "mint": "9hjBLBrc7WZW2H8UQvBAvG5WiTZotXUv2Bdcn4f4pump",
  "name": "DacityCoin",
  "symbol": "DCTY",
  "score": 5,
  "verdict": "LOW RISK",
  "findings": [
    {
      "level": "warn",
      "points": 5,
      "title": "Insider network of 52 wallets",
      "detail": "RugCheck found wallets connected by transfers around the launch."
    },
    {
      "level": "ok",
      "points": 0,
      "title": "Mint authority revoked",
      "detail": "No new tokens can be created."
    },
    {
      "level": "ok",
      "points": 0,
      "title": "Freeze authority revoked",
      "detail": "Wallets cannot be frozen."
    },
    {
      "level": "ok",
      "points": 0,
      "title": "Top 10 wallets hold 13.0%",
      "detail": "Supply is spread out."
    }
  ],
  "sourcesUnavailable": [],
  "note": "A low score is not a guarantee."
}
```

## Options

```text
pump-fun-mcp: Solana memecoin and pump.fun tools for AI assistants (MCP, stdio)

Usage:
  pump-fun-mcp [--help] [--version] [-v]

Options:
  --help       Show this help message
  --version    Show the server version
  -v           Show the server version

Add it to your MCP client, for example Claude Code:

claude mcp add pump-fun -- node /path/to/pump-fun-mcp/bin/pump-fun-mcp.js

Tools: token_info, rug_check, top_holders, screen_tokens, whale_trades, wallet_trades
Environment: SOLANA_RPC_URL (optional, faster wallet_trades)
```

Running `--help` prints the exact path for your local clone.

## How it works

- Speaks MCP over stdio (newline-delimited JSON-RPC 2.0) with no SDK and no dependencies. Supports protocol versions 2024-11-05, 2025-03-26 and 2025-06-18.
- Tool errors come back as readable results (`isError: true`) so the assistant can explain them instead of failing.
- Calls to free APIs are spaced out and rate limits are waited out, so parallel tool calls do not fail.

## Limits

- Read-only: it cannot trade or touch a wallet.
- `wallet_trades` reads about one transaction per second on the public RPC. Set `SOLANA_RPC_URL` in the server's environment for speed.

## Development

```bash
npm test
```

Tests run offline against fixtures, so they never depend on a live API.

## Contributing

Pull requests are welcome, and first-timers are too. Pick an issue labelled [good first issue](https://github.com/blixtrade/pump-fun-mcp/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) or [help wanted](https://github.com/blixtrade/pump-fun-mcp/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22), comment that you are taking it, and read [CONTRIBUTING.md](CONTRIBUTING.md). No API keys needed: the tests run offline.

[![Contributors](https://contrib.rocks/image?repo=blixtrade/pump-fun-mcp)](https://github.com/blixtrade/pump-fun-mcp/graphs/contributors)

## More free Solana tools from Blix Trade

| Tool | What it does |
|---|---|
| [solana-bubble-map](https://github.com/blixtrade/solana-bubble-map) | Holder bubble map for any Solana or pump.fun token. |
| [pump-fun-tracker](https://github.com/blixtrade/pump-fun-tracker) | Every new pump.fun launch on Solana, live in your terminal, the moment it is created. |
| [solana-rug-checker](https://github.com/blixtrade/solana-rug-checker) | Rug pull scanner for Solana and pump.fun tokens. |
| [solana-memecoin-screener](https://github.com/blixtrade/solana-memecoin-screener) | Screen trending, new and boosted Solana memecoins from the terminal. |
| [solana-wallet-tracker](https://github.com/blixtrade/solana-wallet-tracker) | Follow any Solana wallets and see every memecoin buy and sell they make: token, size in SOL and USD, and a Solscan link. |
| [solana-pnl-tracker](https://github.com/blixtrade/solana-pnl-tracker) | Profit and loss for any Solana wallet's memecoin trades, worked out from its on-chain transactions. |
| [solana-whale-tracker](https://github.com/blixtrade/solana-whale-tracker) | Big buys and sells on any Solana token: net whale flow, every large trade with a Solscan link, and leaderboards of the wallets buying and dumping the most. |
| [memecoin-paper-trading](https://github.com/blixtrade/memecoin-paper-trading) | Practise Solana memecoin trading with fake SOL at real prices. |
| [memecoin-alert-bot](https://github.com/blixtrade/memecoin-alert-bot) | pump.fun alerts in Telegram and Discord. |

Want all of this in one place, live, with AI on every coin? **[Open BLIX](https://blixvip.com/?utm_source=github&utm_medium=readme&utm_campaign=pump-fun-mcp)**: the Solana memecoin terminal with 0% trading fees.

Need programmatic data for bots, dashboards, or agents? **[memecoinapi.com](https://memecoinapi.com/?utm_source=github&utm_medium=readme-footer&utm_campaign=pump-fun-mcp)** — 88 Solana, pump.fun & multi-chain endpoints + live WebSocket ([get an API key →](https://memecoinapi.com/keys?utm_source=github&utm_medium=readme-footer&utm_campaign=pump-fun-mcp)).

## Disclaimer

This is research software, not financial advice. Memecoins are extremely volatile and most go to zero. Never trade more than you can afford to lose. The data comes from free third-party APIs that can be wrong, late or unavailable.

## Programmatic usage

```js
import { handle, TOOL_MAP } from "@blixtrade/pump-fun-mcp";

const res = await handle({ jsonrpc: "2.0", id: 1, method: "tools/list" });
console.log(res.result.tools.map((t) => t.name));
```


## Multi-Chain Rug Checkers from Blix Trade

Free, zero-dependency, zero-API-key rug pull & honeypot scanners across major chains:

| Tool | Chains & Checks |
|---|---|
| [**multichain-rug-checker**](https://github.com/blixtrade/multichain-rug-checker) | Universal 15+ chain scanner (ETH, BNB, Base, Arbitrum, Optimism, Polygon, Avalanche, Robinhood Chain, Solana, Sui, TON) |
| [**bnb-rug-checker**](https://github.com/blixtrade/bnb-rug-checker) | BNB Smart Chain (BSC / BEP-20) & Four.meme honeypot simulation, buy/sell taxes, mint, proxy & LP lock |
| [**robinhood-rug-checker**](https://github.com/blixtrade/robinhood-rug-checker) | Robinhood Chain (Mainnet 4663 & Testnet 46630) direct RPC bytecode disassembly, EIP-1967 proxy & holders |
| [**solana-rug-checker**](https://github.com/blixtrade/solana-rug-checker) | Solana & pump.fun authorities, Token-2022 traps, holders, liquidity, `--batch-file` & `--csv` |
| [**base-rug-checker**](https://github.com/blixtrade/base-rug-checker) | Base (Chain ID 8453) Clanker, Virtuals, Aerodrome & Uniswap honeypot & rug scanner |
| [**eth-rug-checker**](https://github.com/blixtrade/eth-rug-checker) | Ethereum Mainnet (ERC-20) & Uniswap honeypot simulation, taxes & LP lock scanner |

## License

[MIT](LICENSE)
