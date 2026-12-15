import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { ALL_PRODUCTS, CATEGORIES } from "@/lib/catalog";
import { routeTree } from "@/routeTree.gen";

describe("App routing", () => {
  it("matches all main pages without falling back to not found", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });

    expect(router.matchRoutes("/").at(-1)?.routeId).not.toBe(rootRouteId);
    expect(router.matchRoutes("/about").at(-1)?.routeId).toBe("/about");
    expect(router.matchRoutes("/collections").at(-1)?.routeId).toBe("/collections/");
    expect(router.matchRoutes("/gallery").at(-1)?.routeId).toBe("/gallery");
    expect(router.matchRoutes("/contact").at(-1)?.routeId).toBe("/contact");
  });

  it("matches all 6 category routes and all product detail routes", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });

    for (const cat of CATEGORIES) {
      const match = router.matchRoutes(`/collections/${cat.slug}`);
      expect(match.at(-1)?.routeId).toBe("/collections/$category");
    }

    for (const product of ALL_PRODUCTS) {
      const match = router.matchRoutes(`/products/${product.slug}`);
      expect(match.at(-1)?.routeId).toBe("/products/$slug");
    }
  });
});
