import { act, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  SPLASH_CATEGORIES,
  SPLASH_LOGO,
  SPLASH_SEEN_KEY,
  SplashScreen,
} from "@/components/site/SplashScreen";
import { BRAND_NAME } from "@/lib/site";

function mockMatchMedia(reducedMotion = false) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion") ? reducedMotion : false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

function RootGateHarness() {
  const [introComplete, setIntroComplete] = useState(false);

  return introComplete ? (
    <div data-testid="showroom-entry">Original 3D Showroom Mounted</div>
  ) : (
    <SplashScreen onFinished={() => setIntroComplete(true)} />
  );
}

describe("Root Entry Splash Screen & 3D Showroom Initialization Gate", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
    mockMatchMedia(false);
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
  });

  it("mounts SplashScreen BEFORE the 3D showroom initializes, then unmounts completely once intro completes", () => {
    render(<RootGateHarness />);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.queryByTestId("showroom-entry")).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("hidden");

    expect(screen.getByText("MAHADEV")).toBeInTheDocument();
    expect(screen.getByText("P.V.C. FURNITURE")).toBeInTheDocument();
    expect(screen.getByText("Inspired by Divinity. Crafted with Precision.")).toBeInTheDocument();
    expect(screen.getByText(SPLASH_CATEGORIES[0])).toBeInTheDocument();

    const logoImgs = screen.getAllByAltText(BRAND_NAME);
    expect(logoImgs.some((img) => img.getAttribute("src") === SPLASH_LOGO)).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: /Skip Intro/i }));
    expect(window.sessionStorage.getItem(SPLASH_SEEN_KEY)).toBe("1");

    act(() => {
      vi.advanceTimersByTime(750);
    });

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByTestId("showroom-entry")).toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");
  });

  it("does not re-show SplashScreen in a repeat render within the same browser session", () => {
    const first = render(<SplashScreen />);
    fireEvent.click(screen.getByRole("button", { name: /Skip Intro/i }));
    act(() => {
      vi.advanceTimersByTime(750);
    });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    first.unmount();

    const onFinished = vi.fn();
    render(<SplashScreen onFinished={onFinished} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(onFinished).toHaveBeenCalledTimes(1);
  });

  it("shows a calm static splash screen on first load when prefers-reduced-motion is active and exits smoothly", () => {
    mockMatchMedia(true);
    const onFinished = vi.fn();

    render(<SplashScreen onFinished={onFinished} />);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("100%")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2600);
    });

    expect(onFinished).toHaveBeenCalledTimes(1);
    expect(window.sessionStorage.getItem(SPLASH_SEEN_KEY)).toBe("1");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
