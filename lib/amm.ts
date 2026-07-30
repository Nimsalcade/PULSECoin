export type Side = "UP" | "DOWN";
export const LMSR_SCALE = 1_000_000;
export function prices(qUp: number, qDown: number, b: number) {
  const x = Math.max(qUp / b, qDown / b);
  const up = Math.exp(qUp / b - x), down = Math.exp(qDown / b - x);
  return { up: up / (up + down), down: down / (up + down) };
}
export function cost(qUp: number, qDown: number, b: number) {
  const x = Math.max(qUp / b, qDown / b);
  return b * (x + Math.log(Math.exp(qUp / b - x) + Math.exp(qDown / b - x)));
}
export function buyQuote(side: Side, dollars: number, qUp: number, qDown: number, b: number) {
  if (!Number.isFinite(dollars) || dollars <= 0) throw new Error("Amount must be positive");
  let lo = 0, hi = dollars / 0.01;
  const base = cost(qUp, qDown, b);
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    const next = side === "UP" ? cost(qUp + mid, qDown, b) : cost(qUp, qDown + mid, b);
    if (next - base > dollars) hi = mid; else lo = mid;
  }
  return { shares: Math.floor(lo * LMSR_SCALE) / LMSR_SCALE, averagePrice: dollars / lo };
}
