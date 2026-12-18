import fs from "node:fs";
import path from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { EDITORIAL_SERVICES } from "@/components/collections/servicesCatalog";
import { ServicesShowcase } from "@/components/collections/ServicesShowcase";
import { Navbar } from "@/components/site/Navbar";
import { SHOWROOM_SERVICES } from "@/lib/site";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    children,
    to,
    search,
    hash,
    activeProps: _activeProps,
    ...rest
  }: {
    children: ReactNode;
    to: string;
    search?: Record<string, string>;
    hash?: string;
    activeProps?: unknown;
    [key: string]: unknown;
  }) => {
    const query = search ? `?${new URLSearchParams(search).toString()}` : "";
    const hashSuffix = hash ? `#${hash}` : "";
    return (
      <a href={`${to}${query}${hashSuffix}`} {...rest}>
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

describe("Navbar Services Dropdown & Homepage 6 Showroom Services", () => {
  const expectedDropdownTitles = [
    "CNC Partition",
    "PVC Furniture Kitchen",
    "Aluminium Door",
    "Wooden Door",
    "Wooden Kitchen – Modern Design",
    "Wooden Kitchen – Premium Design",
  ];

  it("opens desktop Services dropdown on hover and displays all 6 required services", () => {
    render(<Navbar />);

    const servicesLink = screen.getByRole("link", { name: "Services" });
    const servicesListItem = servicesLink.closest("li");
    expect(servicesListItem).not.toBeNull();

    fireEvent.mouseEnter(servicesListItem!);

    const menu = screen.getByRole("menu", { name: "Services Menu" });
    expect(menu).toBeInTheDocument();

    for (const title of expectedDropdownTitles) {
      const item = screen.getByRole("menuitem", { name: new RegExp(title) });
      expect(item).toHaveAttribute("href", expect.stringContaining("/#"));
    }
  });

  it("toggles mobile Services dropdown on click/tap inside the mobile drawer", () => {
    render(<Navbar />);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.click(screen.getByRole("button", { name: "Toggle Services submenu" }));

    for (const title of expectedDropdownTitles) {
      const matches = screen.getAllByRole("link", { name: title });
      expect(matches.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("verifies SHOWROOM_SERVICES images exist on disk with zero sofa or bed content", () => {
    expect(SHOWROOM_SERVICES.map((s) => s.name)).toEqual(expectedDropdownTitles);

    const publicDir = path.resolve(process.cwd(), "public");
    for (const service of SHOWROOM_SERVICES) {
      expect(fs.existsSync(path.join(publicDir, service.img.replace(/^\//, "")))).toBe(true);
    }

    const serialized = JSON.stringify(SHOWROOM_SERVICES);
    expect(serialized).not.toMatch(
      /\b(sofa|sofas|bed|beds|bedroom|bedrooms|bedside|headboard|mattress|daybed|nightstand)\b/i,
    );
  });
});
