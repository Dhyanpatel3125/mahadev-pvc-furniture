import { describe, expect, it } from "vitest";
import { whatsappLink } from "@/lib/site";

describe("whatsappLink", () => {
  it("includes the selected product name in the enquiry", () => {
    const url = new URL(whatsappLink("Sofa Sets"));
    expect(url.pathname).toBe("/919998752458");
    expect(url.searchParams.get("text")).toContain("Sofa Sets");
  });
});
