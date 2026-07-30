import { describe, expect, it } from "vitest";
import { buyQuote, prices } from "./amm";
describe("LMSR", () => {
  it("keeps probabilities complementary", () => { const p=prices(100,32,1000); expect(p.up+p.down).toBeCloseTo(1,12); });
  it("quotes positive shares with slippage", () => { const q=buyQuote("UP",100,0,0,1000); expect(q.shares).toBeGreaterThan(100); expect(q.averagePrice).toBeGreaterThan(.5); });
});
