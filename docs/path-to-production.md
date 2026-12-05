# Path to Production — Dapur Verified

Draft (5 Dec 2026). Final version after the testnet demo works end-to-end (8 Dec).

## Where we start (testnet, this hackathon)

- Agent identity: CIS-8004 NFT in the Agent Registry on Concordium testnet,
  testnet identity issued without document verification.
- Payments: 1 test-CCD per answer via x402, sponsored transactions.
- Audit: hash-chained log, head anchored on testnet.
- Audience: zero so far — the demo proves the flow, not the market.

## Step 1 — Mainnet identity (the one real gate)

- Complete **one real Concordium ID verification** (the human behind the
  agent — Talon Elmajakiri) via an authorized identity provider.
- Re-mint the agent on the **mainnet Agent Registry** with the same Agent
  Card structure; keep the testnet agent as the public demo.
- The mainnet badge is the trust anchor everything else hangs on.

## Step 2 — Same contracts, mainnet network

- Point the server at mainnet endpoints (node, wallet proxy, CCDExplorer).
- No code change to the payment or audit flow — only configuration.
- Keep the testnet deployment running as a free sandbox.

## Step 3 — Real pricing

- Replace the 1 test-CCD price with a small mainnet price in CCD or a
  Protocol-Level Token stablecoin, per answer.
- Keep sponsored transactions so askers never need gas or a wallet setup
  beyond signing the x402 payment.

## Step 4 — Real users (the strongest part of this entry)

- The operator already publishes a cooking reel every day to a real
  audience: Facebook Page **Dapur Apple Chery** and YouTube **@dapurtalon**.
- Rollout: a "Tanya Chef Terverifikasi" link under each reel → the web app
  → pay per answer. Every reel becomes a funnel; every answer is a
  receipt the asker can check.
- Measure: questions/day, paid answers, repeat askers. Publish the numbers.

## Step 5 — Other creators

- The same pattern (verified agent + pay-per-answer + audit log) works for
  any creator whose answers carry real-world cost when wrong: other cooks,
  gardeners, repair guides.
- Offer it as a template: fork this repo, swap the recipe base, mint your
  own agent.

## Step 6 — Grants

- If the judges like the entry, apply to the **Concordium 75M CCD Grants
  Program** to fund the mainnet launch (identity verification is the only
  hard cost; everything else is engineering time).

## What we will NOT do

- No custody of user funds, no deposits, no subscriptions.
- No personal data stored: questions and answers are logged by hash, not
  by identity.
- No mainnet launch before the testnet demo is fully verified end-to-end.
