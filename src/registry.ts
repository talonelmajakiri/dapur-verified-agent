/**
 * Agent Registry (CIS-8004) — identity side.
 *
 * Verified flow (Concordium docs, "Use the Agent Registry"):
 *   1. build_agent_card (MCP) -> Agent Card JSON + SHA-256 hash
 *   2. Host the card at a public URL, serving the exact bytes
 *   3. build_register (agent_uri + metadata_hash_hex) -> sign-ready payload
 *   4. Sign + submit with the Concordium wallet -> agent NFT token_id
 *   5. verify_agent_card (token_id) -> match: true
 *
 * This module is config-driven until the 6 Dec mint: it reads the minted
 * identity from data/agent.json (written by scripts/register-agent.ts on
 * 6 Dec) or from env. The live registry read via @concordium/web-sdk is
 * wired in verifyBadgeLive() on 6 Dec.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { AGENT_ACCOUNT, AGENT_BADGE, AGENT_CARD_URL, AGENT_DID, AGENT_TOKEN_ID, explorerAccountUrl } from "./config.ts";

export interface AgentIdentity {
  tokenId: string;
  did: string;
  badge: string;
  agentCardUrl: string;
  ownerAccount: string;
}

const AGENT_FILE = join(process.cwd(), "data", "agent.json");

export function loadAgentIdentity(): AgentIdentity | null {
  if (existsSync(AGENT_FILE)) {
    try {
      const raw = JSON.parse(readFileSync(AGENT_FILE, "utf8")) as AgentIdentity;
      if (raw.tokenId && raw.did) return raw;
    } catch {
      // fall through to env
    }
  }
  if (AGENT_TOKEN_ID && AGENT_DID) {
    return {
      tokenId: AGENT_TOKEN_ID,
      did: AGENT_DID,
      badge: AGENT_BADGE,
      agentCardUrl: AGENT_CARD_URL,
      ownerAccount: AGENT_ACCOUNT,
    };
  }
  return null;
}

/** Public status shown in the UI and in /agent. */
export function agentStatus(): {
  registered: boolean;
  tokenId: string | null;
  did: string | null;
  badge: string | null;
  agentCardUrl: string | null;
  ownerAccount: string | null;
  ownerExplorerUrl: string | null;
} {
  const id = loadAgentIdentity();
  if (!id) {
    return {
      registered: false,
      tokenId: null,
      did: null,
      badge: null,
      agentCardUrl: null,
      ownerAccount: null,
      ownerExplorerUrl: null,
    };
  }
  return {
    registered: true,
    tokenId: id.tokenId,
    did: id.did,
    badge: id.badge || null,
    agentCardUrl: id.agentCardUrl || null,
    ownerAccount: id.ownerAccount || null,
    ownerExplorerUrl: id.ownerAccount ? explorerAccountUrl(id.ownerAccount) : null,
  };
}

/**
 * Live badge check against the registry (6 Dec wiring).
 * TODO(6 Dec): use ConcordiumGRPCNodeClient from @concordium/web-sdk to
 * read the CIS-8004 token + metadata_hash and compare with the hosted
 * Agent Card (same check the MCP tool verify_agent_card performs).
 */
export async function verifyBadgeLive(): Promise<{ verified: boolean; reason: string }> {
  const id = loadAgentIdentity();
  if (!id) return { verified: false, reason: "agent-not-registered-yet" };
  return { verified: false, reason: "live-check-wired-6-dec" };
}
