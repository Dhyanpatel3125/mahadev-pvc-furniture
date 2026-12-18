import { render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { HomeTour } from "@/components/site/HomeTour";
import { Navbar } from "@/components/site/Navbar";
import { HERO_HOTSPOTS, TOUR_SCENES } from "@/components/site/tourData";

beforeAll(() => {
  if (typeof globalThis.ResizeObserver === "undefined") {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

vi.mock("@/components/site/Showroom3DScene", () => ({
  default: () => <div data-testid="showroom-3d-mock" />,
}));

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    children,
    to,
    hash,
    params,
    activeProps: _activeProps,
    ...rest
  }: {
    children: React.ReactNode;
    to: string;
    hash?: string;
    params?: Record<string, string>;
    activeProps?: unknown;
    className?: string;
  }) => {
    const resolved = params?.["category"] ? to.replace("$category", params["category"]) : to;
    return (
      <a href={hash ? `${resolved}#${hash}` : resolved} {...rest}>
        {children}
      </a>
    );
  },
}));

describe("Steps 1–3: Complete 10-Scene 3D House Exterior & Interior Walkthrough", () => {
  it("renders Scenes 1 through 10 overlays, CTAs, and Living / Kitchen / Custom Interiors hotspot metadata without beds", () => {
    render(<HomeTour />);

    expect(screen.getAllByText("MAHADEV P.V.C. FURNITURE").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Where Luxury Meets Living")).toBeInTheDocument();
    expect(
      screen.getByText("Experience the art of beautifully designed spaces."),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Explore$/i })).toBeInTheDocument();
    expect(screen.getByText("Scroll to explore")).toBeInTheDocument();
    expect(screen.getByText("Crafted Timber, Brass & Stone.")).toBeInTheDocument();
    expect(screen.getByText("Stepping Into Quiet Luxury.")).toBeInTheDocument();
    expect(screen.getByText("Designed for Living.")).toBeInTheDocument();
    expect(screen.getByText("The Heart of Every Home.")).toBeInTheDocument();
    expect(screen.getByText("Seamless Architectural Flow.")).toBeInTheDocument();
    expect(screen.getByText("Ascending in Natural Oak & Glass.")).toBeInTheDocument();
    expect(screen.getByText("Stepping Into Custom Interiors.")).toBeInTheDocument();
    expect(screen.getByText("Serene Architectural Craft.")).toBeInTheDocument();
    expect(screen.getByText("Designed for Comfort.")).toBeInTheDocument();
    expect(screen.getByText("Crafted for Living.")).toBeInTheDocument();
    expect(
      screen.getByText("Discover furniture that transforms your home."),
    ).toBeInTheDocument();

    const exploreCollection = screen.getByText("EXPLORE COLLECTION").closest("a");
    expect(exploreCollection).toHaveAttribute("href", "/collections");
    const contactUs = screen.getByText("CONTACT US").closest("a");
    expect(contactUs).toHaveAttribute("href", "/contact");

    expect(HERO_HOTSPOTS["cream-sofa"]?.description.length).toBeGreaterThan(20);
    expect(HERO_HOTSPOTS["marble-table"]?.title).toBe("Carrara Marble Coffee Table");
    expect(HERO_HOTSPOTS["tv-unit"]?.title).toBe("Fluted Walnut Luxury TV Unit");
    expect(HERO_HOTSPOTS["kitchen-island"]?.title).toBe("Beige & Walnut Modular Kitchen Island");
    expect(HERO_HOTSPOTS["fluted-interiors"]?.title).toBe("Custom Fluted Wall Panels & Lounge");
    expect(HERO_HOTSPOTS["wardrobe-vanity"]?.title).toBe("Fluted Walnut Wardrobes & Vanity");
    const serialized = JSON.stringify({ TOUR_SCENES, HERO_HOTSPOTS });
    expect(serialized).not.toMatch(/\b(bed|beds|bedroom|bedrooms|bedside|headboard|mattress|daybed|nightstand)\b/i);
  });

  it("hides the floating walkthrough chapter rail cleanly while keeping 10 TOUR_SCENES defined", () => {
    render(<HomeTour />);

    expect(TOUR_SCENES).toHaveLength(10);
    expect(
      screen.queryByRole("complementary", { name: /Interior Walkthrough Chapters/i }),
    ).not.toBeInTheDocument();
  });

  it("renders the minimal luxury navigation links cleanly", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Services" })).toHaveAttribute("href", "/collections");
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "/about");
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/gallery");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");
  });
});
