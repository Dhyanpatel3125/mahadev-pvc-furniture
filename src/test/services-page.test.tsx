import fs from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { EDITORIAL_SERVICES } from "@/components/collections/servicesCatalog";
import { ServicesShowcase } from "@/components/collections/ServicesShowcase";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    children,
    to,
    search,
    ...rest
  }: {
    children: ReactNode;
    to: string;
    search?: Record<string, string>;
    [key: string]: unknown;
  }) => {
    const query = search ? `?${new URLSearchParams(search).toString()}` : "";
    return (
      <a href={`${to}${query}`} {...rest}>
        {children}
      </a>
    );
  },
}));

describe("Editorial Services / Collections Showcase", () => {
  it("renders all 9 required client services in exact order with Enquire and WhatsApp buttons", () => {
    render(<ServicesShowcase />);

    const expectedNames = [
      "PVC Furniture",
      "PVC Modular Kitchen",
      "Aluminium Furniture",
      "Aluminium Doors & Windows",
      "Wooden Furniture",
      "CNC Partitions",
      "PVC & Flush Doors",
      "Home Interior Furniture",
      "All Fabrication Works",
    ];

    expect(EDITORIAL_SERVICES.map((s) => s.name)).toEqual(expectedNames);

    for (const name of expectedNames) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
      const waLink = screen.getByLabelText(`WhatsApp enquiry for ${name}`);
      expect(waLink).toHaveAttribute("href", expect.stringContaining("https://wa.me/919998752458"));
      expect(waLink).toHaveAttribute(
        "href",
        expect.stringContaining(encodeURIComponent(name)),
      );
    }

    const enquireLinks = screen.getAllByRole("link", { name: /Enquire/i });
    expect(enquireLinks).toHaveLength(9);
    expect(enquireLinks[0]).toHaveAttribute("href", "/contact?product=PVC+Furniture");
  });

  it("verifies all editorial service images exist in public/images and contain zero bed or sofa copy", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    for (const service of EDITORIAL_SERVICES) {
      const filePath = path.join(publicDir, service.img.replace(/^\//, ""));
      expect(fs.existsSync(filePath)).toBe(true);
    }

    const serialized = JSON.stringify(EDITORIAL_SERVICES);
    expect(serialized).not.toMatch(
      /\b(sofa|sofas|bed|beds|bedroom|bedrooms|bedside|headboard|mattress|daybed|nightstand)\b/i,
    );
  });
});
