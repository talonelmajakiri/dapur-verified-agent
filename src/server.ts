/**
 * Dapur Verified — HTTP server (testnet only).
 *
 * Endpoints:
 *   GET  /               — web UI (ask, badge, audit trail)
 *   GET  /health         — liveness + network + agent status
 *   GET  /agent          — agent identity + badge status + explorer links
 *   GET  /agent-card.json — A2A Agent Card (public identity document)
 *   POST /ask            — ask a recipe question (402 -> pay 1 test-CCD -> answer)
 *   GET  /audit          — hash-chained audit trail + chain-head hash
 *
 * POST /ask flow:
 *   1. No (or invalid) X-PAYMENT header -> 402 + paymentRequirements.
 *   2. Facilitator /verify -> invalid -> 402.
 *   3. Facilitator /settle -> tx hash.
 *   4. Answer from the recipe base -> append to audit log -> 200.
 */
import express from "express";
import { join } from "node:path";
import { PORT, NETWORK, AGENT_ACCOUNT } from "./config.js";
import { findRecipe, renderAnswer } from "./recipes.js";
import { appendAudit, chainHead, readLog, sha256Hex, verifyChain } from "./audit.js";
import { agentStatus } from "./registry.js";
import { buildPaymentRequirements, settlePayment, verifyPayment } from "./x402.js";

const app = express();
app.use(express.json());
app.use(express.static(join(__dirname, "..", "public")));

app.get("/health", (_req, res) => {
  res.json({ ok: true, network: NETWORK, agent: agentStatus().registered });
});

app.get("/agent", (_req, res) => {
  res.json({ ...agentStatus(), network: NETWORK, priceMicroCcd: 1_000_000 });
});

app.get("/audit", (_req, res) => {
  const entries = readLog();
  res.json({
    entries: entries.slice(-50),
    head: chainHead(),
    chainValid: verifyChain(),
    count: entries.length,
  });
});

app.post("/ask", async (req, res) => {
  const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
  if (!question) {
    res.status(400).json({ error: "question-required" });
    return;
  }

  const resource = `${req.protocol}://${req.get("host")}/ask`;
  const requirements = buildPaymentRequirements(resource);

  const paymentHeader = req.get("X-PAYMENT");
  if (!paymentHeader) {
    res.status(402).json({
      x402Version: 2,
      error: "Payment Required",
      accepts: [requirements],
    });
    return;
  }

  let paymentPayload: unknown;
  try {
    paymentPayload = JSON.parse(Buffer.from(paymentHeader, "base64").toString("utf8"));
  } catch {
    res.status(402).json({ error: "invalid-payment-payload", accepts: [requirements] });
    return;
  }

  const verified = await verifyPayment(paymentPayload, requirements);
  if (!verified.ok) {
    res.status(402).json({
      error: "payment-not-verified",
      reason: verified.reason ?? "unknown",
      accepts: [requirements],
    });
    return;
  }

  const settled = await settlePayment(paymentPayload, requirements);
  if (!settled.ok || !settled.txHash) {
    res.status(402).json({
      error: "payment-not-settled",
      reason: settled.reason ?? "unknown",
      accepts: [requirements],
    });
    return;
  }

  const recipe = findRecipe(question);
  const answer =
    recipe !== null
      ? renderAnswer(recipe)
      : "Maaf, resep itu belum ada di dapur kami. Coba tanya rendang, gudeg, mie ayam, bakso, atau masakan lain dari Dapur Apple Chery.";

  const entry = appendAudit({
    question,
    answerId: recipe !== null ? recipe.id : "no-match",
    answerHash: sha256Hex(answer),
    paymentTxHash: settled.txHash,
  });

  res.json({
    answer,
    paid: { amountMicroCcd: 1_000_000, txHash: settled.txHash, payTo: AGENT_ACCOUNT },
    audit: { seq: entry.seq, hash: entry.hash, prevHash: entry.prevHash },
    agent: agentStatus(),
  });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Dapur Verified listening on http://localhost:${PORT} (network: ${NETWORK})`);
});
