# Dapur Verified — Verified Cooking Agent

**A verified cooking agent on Concordium testnet.** Ask in Indonesian, pay
1 test-CCD via x402, get a recipe answer from a real human-backed agent.
Every answer is badge-checked and audit-logged.

> One-liner: *A verified cooking agent: ask in Indonesian, pay 1 test-CCD
> via x402, get a recipe answer from a real human-backed agent — every
> answer badge-checked and audit-logged on Concordium testnet.*

- **Hackathon:** Concordium Trusted Agents (Encode Club), submission closes
  9 Dec 2026 23:59 UTC (10 Dec 06:59 WIB)
- **Team:** solo — Talon Elmajakiri (Dapur Apple Chery)
- **Network:** Concordium **testnet only**. No mainnet, no real money,
  no real identity documents.

## The problem

AI cooking answers are everywhere — and nobody can tell who stands behind
them. A wrong recipe wastes food and money; a fake "chef" answers to no one.

## What this is

Dapur Verified answers cooking questions in Indonesian from the real
Dapur Apple Chery recipe base (dishes published as daily reels), and proves
three things for every answer:

1. **Who answers** — the agent is a CIS-8004 NFT in the Concordium Agent
   Registry, with a **Verified by Concordium badge** tied to a verified
   human owner. Check it live at `/agent` or on CCDExplorer.
2. **That it was paid for** — 1 test-CCD per answer via **x402**
   (402 Payment Required → sign → facilitator verifies → settles on-chain).
   Sponsored transactions mean the asker pays no gas.
3. **That it happened** — every paid answer is appended to a **hash-chained
   audit log**; the chain head is anchored on testnet. Anyone can re-verify
   the trail at `/audit`.

## Demo flow (≤ 3 min video)

1. Open the web app, ask e.g. *"gimana bikin rendang sapi yang empuk?"*
2. The agent shows its **Verified by Concordium badge** + registry link.
3. The answer is locked behind **1 test-CCD via x402** (402 → pay → settle).
4. The answer opens; the payment tx and the audit entry appear in the UI.
5. Every transaction is checkable on CCDExplorer (links in the submission).

## Concordium components used

| Component | How |
|---|---|
| Agent Registry + Verified by Concordium badge (CIS-8004) | Agent minted as a CIS-2 NFT, DID `did:ccd`, A2A Agent Card with on-chain `metadata_hash` |
| x402 payments (`@x402/concordium`, exact scheme) | 1 test-CCD per answer; facilitator verify + settle |
| Sponsored transactions | Asker pays no gas |
| Audit trail on testnet | Hash-chained log; head anchored via data transaction |

## Run it (testnet)

```bash
cp .env.example .env   # fill AGENT_* after the 6 Dec registry mint
npm install
npm run build
npm start              # http://localhost:3000
```

Testnet identity needs **no documents** (testnet identities are issued
without verification). Free test-CCD from the faucet:

```bash
curl -X PUT https://wallet-proxy.testnet.concordium.com/v0/testnetGTUDrop/<YOUR-ADDRESS>
```

## Project structure

```
src/
  config.ts    — testnet endpoints, env, explorer links
  recipes.ts   — recipe knowledge base (Dapur Apple Chery) + matching
  audit.ts     — hash-chained audit log (append / verify / head)
  registry.ts  — Agent Registry identity (CIS-8004), badge status
  x402.ts      — x402 exact-scheme adapter (402 offer, verify, settle)
  server.ts    — Express app: /, /health, /agent, /ask, /audit
public/
  index.html       — ask UI: badge, pay, answer, audit trail
  agent-card.json  — A2A Agent Card (filled with real token_id/DID on 6 Dec)
docs/
  path-to-production.md — mainnet plan
  registry-notes.md     — verified Agent Registry flow (for the 6 Dec step)
```

## Submission links

- Repo: https://github.com/talonelmajakiri/dapur-verified-agent
- Encode project page: *(created 6 Dec — link added then)*
- Demo video (≤ 3 min): *(recorded 9 Dec — link added then)*
- CCDExplorer links (agent / txs): *(added after the 6 Dec mint + 7 Dec flow)*
- Path to production: [docs/path-to-production.md](docs/path-to-production.md)

## License

MIT. Testnet demo only — not financial advice, not a production service.
