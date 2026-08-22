import { describe, expect, it } from "vitest";
import { normalizeNewsletterEmail } from "./db";

describe("normalizeNewsletterEmail", () => {
  it("removes surrounding spaces and normalizes case", () => {
    expect(normalizeNewsletterEmail("  Cliente@Exemplo.COM ")).toBe("cliente@exemplo.com");
  });
});
