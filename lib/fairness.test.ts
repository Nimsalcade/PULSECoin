import { describe, expect, it } from "vitest";
import { commitment, deriveTick, deterministicMove } from "./fairness";
describe("fairness kernel",()=>{
  it("is deterministic",()=>expect(deriveTick("ab","e",1,"public","prev","rules")).toBe(deriveTick("ab","e",1,"public","prev","rules")));
  it("binds commitments",()=>expect(commitment("epoch","seed","rules")).not.toBe(commitment("epoch","other","rules")));
  it("bounds returns",()=>expect(Math.abs(deterministicMove("f".repeat(64)))).toBeLessThanOrEqual(.003));
});
