import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { BRAND_NAME } from "@/lib/site";

export const SPLASH_SEEN_KEY = "mahadev_pvc_splash_v2";
export const SPLASH_LOGO = "/images/mahadev_pvc_furniture_logo_splash.webp";
export const SPLASH_LOGO_SM = "/images/mahadev_pvc_furniture_logo_splash-sm.webp";

export const SPLASH_CATEGORIES = [
  "MODULAR KITCHENS",
  "CUSTOM FURNITURE",
  "ALUMINIUM FABRICATION",
  "PREMIUM BEDROOMS",
  "HOME INTERIORS",
] as const;

const TOTAL_TIMELINE_SEC = 3.5;
const REDUCED_MOTION_DURATION_MS = 1800;
const EXIT_DURATION_MS = 650;
const MAX_FAILSAFE_MS = 5500;

export interface SplashScreenProps {
  /** Force render for testing / previewing regardless of sessionStorage. */
  forceShow?: boolean;
  onFinished?: () => void;
}

/**
 * Royal Ivory Cinematic Splash Experience for MAHADEV P.V.C. FURNITURE
 * Creative concept: Divine Craftsmanship Meets Modern Luxury.
 *
 * Strictly uses the Royal Ivory palette (#F5EFE9, #EDE4DB, #C9A46C, #2B1C14, #96734A, #A94B25)
 * with a seamless true-alpha masked emblem, soft architectural plaster light & window shadows,
 * staggered Cormorant Garamond / Manrope / Playfair Display Italic typography,
 * a minimal 2px champagne-gold loading line, and a calm ivory curtain exit into the homepage.
 */
export function SplashScreen({ forceShow = false, onFinished }: SplashScreenProps) {
  const [dismissed, setDismissed] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [percent, setPercent] = useState(0);
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const ambientLightRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const logoImgRef = useRef<HTMLImageElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  const finishedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const logoLoadedRef = useRef(false);
  const onFinishedRef = useRef(onFinished);

  useEffect(() => {
    onFinishedRef.current = onFinished;
  }, [onFinished]);

  useEffect(() => {
    logoLoadedRef.current = logoLoaded;
  }, [logoLoaded]);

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
    }, EXIT_DURATION_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  // Client setup: check sessionStorage gate and reduced-motion preference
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
        // Proceed showing splash if sessionStorage is unavailable
      }
    }

    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, [forceShow]);

  // Reflect real readiness from the primary splash emblem without issuing a duplicate fetch
  useEffect(() => {
    if (dismissed || typeof window === "undefined") return;
    if (logoImgRef.current?.complete) {
      setLogoLoaded(true);
    }
  }, [dismissed]);

  // Lock page scrolling while splash screen is displayed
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

  // Extremely subtle desktop-only cursor parallax on architectural background (logo stays stationary)
  useEffect(() => {
    if (dismissed || reducedMotion || typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (bgParallaxRef.current) {
        bgParallaxRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      }
      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const handleMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetX = nx * -14;
      targetY = ny * -10;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [dismissed, reducedMotion]);

  // 5-Phase GSAP Cinematic Timeline (~3.5s) + strict failsafe timer
  useEffect(() => {
    if (dismissed || typeof window === "undefined") return;

    if (!forceShow) {
      try {
        if (window.sessionStorage.getItem(SPLASH_SEEN_KEY) === "1") return;
      } catch {
        // Proceed
      }
    }

    if (reducedMotion) {
      setPercent(100);
      setActiveCategoryIdx(0);
      const timer = window.setTimeout(() => {
        completeSplash();
      }, REDUCED_MOTION_DURATION_MS);
      return () => window.clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const progressState = { t: 0 };
      const master = gsap.timeline({
        onComplete: () => completeSplash(),
      });

      // Master progress & rotating service label crossfade tracker synced with real readiness
      master.to(
        progressState,
        {
          t: 1,
          duration: TOTAL_TIMELINE_SEC,
          ease: "power1.inOut",
          onUpdate: () => {
            const p = progressState.t;
            const docReady =
              typeof document !== "undefined" && document.readyState === "complete" ? 1 : 0.9;
            const assetFactor = logoLoadedRef.current ? docReady : 0.78;
            const rawPct = Math.round(Math.min(1, p * 1.04) * 100);
            const displayPct = p >= 0.98 ? 100 : Math.min(rawPct, Math.round(assetFactor * 100));
            setPercent(displayPct);

            const idx = Math.min(
              SPLASH_CATEGORIES.length - 1,
              Math.floor(p * SPLASH_CATEGORIES.length),
            );
            setActiveCategoryIdx(idx);
          },
        },
        0,
      );

      // Phase 1 — Ambient awakening (0.0 – 0.4s)
      if (ambientLightRef.current) {
        master.fromTo(
          ambientLightRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.45, ease: "power2.out" },
          0,
        );
      }
      if (footerRef.current) {
        master.fromTo(
          footerRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          0.18,
        );
      }

      // Phase 2 — Divine reveal: keep emblem immediately paintable for instant LCP while
      // performing a refined upward settle & subtle scale 0.96 -> 1.0 entrance
      if (logoWrapRef.current) {
        master.fromTo(
          logoWrapRef.current,
          {
            scale: 0.96,
            y: 12,
          },
          {
            scale: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
          },
          0,
        );
      }

      // Phase 3 — Golden craftsmanship (1.2 – 1.8s): delicate metallic reflection masked strictly to logo shape
      if (sheenRef.current) {
        master.fromTo(
          sheenRef.current,
          { xPercent: -120, opacity: 0 },
          { xPercent: 120, opacity: 0.65, duration: 0.65, ease: "power2.inOut" },
          1.2,
        );
      }

      // Phase 4 — Brand introduction (1.8 – 2.5s): staggered refined typography reveals
      const typoNodes = (
        [
          headingRef.current,
          subtitleRef.current,
          dividerRef.current,
          servicesRef.current,
          taglineRef.current,
        ] as Array<HTMLElement | null>
      ).filter((el): el is HTMLElement => el !== null);

      if (typoNodes.length > 0) {
        master.fromTo(
          typoNodes,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.1,
            ease: "power3.out",
          },
          1.75,
        );
      }

      // Phase 5 — Seamless entrance (2.9 – 3.5s): soft ivory curtain fade preparing transition
      if (curtainRef.current) {
        master.fromTo(
          curtainRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.55, ease: "power2.in" },
          2.95,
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
      aria-label={`${BRAND_NAME} Brand Introduction`}
      className={`fixed inset-0 z-[9999] flex flex-col justify-between overflow-hidden bg-[#F5EFE9] text-[#2B1C14] transition-all duration-[650ms] ease-out ${
        exiting ? "pointer-events-none -translate-y-2 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      {/* Inline subtle keyframe for smooth rotating service label crossfade */}
      <style>{`
        @keyframes mahadev-label-in {
          0% { opacity: 0; transform: translateY(4px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Architectural Background Layer (subtle desktop parallax wrapper; logo stays stationary) */}
      <div
        ref={bgParallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 will-change-transform"
      >
        {/* Warm Pearl to Royal Ivory base gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_74%_at_50%_42%,#FAF6F2_0%,#F5EFE9_48%,#EDE4DB_100%)]" />

        {/* Very light matte architectural plaster illumination behind logo */}
        <div
          ref={ambientLightRef}
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_39%,rgba(255,252,248,0.88)_0%,rgba(245,239,233,0.45)_34%,rgba(237,228,219,0)_64%)]"
          style={{ opacity: reducedMotion ? 1 : 0 }}
        />

        {/* Soft architectural window sunlight & edge shadows keeping center completely clean */}
        <div className="absolute -left-24 -top-24 h-[68vh] w-[42vw] -rotate-12 bg-[linear-gradient(120deg,rgba(43,28,20,0.048)_0%,rgba(43,28,20,0.015)_45%,transparent_72%)]" />
        <div className="absolute -right-24 bottom-0 h-[56vh] w-[38vw] rotate-12 bg-[linear-gradient(300deg,rgba(43,28,20,0.04)_0%,rgba(43,28,20,0.012)_48%,transparent_74%)]" />
        <div className="absolute right-[10%] top-[-12%] h-[64vh] w-[14vw] rotate-[18deg] bg-[linear-gradient(180deg,rgba(255,250,242,0.55)_0%,rgba(255,250,242,0.12)_55%,transparent_85%)]" />
        <div className="absolute right-[26%] top-[-8%] h-[58vh] w-[6vw] rotate-[18deg] bg-[linear-gradient(180deg,rgba(255,250,242,0.4)_0%,transparent_78%)]" />

        {/* Subtle matte plaster micro-texture & ultra-fine cinematic film grain */}
        <svg className="absolute inset-0 h-full w-full opacity-[0.032]" aria-hidden="true">
          <filter id="mahadev-plaster-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#mahadev-plaster-grain)" />
        </svg>
      </div>

      {/* Phase 5 Soft Royal Ivory Curtain Exit Veil */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 bg-[linear-gradient(180deg,#F5EFE9_0%,#EDE4DB_100%)] opacity-0"
      />

      {/* Minimal Top Bar */}
      <header className="relative z-20 flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#A94B25]" aria-hidden="true" />
          <span className="font-['Manrope',system-ui,sans-serif] text-[10px] font-medium tracking-[0.26em] text-[#96734A] uppercase sm:text-[11px]">
            VADODARA &middot; GUJARAT
          </span>
        </div>

        <button
          type="button"
          onClick={completeSplash}
          className="group inline-flex min-h-9 items-center gap-2 rounded-full border border-[#96734A]/55 bg-transparent px-4 py-1.5 font-['Manrope',system-ui,sans-serif] text-[10px] font-semibold tracking-[0.22em] text-[#2B1C14] uppercase transition-colors duration-300 hover:border-[#C9A46C] hover:bg-[#C9A46C]/15 sm:text-[11px]"
        >
          <span>Skip Intro</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </header>

      {/* Center Stage: Seamless Masked Logo Emblem + Refined Luxury Typography */}
      <main className="relative z-20 flex flex-1 flex-col items-center justify-center px-6 text-center">
        {/* Emblem Container (immediately paintable for fast LCP; subtle settle animation) */}
        <div
          ref={logoWrapRef}
          className="relative flex w-[200px] items-center justify-center sm:w-[260px] md:w-[300px] lg:w-[325px]"
        >
          <img
            ref={logoImgRef}
            src={SPLASH_LOGO}
            srcSet={`${SPLASH_LOGO_SM} 420w, ${SPLASH_LOGO} 640w`}
            sizes="(max-width: 639px) 200px, (max-width: 1023px) 300px, 325px"
            width={325}
            height={325}
            alt={BRAND_NAME}
            fetchPriority="high"
            decoding="sync"
            onLoad={() => setLogoLoaded(true)}
            onError={() => setLogoLoaded(true)}
            draggable={false}
            className="h-auto w-full select-none object-contain drop-shadow-[0_14px_24px_rgba(43,28,20,0.08)]"
          />

          {/* Phase 3: Delicate Metallic Sheen Masked Strictly to the Logo Silhouette */}
          {!reducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{
                maskImage: `url(${SPLASH_LOGO})`,
                WebkitMaskImage: `url(${SPLASH_LOGO})`,
                maskSize: "contain",
                WebkitMaskSize: "contain",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
                maskPosition: "center",
                WebkitMaskPosition: "center",
              }}
            >
              <div
                ref={sheenRef}
                className="h-full w-full bg-[linear-gradient(112deg,transparent_36%,rgba(255,248,230,0.58)_49%,rgba(201,164,108,0.28)_54%,transparent_66%)]"
                style={{ opacity: 0 }}
              />
            </div>
          )}
        </div>

        {/* Staggered Brand Typography */}
        <div className="mt-4 flex flex-col items-center sm:mt-5">
          <h1
            ref={headingRef}
            className="font-['Cormorant_Garamond',Georgia,serif] text-[clamp(32px,5.2vw,60px)] leading-none font-semibold tracking-[0.2em] text-[#2B1C14] uppercase"
            style={{ opacity: reducedMotion ? 1 : 0 }}
          >
            MAHADEV
          </h1>

          <p
            ref={subtitleRef}
            className="mt-2 font-['Cormorant_Garamond',Georgia,serif] text-[clamp(15px,2.2vw,23px)] leading-none font-medium tracking-[0.34em] text-[#96734A] uppercase"
            style={{ opacity: reducedMotion ? 1 : 0 }}
          >
            P.V.C. FURNITURE
          </p>

          <div
            ref={dividerRef}
            aria-hidden="true"
            className="my-3.5 flex items-center gap-3 sm:my-4"
            style={{ opacity: reducedMotion ? 1 : 0 }}
          >
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A46C]/80 sm:w-14" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#A94B25]" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C9A46C]/80 sm:w-14" />
          </div>

          <div
            ref={servicesRef}
            className="flex flex-col items-center gap-1"
            style={{ opacity: reducedMotion ? 1 : 0 }}
          >
            <p className="font-['Manrope',system-ui,sans-serif] text-[clamp(9.5px,1.2vw,11.5px)] font-semibold tracking-[0.24em] text-[#96734A] uppercase">
              KITCHEN POINT &amp; ALUMINIUM FURNITURE
            </p>
            <p className="font-['Manrope',system-ui,sans-serif] text-[clamp(10.5px,1.3vw,12.5px)] font-normal tracking-[0.12em] text-[#96734A]/90">
              Wooden Furniture &amp; All Fabrication Works
            </p>
          </div>

          <p
            ref={taglineRef}
            className="mt-3 font-['Playfair_Display',Georgia,serif] text-[clamp(13px,1.65vw,16.5px)] italic font-normal tracking-[0.04em] text-[#2B1C14]/90 sm:mt-3.5"
            style={{ opacity: reducedMotion ? 1 : 0 }}
          >
            Inspired by Divinity. Crafted with Precision.
          </p>
        </div>
      </main>

      {/* Minimal Bottom Loading Line (NO card, NO background container, 2px champagne gold line) */}
      <footer
        ref={footerRef}
        className="relative z-20 flex flex-col items-center gap-2.5 px-6 pb-8 sm:pb-10"
        style={{ opacity: reducedMotion ? 1 : 0 }}
      >
        <p
          key={SPLASH_CATEGORIES[activeCategoryIdx]}
          style={
            reducedMotion
              ? undefined
              : { animation: "mahadev-label-in 0.45s cubic-bezier(0.22, 1, 0.36, 1)" }
          }
          className="h-4 font-['Manrope',system-ui,sans-serif] text-[10px] font-medium tracking-[0.28em] text-[#96734A] uppercase"
        >
          {SPLASH_CATEGORIES[activeCategoryIdx]}
        </p>

        <div
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Loading showroom"
          className="h-[2px] w-[160px] overflow-hidden bg-[#2B1C14]/12 sm:w-[240px]"
        >
          <div
            className="h-full bg-[#C9A46C] transition-[width] duration-150 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>

        <span className="font-['Manrope',system-ui,sans-serif] text-[10px] font-medium tabular-nums tracking-[0.24em] text-[#96734A]">
          {percent}%
        </span>
      </footer>
    </div>
  );
}
