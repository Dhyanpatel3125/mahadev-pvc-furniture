import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { BRAND_LOGO, BRAND_NAME, TAGLINE_PRIMARY, TAGLINE_SECONDARY } from "@/lib/site";

export const SPLASH_SEEN_KEY = "mahadev_pvc_splash_v2";

export const SPLASH_CATEGORIES = [
  "BEDROOM",
  "KITCHEN",
  "OFFICE",
  "TABLE",
  "CHAIR",
  "HOME INTERIOR",
] as const;

const SPLASH_DURATION_SEC = 4.9;
const REDUCED_MOTION_DURATION_MS = 2200;
const MAX_FAILSAFE_MS = 7000;

// Subtle golden dust particles echoing the warm backlighting inside the logo's modular kitchen
const GOLD_PARTICLES = [
  { left: "14%", top: "24%", size: 4, delay: "0s", dur: "4.6s" },
  { left: "22%", top: "68%", size: 3, delay: "0.7s", dur: "5.2s" },
  { left: "31%", top: "18%", size: 5, delay: "1.1s", dur: "4.8s" },
  { left: "41%", top: "74%", size: 3, delay: "0.3s", dur: "5.6s" },
  { left: "58%", top: "14%", size: 4, delay: "1.5s", dur: "4.4s" },
  { left: "69%", top: "70%", size: 5, delay: "0.9s", dur: "5.0s" },
  { left: "78%", top: "28%", size: 3, delay: "0.4s", dur: "4.9s" },
  { left: "86%", top: "58%", size: 4, delay: "1.2s", dur: "5.4s" },
  { left: "26%", top: "44%", size: 2.5, delay: "1.8s", dur: "4.2s" },
  { left: "74%", top: "42%", size: 2.5, delay: "0.6s", dur: "4.7s" },
] as const;

export interface SplashScreenProps {
  /** Force render for testing / previewing regardless of sessionStorage. */
  forceShow?: boolean;
  onFinished?: () => void;
}

/**
 * Logo-matched cinematic entry splash screen inspired by Mahadev P.V.C. Furniture's
 * signature warm ivory, brushed gold, espresso walnut & subtle crimson emblem:
 * 1. Golden SVG architectural roofline, fluted slats, crescent halo & base wave draw in
 * 2. The 4K logo blooms seamlessly out of the linework with a diagonal gold sheen
 * 3. Brand title, tagline, and 6 signature categories animate in with a golden 0–100% bar
 * 4. Soft warm-ivory glow fades cleanly into the homepage 3D showroom (zero WebGL overhead)
 */
export function SplashScreen({ forceShow = false, onFinished }: SplashScreenProps) {
  const [dismissed, setDismissed] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [percent, setPercent] = useState(0);
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(-1);
  const [reducedMotion, setReducedMotion] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const roofLeftRef = useRef<SVGPathElement>(null);
  const roofRightRef = useRef<SVGPathElement>(null);
  const baseWaveRef = useRef<SVGPathElement>(null);
  const crescentArcRef = useRef<SVGPathElement>(null);
  const slatRefs = useRef<(SVGLineElement | null)[]>([]);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const titleGroupRef = useRef<HTMLDivElement>(null);
  const exitVeilRef = useRef<HTMLDivElement>(null);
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
    }, 520);
  }, []);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  // Client setup: check session flag and reduced motion preference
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

    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, [forceShow]);

  // Lock document scroll while splash screen is visible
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

  // StrictMode-safe GSAP master choreography matching the logo geometry + hard 7s failsafe
  useEffect(() => {
    if (dismissed || typeof window === "undefined") return;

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
      setActiveCategoryIdx(SPLASH_CATEGORIES.length - 1);
      const timer = window.setTimeout(() => {
        completeSplash();
      }, REDUCED_MOTION_DURATION_MS);
      return () => window.clearTimeout(timer);
    }

    const prepPath = (path: SVGPathElement | null) => {
      if (!path) return null;
      const len = typeof path.getTotalLength === "function" ? path.getTotalLength() : 600;
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
      return len;
    };

    const ctx = gsap.context(() => {
      const tracker = { progress: 0 };

      prepPath(baseWaveRef.current);
      prepPath(roofLeftRef.current);
      prepPath(roofRightRef.current);
      prepPath(crescentArcRef.current);

      slatRefs.current.forEach((line) => {
        if (!line) return;
        gsap.set(line, { scaleY: 0, transformOrigin: "bottom center", opacity: 0.9 });
      });

      const master = gsap.timeline({
        onComplete: () => completeSplash(),
      });

      // Continuous 0–100% tracker & sequential category highlights
      master.to(
        tracker,
        {
          progress: 1,
          duration: SPLASH_DURATION_SEC,
          ease: "none",
          onUpdate: () => {
            const p = tracker.progress;
            const loadPct = Math.min(100, Math.round(Math.max(0, (p - 0.06) / 0.78) * 100));
            setPercent(loadPct);

            if (p >= 0.24) {
              const catP = Math.max(0, Math.min(0.999, (p - 0.24) / 0.56));
              setActiveCategoryIdx(Math.floor(catP * SPLASH_CATEGORIES.length));
            }
          },
        },
        0,
      );

      // Act 1: Draw the golden curved base wave, pitched roof, fluted slats & crescent halo
      if (baseWaveRef.current) {
        master.to(
          baseWaveRef.current,
          { strokeDashoffset: 0, duration: 1.05, ease: "power2.inOut" },
          0.08,
        );
      }
      if (roofLeftRef.current) {
        master.to(
          roofLeftRef.current,
          { strokeDashoffset: 0, duration: 0.82, ease: "power2.out" },
          0.25,
        );
      }
      if (roofRightRef.current) {
        master.to(
          roofRightRef.current,
          { strokeDashoffset: 0, duration: 0.72, ease: "power2.out" },
          0.52,
        );
      }
      const validSlats = slatRefs.current.filter((el): el is SVGLineElement => el !== null);
      if (validSlats.length > 0) {
        master.to(
          validSlats,
          { scaleY: 1, duration: 0.48, stagger: 0.08, ease: "power3.out" },
          0.62,
        );
      }
      if (crescentArcRef.current) {
        master.to(
          crescentArcRef.current,
          { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" },
          0.7,
        );
      }

      // Act 2: Warm backlight halo & seamless 4K logo bloom + brushed gold sheen sweep
      if (glowRef.current) {
        master.fromTo(
          glowRef.current,
          { opacity: 0, scale: 0.72 },
          { opacity: 1, scale: 1.08, duration: 1.1, ease: "power2.out" },
          0.75,
        );
      }
      if (logoWrapRef.current) {
        master.fromTo(
          logoWrapRef.current,
          { opacity: 0, scale: 0.88, y: 12 },
          { opacity: 1, scale: 1, y: 0, duration: 1.05, ease: "power3.out" },
          0.95,
        );
        // Subtle living float once revealed
        master.to(
          logoWrapRef.current,
          { y: -6, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: 1 },
          2.0,
        );
      }
      if (sheenRef.current) {
        master.fromTo(
          sheenRef.current,
          { xPercent: -135, opacity: 0 },
          { xPercent: 145, opacity: 0.85, duration: 1.25, ease: "power2.inOut" },
          1.45,
        );
      }

      // Act 3: Brand wordmark & tagline rise cleanly below the emblem
      if (titleGroupRef.current) {
        master.fromTo(
          titleGroupRef.current.children,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.12, ease: "power3.out" },
          1.35,
        );
      }

      // Soften the stroke guide once the real 4K logo fully commands the frame
      const guidePaths = [
        baseWaveRef.current,
        roofLeftRef.current,
        roofRightRef.current,
        crescentArcRef.current,
        ...validSlats,
      ].filter(Boolean);
      if (guidePaths.length > 0) {
        master.to(guidePaths, { opacity: 0.18, duration: 0.8, ease: "power2.out" }, 1.85);
      }

      // Act 4: Warm ivory radiance veil dissolves seamlessly into the homepage 3D showroom
      if (exitVeilRef.current) {
        master.fromTo(
          exitVeilRef.current,
          { opacity: 0 },
          { opacity: 0.92, duration: 0.62, ease: "power2.in" },
          SPLASH_DURATION_SEC - 0.68,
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
      aria-label={`${BRAND_NAME} Animated Brand Introduction`}
      className={`fixed inset-0 z-[9999] flex flex-col justify-between overflow-hidden bg-[#FBF8F3] text-[#2A1A10] transition-opacity duration-500 ease-out ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Inline keyframes for soft floating gold motes echoing kitchen backlighting */}
      <style>{`
        @keyframes mahadev-mote {
          0%, 100% { transform: translateY(0px) scale(0.85); opacity: 0.25; }
          50% { transform: translateY(-22px) scale(1.25); opacity: 0.85; }
        }
        @keyframes mahadev-halo {
          0%, 100% { transform: scale(1); opacity: 0.65; }
          50% { transform: scale(1.09); opacity: 0.95; }
        }
      `}</style>

      {/* Warm Ivory Studio Backdrop with soft espresso vignette edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_72%_at_50%_44%,#FFFDF9_0%,#F6EFE5_56%,#E8DAC6_100%)]"
      />

      {/* Delicate Double Architectural Border echoing walnut & brushed gold frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-3xl border border-[#C89A3D]/25 sm:inset-5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[20px] border border-[#2A1A10]/8 sm:inset-6"
      />

      {/* Subtle Floating Golden Dust Motes */}
      {!reducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {GOLD_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animation: `mahadev-mote ${p.dur} ease-in-out ${p.delay} infinite`,
              }}
              className="absolute rounded-full bg-gradient-to-br from-[#F2D98D] to-[#C89A3D] shadow-[0_0_10px_rgba(200,154,61,0.55)]"
            />
          ))}
        </div>
      )}

      {/* Act 4 Warm Ivory Transition Veil */}
      <div
        ref={exitVeilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 bg-[radial-gradient(circle_at_50%_46%,#FFFDF9_0%,#F6EFE5_62%,rgba(232,200,114,0.45)_100%)] opacity-0"
      />

      {/* Top Bar: Subtle Accent + Skip Intro */}
      <div className="relative z-20 flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
        <div className="hidden items-center gap-2 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B53F25]" />
          <span className="font-nav text-[10px] font-semibold tracking-[0.28em] text-[#6B4935] uppercase">
            Vadodara • Gujarat
          </span>
        </div>

        <button
          type="button"
          onClick={completeSplash}
          className="ml-auto inline-flex min-h-10 items-center gap-2 rounded-full border border-[#C89A3D]/60 bg-[#FFFDF9]/85 px-4 py-2 font-nav text-[11px] font-semibold tracking-[0.2em] text-[#2A1A10] uppercase shadow-xs backdrop-blur-md transition-colors hover:border-[#2A1A10] hover:bg-[#2A1A10] hover:text-[#FAF6F0]"
        >
          <span>Skip Intro</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Center Stage: Animated Golden Logo Silhouette + Seamless 4K Logo Reveal */}
      <div className="relative z-20 flex flex-1 flex-col items-center justify-center px-5 text-center">
        <div className="relative flex h-[250px] w-[250px] items-center justify-center sm:h-[330px] sm:w-[330px] md:h-[370px] md:w-[370px]">
          {/* Warm Pulsing Gold Backlight Halo (echoing LED glow inside logo kitchen) */}
          <div
            ref={glowRef}
            aria-hidden="true"
            style={
              reducedMotion ? undefined : { animation: "mahadev-halo 3.4s ease-in-out infinite" }
            }
            className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(232,200,114,0.48)_0%,rgba(200,154,61,0.16)_46%,transparent_72%)] blur-xl"
          />

          {/* Custom SVG Architectural Linework Tracing the Logo's Roof, Slats, Crescent & Wave */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 400"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="mahadevGoldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9A6E24" />
                <stop offset="48%" stopColor="#E8C872" />
                <stop offset="100%" stopColor="#6B4935" />
              </linearGradient>
            </defs>

            {/* Sweeping Golden Base Wave */}
            <path
              ref={baseWaveRef}
              d="M 48 310 Q 175 388 358 286"
              stroke="url(#mahadevGoldStroke)"
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity={reducedMotion ? 0.18 : 0}
            />

            {/* Left Sweeping Golden Roofline */}
            <path
              ref={roofLeftRef}
              d="M 52 204 Q 76 146 184 96"
              stroke="url(#mahadevGoldStroke)"
              strokeWidth="4"
              strokeLinecap="round"
              opacity={reducedMotion ? 0.18 : 0}
            />

            {/* Right Architectural Walnut-Gold Rafter */}
            <path
              ref={roofRightRef}
              d="M 218 118 L 352 214"
              stroke="#4B2E1B"
              strokeWidth="4"
              strokeLinecap="round"
              opacity={reducedMotion ? 0.18 : 0}
            />

            {/* Vertical Fluted Partition Slats (right side of logo) */}
            {[286, 299, 312, 325].map((xPos, idx) => (
              <line
                key={xPos}
                ref={(el) => {
                  slatRefs.current[idx] = el;
                }}
                x1={xPos}
                y1={286}
                x2={xPos}
                y2={198 + idx * 5}
                stroke="url(#mahadevGoldStroke)"
                strokeWidth="3"
                strokeLinecap="round"
                opacity={reducedMotion ? 0.18 : 0}
              />
            ))}

            {/* Sacred Golden Crescent Halo behind Mahadev Crown */}
            <path
              ref={crescentArcRef}
              d="M 232 22 A 76 76 0 1 1 174 134"
              stroke="url(#mahadevGoldStroke)"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity={reducedMotion ? 0.18 : 0}
            />
          </svg>

          {/* Actual 4K Brand Logo blended seamlessly into the warm ivory canvas */}
          <div
            ref={logoWrapRef}
            className="relative flex h-full w-full items-center justify-center overflow-hidden"
            style={{
              opacity: reducedMotion ? 1 : 0,
              maskImage: "radial-gradient(circle, black 78%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(circle, black 78%, transparent 100%)",
            }}
          >
            <img
              src={BRAND_LOGO}
              alt={BRAND_NAME}
              className="h-full w-full object-contain mix-blend-multiply drop-shadow-[0_18px_28px_rgba(42,26,16,0.12)]"
            />
            {!reducedMotion && (
              <div
                ref={sheenRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_28%,rgba(255,246,214,0.72)_50%,transparent_72%)]"
              />
            )}
          </div>
        </div>

        {/* Brand Wordmark & Dual Taglines Matching Logo Espresso + Gold Palette */}
        <div ref={titleGroupRef} className="mt-3 flex flex-col items-center sm:mt-4">
          <h1
            className="font-display text-2xl font-semibold tracking-[0.09em] text-[#2A1A10] sm:text-4xl md:text-5xl"
            style={{ opacity: reducedMotion ? 1 : 0 }}
          >
            {BRAND_NAME}
          </h1>

          <div
            className="mt-2.5 flex items-center gap-3"
            style={{ opacity: reducedMotion ? 1 : 0 }}
          >
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C89A3D] sm:w-14" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#B53F25]" />
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C89A3D] sm:w-14" />
          </div>

          <p
            className="mt-2.5 font-nav text-[11px] font-semibold tracking-[0.3em] text-[#8F6521] uppercase sm:text-xs"
            style={{ opacity: reducedMotion ? 1 : 0 }}
          >
            {TAGLINE_PRIMARY}
          </p>
          <p
            className="mt-1 hidden font-nav text-[10px] font-medium tracking-[0.22em] text-[#5C4636]/80 uppercase sm:block"
            style={{ opacity: reducedMotion ? 1 : 0 }}
          >
            {TAGLINE_SECONDARY}
          </p>
        </div>
      </div>

      {/* Bottom Brushed-Gold Progress Bar & Signature Categories */}
      <div className="relative z-20 mx-auto w-full max-w-2xl px-6 pb-7 sm:px-8 sm:pb-10">
        <div className="rounded-2xl border border-[#C89A3D]/35 bg-[#FFFDF9]/82 px-5 py-4 shadow-[0_18px_45px_-22px_rgba(42,26,16,0.22)] backdrop-blur-md sm:px-6 sm:py-5">
          <div className="flex items-center justify-between gap-4">
            <p className="font-nav text-[10px] font-semibold tracking-[0.28em] text-[#8F6521] uppercase sm:text-[11px]">
              CRAFTING YOUR DREAM SPACES
            </p>
            <span className="font-nav text-sm font-semibold tabular-nums text-[#2A1A10]">
              {percent}%
            </span>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#2A1A10]/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#4B2E1B] via-[#C89A3D] to-[#E8C872] transition-[width] duration-150 ease-out"
              style={{ width: `${percent}%` }}
            />
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-center font-nav text-[9px] tracking-[0.2em] uppercase sm:justify-between sm:text-[10px]">
            {SPLASH_CATEGORIES.map((label, idx) => {
              const isHighlighted = idx <= activeCategoryIdx;
              return (
                <span
                  key={label}
                  className={`transition-colors duration-300 ${
                    isHighlighted ? "font-semibold text-[#8F6521]" : "text-[#5C4636]/45"
                  }`}
                >
                  {label}
                  {idx < SPLASH_CATEGORIES.length - 1 && (
                    <span className="ml-2 hidden text-[#C89A3D]/45 sm:inline">|</span>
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
