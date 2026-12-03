import { describe, expect, it } from "vitest";
import { frameText, splitNumber } from "./count-up";

describe("splitNumber", () => {
  it("splits a number from its prefix and suffix", () => {
    expect(splitNumber("6M+")).toEqual({ prefix: "", target: 6, decimals: 0, suffix: "M+" });
    expect(splitNumber("5+")).toEqual({ prefix: "", target: 5, decimals: 0, suffix: "+" });
    expect(splitNumber("$1.5k")).toEqual({ prefix: "$", target: 1.5, decimals: 1, suffix: "k" });
  });

  it("returns null when there is no number", () => {
    expect(splitNumber("Pune")).toBeNull();
  });
});

describe("frameText", () => {
  const parts = splitNumber("6M+");

  it("starts at zero and ends on the exact value", () => {
    if (!parts) throw new Error("expected a number");
    expect(frameText(parts, 0)).toBe("0M+");
    expect(frameText(parts, 1)).toBe("6M+");
    expect(frameText(parts, 2)).toBe("6M+");
  });
});
