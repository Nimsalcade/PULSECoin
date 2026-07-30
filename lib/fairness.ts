import { createHash, createHmac } from "node:crypto";

export const RULESET = "PULSE_FAIR_V1";
export function sha256(value: string) { return createHash("sha256").update(value).digest("hex"); }
export function commitment(epochId: string, seed: string, rulesetHash: string) {
  return sha256(`PULSE/SEED/v1${epochId}${seed}${rulesetHash}`);
}
export function deriveTick(seed: string, epochId: string, seq: number, publicEntropy: string, previousHash: string, rulesetHash: string) {
  const message = `PULSE/TICK/v1${epochId}${seq}${publicEntropy}${previousHash}${rulesetHash}`;
  return createHmac("sha256", seed).update(message).digest("hex");
}
export function deterministicMove(hash: string) {
  const u1 = (parseInt(hash.slice(0, 13), 16) + 1) / (0xfffffffffffff + 2);
  const u2 = (parseInt(hash.slice(13, 26), 16) + 1) / (0xfffffffffffff + 2);
  const normal = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return Math.max(-0.003, Math.min(0.003, normal * 0.0007));
}
export function tickHash(seq: number, priceUnits: bigint, previousHash: string, entropyHash: string) {
  return sha256(`${seq}|${priceUnits}|${previousHash}|${entropyHash}`);
}
