import { describe, expect, it } from "vitest";
import { formatMonth } from "./format-period";

describe("formatMonth", () => {
  it("formats YYYY-MM", () => {
    expect(formatMonth("2021-07")).toBe("Jul 2021");
  });

  it("formats present", () => {
    expect(formatMonth("present")).toBe("Present");
  });

  it("leaves anything else untouched", () => {
    expect(formatMonth("TODO(onkar)")).toBe("TODO(onkar)");
    expect(formatMonth("2021-13")).toBe("2021-13");
  });
});
