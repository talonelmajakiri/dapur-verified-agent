/**
 * Hash-chained audit log.
 * Every paid answer appends one entry; each entry links to the previous
 * entry's hash, so the trail is tamper-evident. The chain head is anchored
 * on Concordium testnet (see anchorHead — wired on 7 Dec).
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, appendFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

export interface AuditEntry {
  seq: number;
  timestamp: string;
  question: string;
  answerId: string;
  answerHash: string;
  paymentTxHash: string;
  prevHash: string;
  hash: string;
}

const DATA_DIR = join(process.cwd(), "data");
export const AUDIT_FILE = join(DATA_DIR, "audit-log.jsonl");

function entryHash(e: Omit<AuditEntry, "hash">): string {
  const payload = [
    e.seq,
    e.timestamp,
    e.question,
    e.answerId,
    e.answerHash,
    e.paymentTxHash,
    e.prevHash,
  ].join("|");
  return createHash("sha256").update(payload, "utf8").digest("hex");
}

export function sha256Hex(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

export function readLog(): AuditEntry[] {
  if (!existsSync(AUDIT_FILE)) return [];
  const lines = readFileSync(AUDIT_FILE, "utf8").split("\n").filter(Boolean);
  return lines.map((l) => JSON.parse(l) as AuditEntry);
}

/** Append a new entry and return it. */
export function appendAudit(input: {
  question: string;
  answerId: string;
  answerHash: string;
  paymentTxHash: string;
}): AuditEntry {
  mkdirSync(DATA_DIR, { recursive: true });
  const prev = readLog();
  const prevHash = prev.length > 0 ? prev[prev.length - 1].hash : "GENESIS";
  const base: Omit<AuditEntry, "hash"> = {
    seq: prev.length + 1,
    timestamp: new Date().toISOString(),
    question: input.question,
    answerId: input.answerId,
    answerHash: input.answerHash,
    paymentTxHash: input.paymentTxHash,
    prevHash,
  };
  const entry: AuditEntry = { ...base, hash: entryHash(base) };
  appendFileSync(AUDIT_FILE, JSON.stringify(entry) + "\n", "utf8");
  return entry;
}

/** Verify the whole chain. Returns true when every link and hash checks out. */
export function verifyChain(): boolean {
  const entries = readLog();
  let prevHash = "GENESIS";
  for (const e of entries) {
    if (e.prevHash !== prevHash) return false;
    const { hash, ...rest } = e;
    if (entryHash(rest) !== hash) return false;
    prevHash = hash;
  }
  return true;
}

/** Current chain head hash (null when the log is empty). */
export function chainHead(): string | null {
  const entries = readLog();
  return entries.length > 0 ? entries[entries.length - 1].hash : null;
}
