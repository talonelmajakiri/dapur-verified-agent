/**
 * x402 payments on Concordium (exact scheme).
 *
 * Flow (x402 v2): the server answers an unpaid request with HTTP 402 and a
 * paymentRequirements object; the asker signs a payment payload; the server
 * verifies it with the facilitator (POST /verify) and settles it on-chain
 * (POST /settle). The facilitator holds no keys and needs no funds.
 *
 * The @x402/concordium package (v2.33.0) ships exact/client,
 * exact/facilitator and exact/server modules. Its native helpers are wired
 * in on 7 Dec (package installed 5 Des). Until then this module speaks the
 * standard x402 facilitator HTTP protocol, which is the same interface the
 * package's facilitator exposes.
 *
 * Wiring notes for 7 Dec (verified from the installed package source):
 * - The client's createPaymentPayload requires
 *   requirements.extra.feePayer (facilitator's fee-payer address) and
 *   reads requirements.amount (x402 v2 field); this module's
 *   PaymentRequirements still uses the v1-style maxAmountRequired —
 *   align both when the native helpers are wired in.
 * - Native CCD asset identifier is "CCD"; default USD asset is USDR.
 *
 * Price: 1 test-CCD per answer. Sponsored transactions mean the asker
 * pays no gas — only the 1 test-CCD answer price.
 */
import { ANSWER_PRICE_MICRO_CCD, X402_FACILITATOR_URL, AGENT_ACCOUNT } from "./config.js";
import { CONCORDIUM_TESTNET_CAIP2 } from "@x402/concordium";

/**
 * Network identifier for Concordium testnet in x402.
 * Verified 5 Des 2026 from the installed @x402/concordium@2.33.0
 * (CONCORDIUM_TESTNET_CAIP2, CAIP-2; README "Supported Networks" table
 * confirms the same string). The earlier placeholder
 * "concordium-testnet" was WRONG and is replaced by this constant.
 */
export const X402_NETWORK = CONCORDIUM_TESTNET_CAIP2;

export interface PaymentRequirements {
  scheme: "exact";
  network: string;
  maxAmountRequired: string;
  asset: string;
  payTo: string;
  resource: string;
  description: string;
  mimeType: string;
  maxTimeoutSeconds: number;
}

/** The 402 offer for one recipe answer. */
export function buildPaymentRequirements(resource: string): PaymentRequirements {
  return {
    scheme: "exact",
    network: X402_NETWORK,
    maxAmountRequired: String(ANSWER_PRICE_MICRO_CCD),
    asset: "CCD",
    payTo: AGENT_ACCOUNT,
    resource,
    description: "Satu jawaban resep dari Dapur Verified — agen masak terverifikasi Concordium.",
    mimeType: "application/json",
    maxTimeoutSeconds: 300,
  };
}

export interface FacilitatorResult {
  ok: boolean;
  txHash?: string;
  reason?: string;
}

async function facilitatorCall(
  path: "/verify" | "/settle",
  body: { paymentPayload: unknown; paymentRequirements: PaymentRequirements },
): Promise<FacilitatorResult> {
  if (!X402_FACILITATOR_URL) {
    return { ok: false, reason: "facilitator-not-configured" };
  }
  const res = await fetch(`${X402_FACILITATOR_URL}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json()) as {
    isValid?: boolean;
    success?: boolean;
    txHash?: string;
    transaction?: string;
    error?: string;
    errorReason?: string;
  };
  if (path === "/verify") {
    return { ok: res.ok && data.isValid === true, reason: data.errorReason ?? data.error };
  }
  return {
    ok: res.ok && data.success === true,
    txHash: data.txHash ?? data.transaction,
    reason: data.errorReason ?? data.error,
  };
}

/** Ask the facilitator whether a signed payment payload is valid. */
export async function verifyPayment(
  paymentPayload: unknown,
  paymentRequirements: PaymentRequirements,
): Promise<FacilitatorResult> {
  return facilitatorCall("/verify", { paymentPayload, paymentRequirements });
}

/** Settle a verified payment on-chain. Returns the transaction hash. */
export async function settlePayment(
  paymentPayload: unknown,
  paymentRequirements: PaymentRequirements,
): Promise<FacilitatorResult> {
  return facilitatorCall("/settle", { paymentPayload, paymentRequirements });
}
