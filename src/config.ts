/**
 * Configuration — Concordium TESTNET only.
 * No mainnet, no real money, no real identity documents.
 * Values come from env; see .env.example.
 */

export const NETWORK = process.env.CONCORDIUM_NETWORK ?? "testnet";

export const GRPC_NODE = process.env.CONCORDIUM_GRPC_NODE ?? "grpc.testnet.concordium.com";
export const GRPC_PORT = Number(process.env.CONCORDIUM_GRPC_PORT ?? 20000);
export const WALLET_PROXY =
  process.env.CONCORDIUM_WALLET_PROXY ?? "https://wallet-proxy.testnet.concordium.com";
export const EXPLORER = process.env.CONCORDIUM_EXPLORER ?? "https://testnet.ccdscan.io";

/** Testnet faucet: PUT {WALLET_PROXY}/v0/testnetGTUDrop/<ADDRESS> (1 drop per account; 2000 test-CCD). */
export const faucetUrl = (address: string): string =>
  `${WALLET_PROXY}/v0/testnetGTUDrop/${address}`;

/** Agent identity, filled after the Agent Registry mint (6 Dec). */
export const AGENT_TOKEN_ID = process.env.AGENT_TOKEN_ID ?? "";
export const AGENT_DID = process.env.AGENT_DID ?? "";
export const AGENT_BADGE = process.env.AGENT_BADGE ?? "";
export const AGENT_CARD_URL = process.env.AGENT_CARD_URL ?? "";
export const AGENT_ACCOUNT = process.env.AGENT_ACCOUNT ?? "";

/** Price of one answer: 1 test-CCD = 1_000_000 microCCD. */
export const ANSWER_PRICE_MICRO_CCD = Number(process.env.ANSWER_PRICE_MICRO_CCD ?? 1_000_000);

/**
 * x402 facilitator URL. Set on 7 Dec once the @x402/concordium facilitator
 * is wired (own facilitator instance or the Concordium-hosted one).
 */
export const X402_FACILITATOR_URL = process.env.X402_FACILITATOR_URL ?? "";

export const PORT = Number(process.env.PORT ?? 3000);

/** CCDExplorer (testnet) links for the submission. */
export const explorerAccountUrl = (address: string): string => `${EXPLORER}/account/${address}`;
export const explorerTransactionUrl = (txHash: string): string => `${EXPLORER}/transaction/${txHash}`;
