# Agent Registry — verified notes for the 6 Dec mint

Source: Concordium docs, "Use the Agent Registry"
(https://docs.concordium.com/en/mainnet/how-to/integrations/agent-registry.html,
read 5 Dec 2026) + concordium.com/agent-registry.

## What the registry is

- On-chain system giving an AI agent a persistent, verifiable identity.
- Each agent = a non-fungible token (CIS-2 NFT under the **CIS-8004**
  standard) carrying a public URL to an **Agent Card** (JSON: name,
  description, skills, provider, services, Concordium extension block).
- The SHA-256 hash of the card's raw bytes is stored on-chain as
  `metadata_hash`. Anyone can re-fetch the card, recompute the hash, and
  confirm it matches — the MCP tool `verify_agent_card` does this.
- Card format is A2A-compatible, so registered agents are discoverable by
  any A2A-compatible framework.
- Badge: **Verified by Concordium** — links to a live verification page.

## Native registration flow (what we do on 6 Dec)

1. **Generate the Agent Card JSON** with MCP tool `build_agent_card`
   (name, description, skills, Concordium owner account, hosted card URL).
   It returns the JSON + its SHA-256 hash.
2. **Host the card** at the URL given, serving the exact bytes returned.
   (Our card: `public/agent-card.json` — hosted where the demo runs.)
3. **Register on-chain** with `build_register` (`agent_uri` +
   `metadata_hash_hex`). Returns a sign-ready transaction payload.
4. **Sign and submit** with the Concordium wallet. A new agent NFT is
   minted; we receive its `token_id`.
5. **Confirm** with `verify_agent_card` (`token_id`) → `match: true`.

## Identity (testnet — no documents)

- Docs: "Testnet works like mainnet, but identities are issued without
  verification... You don't have to provide an ID to create an identity
  on testnet when selecting Concordium testnet IP."
- Faucet: `curl -X PUT https://wallet-proxy.testnet.concordium.com/v0/testnetGTUDrop/<ADDRESS>`
  (1 drop per account; 2000 test-CCD).
- Public testnet node: `grpc.testnet.concordium.com:20000` (TLS).
- Wallet proxy: `https://wallet-proxy.testnet.concordium.com`.

## Reference costs (testnet, observed by another project — not a guarantee)

- Agent Report Card project (testnet): a grade record ≈ 4.9 CCD,
  a registry update ≈ 17.8 CCD. Faucet gives 2000 CCD — plenty of headroom.

## What to record on 6 Dec (for the submission)

- Owner account address + CCDExplorer link
- Agent `token_id` + DID (`did:ccd:…`)
- Badge identifier + verification page link
- Agent Card URL + its SHA-256 (must match on-chain `metadata_hash`)
- Mint transaction hash + CCDExplorer link
- Save all of it to `data/agent.json` (git-ignored; never commit keys).
