import gsap from "gsap";
import { ArrowRight, Truck } from "lucide-react";
import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";
import { BRAND_LOGO, BRAND_NAME, TAGLINE_PRIMARY } from "@/lib/site";
import { checkWebGLSupport, detectInitialQuality, type QualityTier } from "./webglQuality";

const LazySplashStage3D = lazy(() =>
  import("./SplashStage3D").then((m) => ({ default: m.SplashStage3D })),
);

export const SPLASH_SEEN_KEY = "mahadev_pvc_splash_v2";

export const SPLASH_CATEGORIES = [
  "BEDROOM",
  "KITCHEN",
  "OFFICE",
  "TABLE",
  "CHAIR",
  "HOME INTERIOR",
] as const;

const SPLASH_DURATION_SEC = 5.9;
const REDUCED_MOTION_DURATION_MS = 2200;
const MAX_FAILSAFE_MS = 7000;

interface ErrorBoundaryState {
  hasError: boolean;
}

class StageErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Graceful fallback handled silently so homepage showroom always loads smoothly
  }

  override render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function FallbackDeliveryStage({
  progress,
  reducedMotion,
}: {
  progress: number;
  reducedMotion: boolean;
}) {
  const arrivalX = reducedMotion
    ? 0
    : progress < 0.28
      ? 65 - (progress / 0.28) * 65
      : progress > 0.85
        ? -((progress - 0.85) / 0.15) * 90
        : 0;

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#1A0D06]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(212,175,55,0.16),transparent_62%)]"
      />
      <div
        style={{ transform: `translate3d(${arrivalX}%, 0, 0)` }}
        className="flex items-center gap-4 rounded-2xl border border-[#D4AF37]/40 bg-[#28150A]/90 px-6 py-4 text-[#F7F4EF] shadow-2xl transition-transform duration-150"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF37]/15 ring-1 ring-[#D4AF37]/50">
          <Truck className="h-6 w-6 text-[#E8C872]" />
        </div>
        <div>
          <p className="font-display text-base tracking-wide text-[#F7F4EF]">{BRAND_NAME}</p>
          <p className="font-nav text-[10px] tracking-[0.24em] text-[#D8C7B1] uppercase">
            Luxury Furniture Dispatch
          </p>
        </div>
      </div>
    </div>
  );
}

export interface SplashScreenProps {
  /** Force render for testing / previewing regardless of sessionStorage. */
  forceShow?: boolean;
  onFinished?: () => void;
}

/**
 * Full-screen cinematic entry experience rendered BEFORE the homepage & 3D showroom mount.
 * Plays immediately on initial load (SSR & client match with zero flash of homepage hero),
 * animates logo reveal -> 3D truck arrival -> 6-piece furniture loading -> 0-100% golden progress
 * -> golden exit, then unmounts completely so the 3D showroom starts fresh at scroll 0.
 */
export function SplashScreen({ forceShow = false, onFinished }: SplashScreenProps) {
  const [dismissed, setDismissed] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [percent, setPercent] = useState(0);
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [scenePhase, setScenePhase] = useState<"logo" | "stage" | "reveal">("logo");
  const [quality, setQuality] = useState<QualityTier>("high");
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const progressRef = useRef(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoFrameRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const goldenFlashRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const onFinishedRef = useRef(onFinished);

  useEffect(() => {
    onFinishedRef.current = onFinished;
  }, [onFinished]);

  const completeSplash = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      window.sessionStorage.setItem(SPLASH_SEEN_KEY, "1");
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setExiting(true);
    exitTimerRef.current = window.setTimeout(() => {
      setDismissed(true);
      onFinishedRef.current?.();
    }, 500);
  }, []);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  // Client setup: check existing session, reduced motion preference, WebGL & device tier
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!forceShow) {
      try {
        if (window.sessionStorage.getItem(SPLASH_SEEN_KEY) === "1") {
          setDismissed(true);
          onFinishedRef.current?.();
          return;
        }
      } catch {
        // Continue showing splash if sessionStorage unavailable
      }
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(prefersReduced);
    setQuality(detectInitialQuality());
    setIsMobileViewport(window.matchMedia("(max-width: 767px)").matches);
    setWebglReady(!prefersReduced && checkWebGLSupport());
  }, [forceShow]);

  // Lock document scroll cleanly while splash screen is mounted & visible
  useEffect(() => {
    if (dismissed || typeof document === "undefined") return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [dismissed]);

  // Master StrictMode-safe 5-scene timeline + hard 7s failsafe
  useEffect(() => {
    if (dismissed || typeof window === "undefined") return;

    // Wait one micro-check if already seen before kicking off heavy GSAP timeline
    if (!forceShow) {
      try {
        if (window.sessionStorage.getItem(SPLASH_SEEN_KEY) === "1") {
          return;
        }
      } catch {
        // Continue
      }
    }

    if (reducedMotion) {
      setPercent(100);
      setScenePhase("logo");
      const timer = window.setTimeout(() => {
        completeSplash();
      }, REDUCED_MOTION_DURATION_MS);
      return () => window.clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const tracker = { progress: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          completeSplash();
        },
      });

      if (logoFrameRef.current) {
        gsap.fromTo(
          logoFrameRef.current,
          { opacity: 0, scale: 0.9, y: 10 },
          { opacity: 1, scale: 1, y: 0, duration: 0.85, ease: "power3.out" },
        );
      }

      if (sheenRef.current) {
        gsap.fromTo(
          sheenRef.current,
          { xPercent: -130, opacity: 0 },
          {
            xPercent: 140,
            opacity: 0.9,
            duration: 1.15,
            delay: 0.2,
            ease: "power2.inOut",
          },
        );
      }

      tl.to(tracker, {
        progress: 1,
        duration: SPLASH_DURATION_SEC,
        ease: "none",
        onUpdate: () => {
          const p = tracker.progress;
          progressRef.current = p;

          const loadPct = Math.min(100, Math.round(Math.max(0, (p - 0.08) / 0.77) * 100));
          setPercent(loadPct);

          if (p < 0.18) {
            setScenePhase("logo");
          } else if (p < 0.86) {
            setScenePhase("stage");
            const catProgress = Math.max(0, Math.min(0.999, (p - 0.36) / 0.44));
            setActiveCategoryIdx(
              Math.min(SPLASH_CATEGORIES.length - 1, Math.floor(catProgress * SPLASH_CATEGORIES.length)),
            );
          } else {
            setScenePhase("reveal");
          }
        },
      });

      if (goldenFlashRef.current) {
        tl.fromTo(
          goldenFlashRef.current,
          { opacity: 0 },
          { opacity: 0.85, duration: 0.55, ease: "power2.in" },
          SPLASH_DURATION_SEC - 0.65,
        );
      }
    }, overlayRef);

    const failsafeTimer = window.setTimeout(() => {
      completeSplash();
    }, MAX_FAILSAFE_MS);

    return () => {
      window.clearTimeout(failsafeTimer);
      ctx.revert();
    };
  }, [dismissed, forceShow, reducedMotion, completeSplash]);

  if (dismissed) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${BRAND_NAME} Cinematic Brand Introduction`}
      className={`fixed inset-0 z-[9999] flex flex-col justify-between overflow-hidden bg-[#1A0D06] text-[#F7F4EF] transition-opacity duration-500 ease-out ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Background 3D Stage (Scene 2 Truck Arrival -> Scene 3 Loading -> Scene 5 Departure) */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          scenePhase === "logo" ? "opacity-25" : "opacity-100"
        }`}
      >
        {webglReady ? (
          <StageErrorBoundary
            fallback={
              <FallbackDeliveryStage progress={progressRef.current} reducedMotion={reducedMotion} />
            }
          >
            <Suspense
              fallback={
                <FallbackDeliveryStage progress={progressRef.current} reducedMotion={reducedMotion} />
              }
            >
              <LazySplashStage3D
                progressRef={progressRef}
                quality={quality}
                isMobileViewport={isMobileViewport}
              />
            </Suspense>
          </StageErrorBoundary>
        ) : (
          <FallbackDeliveryStage progress={progressRef.current} reducedMotion={reducedMotion} />
        )}
      </div>

      {/* Subtle Warm Dark-Chocolate Atmospheric Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_28%,rgba(20,9,4,0.72)_100%)]"
      />

      {/* Scene 5 Golden Radiance Transition Veil matching the Ivory Homepage */}
      <div
        ref={goldenFlashRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 bg-[radial-gradient(circle_at_center,rgba(247,244,239,0.98),rgba(232,200,114,0.72)_48%,rgba(247,244,239,0.55)_100%)] opacity-0"
      />

      {/* Top Bar: Compact Brand Lockup + Skip Intro */}
      <div className="relative z-20 flex items-center justify-between px-4 pt-4 sm:px-8 sm:pt-6">
        <div
          className={`flex items-center gap-2.5 transition-all duration-700 ${
            scenePhase === "logo" ? "opacity-0 -translate-y-2" : "opacity-100 translate-y-0"
          }`}
        >
          <img
            src={BRAND_LOGO}
            alt={BRAND_NAME}
            className="h-9 w-9 rounded-lg bg-[#F7EFE7] object-contain ring-1 ring-[#D4AF37]/60 sm:h-11 sm:w-11"
          />
          <div className="hidden sm:block">
            <p className="font-display text-sm tracking-[0.08em] text-[#F7F4EF]">{BRAND_NAME}</p>
            <p className="font-nav text-[9px] tracking-[0.26em] text-[#D4AF37] uppercase">
              {TAGLINE_PRIMARY}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={completeSplash}
          className="ml-auto inline-flex min-h-10 items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#221208]/80 px-4 py-2 font-nav text-[11px] font-semibold tracking-[0.2em] text-[#F7F4EF] uppercase backdrop-blur-md transition-colors hover:border-[#E8C872] hover:bg-[#D4AF37] hover:text-[#1A0D06]"
        >
          <span>Skip Intro</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Scene 1 Focal Centerpiece: Original Logo Reveal with Gold Light Sweep */}
      <div
        className={`pointer-events-none relative z-20 flex flex-1 flex-col items-center justify-center px-6 text-center transition-all duration-700 ${
          scenePhase === "logo" ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <div
          ref={logoFrameRef}
          className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/55 bg-[#F7EFE7] p-3 shadow-[0_25px_70px_-15px_rgba(212,175,55,0.38)] sm:p-4"
        >
          <img
            src={BRAND_LOGO}
            alt={BRAND_NAME}
            className="h-28 w-28 object-contain sm:h-40 sm:w-40"
          />
          {!reducedMotion && (
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_25%,rgba(232,200,114,0.58)_50%,transparent_75%)]"
            />
          )}
        </div>

        <h2 className="mt-6 font-display text-2xl tracking-[0.08em] text-[#F7F4EF] sm:text-4xl md:text-5xl">
          {BRAND_NAME}
        </h2>
        <p className="mt-2 font-nav text-[11px] font-medium tracking-[0.34em] text-[#E8C872] uppercase sm:text-xs">
          {TAGLINE_PRIMARY}
        </p>
      </div>

      {/* Scene 4: Bottom Golden Progress HUD & Category Track */}
      <div className="relative z-20 mx-auto w-full max-w-2xl px-5 pb-6 sm:px-6 sm:pb-10">
        <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#221208]/75 px-5 py-4 shadow-2xl backdrop-blur-md sm:px-6 sm:py-5">
          <div className="flex items-center justify-between gap-4">
            <p className="font-nav text-[11px] font-semibold tracking-[0.26em] text-[#E8C872] uppercase sm:text-xs">
              CRAFTING YOUR DREAM SPACES
            </p>
            <span className="font-nav text-sm font-semibold tabular-nums text-[#F7F4EF]">
              {percent}%
            </span>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#F7F4EF]/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#A67C2E] via-[#E8C872] to-[#F5DC9B] transition-[width] duration-150 ease-out"
              style={{ width: `${percent}%` }}
            />
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-center font-nav text-[9px] tracking-[0.2em] uppercase sm:justify-between sm:text-[10px]">
            {SPLASH_CATEGORIES.map((label, idx) => {
              const isHighlighted = scenePhase !== "logo" && idx <= activeCategoryIdx;
              return (
                <span
                  key={label}
                  className={`transition-colors duration-300 ${
                    isHighlighted ? "font-semibold text-[#E8C872]" : "text-[#D8C7B1]/55"
                  }`}
                >
                  {label}
                  {idx < SPLASH_CATEGORIES.length - 1 && (
                    <span className="ml-2 hidden text-[#D4AF37]/30 sm:inline">|</span>
                  )}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
