import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  ALL_PRODUCTS,
  CATEGORIES,
  getCategoryBySlug,
  getProductBySlug,
  HOMEPAGE_FEATURED_LINKS,
} from "@/lib/catalog";

describe("5 Furniture Categories & Zero-Sofa / Zero-Bed Integrity", () => {
  it("defines the 5 required furniture categories and excludes sofas and beds completely", () => {
    expect(CATEGORIES.map((c) => c.name)).toEqual([
      "Chair Collection",
      "Table Collection",
      "Kitchen Furniture",
      "Office Furniture",
      "Home Interiors",
    ]);

    const serialized = JSON.stringify(CATEGORIES);
    expect(serialized).not.toMatch(/\b(sofa|sofas|bed|beds|bedroom|bedrooms|bedside|headboard|mattress|daybed|nightstand)\b/i);
  });

  it("verifies every image file exists on disk in public/images", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    for (const cat of CATEGORIES) {
      expect(fs.existsSync(path.join(publicDir, cat.bannerImg.replace(/^\//, "")))).toBe(true);
      for (const product of cat.products) {
        expect(fs.existsSync(path.join(publicDir, product.img.replace(/^\//, "")))).toBe(true);
        for (const g of product.gallery) {
          expect(fs.existsSync(path.join(publicDir, g.src.replace(/^\//, "")))).toBe(true);
        }
      }
    }
  });

  it("resolves every category, product, and homepage featured link cleanly", () => {
    for (const cat of CATEGORIES) {
      expect(getCategoryBySlug(cat.slug)?.name).toBe(cat.name);
      expect(cat.products.length).toBeGreaterThanOrEqual(3);
    }

    for (const product of ALL_PRODUCTS) {
      expect(getProductBySlug(product.slug)?.name).toBe(product.name);
      expect(product.description.length).toBeGreaterThan(15);
    }

    for (const slug of Object.values(HOMEPAGE_FEATURED_LINKS)) {
      expect(getProductBySlug(slug)).toBeDefined();
    }
  });
});
