import { describe, expect, it } from "vitest";
import { isVisible } from "./drafts";

describe("draft visibility", () => {
  it("always shows published notes", () => {
    expect(isVisible({}, false)).toBe(true);
    expect(isVisible({ draft: false }, false)).toBe(true);
  });

  it("shows drafts only when drafts are included", () => {
    expect(isVisible({ draft: true }, false)).toBe(false);
    expect(isVisible({ draft: true }, true)).toBe(true);
  });
});
