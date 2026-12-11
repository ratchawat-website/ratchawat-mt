import { describe, expect, it } from "vitest";
import { computeVat, formatThbAmount } from "./vat";

describe("computeVat", () => {
  it("adds 7% on whole THB amounts", () => {
    expect(computeVat(400)).toMatchObject({ net: 400, vat: 28, gross: 428 });
    expect(computeVat(1600)).toMatchObject({ net: 1600, vat: 112, gross: 1712 });
  });

  it("stays exact where floats drift", () => {
    const r = computeVat(1140);
    expect(r.vat).toBe(79.8);
    expect(r.gross).toBe(1219.8);
    expect(r.vatSatang).toBe(7980);
    expect(r.grossSatang).toBe(121980);
  });

  it("handles zero and rejects invalid input", () => {
    expect(computeVat(0).gross).toBe(0);
    expect(() => computeVat(-1)).toThrow();
    expect(() => computeVat(Number.NaN)).toThrow();
  });
});

describe("formatThbAmount", () => {
  it("drops decimals on whole amounts, keeps 2 otherwise", () => {
    expect(formatThbAmount(18000)).toBe("18,000");
    expect(formatThbAmount(79.8)).toBe("79.80");
    expect(formatThbAmount(1219.8)).toBe("1,219.80");
  });
});
