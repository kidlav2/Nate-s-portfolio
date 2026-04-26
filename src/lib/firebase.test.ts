import { describe, expect, it } from "vitest";
import { isOwner } from "./firebase";

describe("isOwner", () => {
  it("allows only the configured owner email", () => {
    expect(isOwner({ email: "owner@studio.com" } as never, "owner@studio.com")).toBe(true);
    expect(isOwner({ email: "CLIENT@studio.com" } as never, "owner@studio.com")).toBe(false);
  });

  it("matches owner email case-insensitively", () => {
    expect(isOwner({ email: "OWNER@studio.com" } as never, "owner@studio.com")).toBe(true);
  });
});
