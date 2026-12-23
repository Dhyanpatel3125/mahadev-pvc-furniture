import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowRight, ArrowUpRight, ChevronDown, Compass, X } from "lucide-react";
import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { BRAND_NAME, whatsappLink } from "@/lib/site";
import { SPLASH_LOGO } from "./SplashScreen";
import { type HotspotData } from "./tourData";
import { checkWebGLSupport } from "./webglQuality";

const Showroom3DScene = lazy(() => import("./Showroom3DScene"));

class WebGLErrorBoundary extends Component<
  { children: ReactNode; onError?: (error: Error) => void },
  { hasError: boolean }
> {
  override state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("[Showroom3D]", error, info);
    this.props.onError?.(error);
  }

  override render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function getSceneIndexForProgress(p: number): number {
  if (p < 0.14) return 0; // Scene 1: Main Road & House
  if (p < 0.22) return 1; // Scene 2: Approach House & Double Door Focus
  if (p < 0.29) return 2; // Scene 3: Open Main Door
  if (p < 0.44) return 3; // Scene 4: Enter Living Room
  if (p < 0.56) return 4; // Scene 5: Turn Right Into Kitchen
  if (p < 0.63) return 5; // Scene 6: Return to Living Room
  if (p < 0.74) return 6; // Scene 7: Move Toward & Climb Staircase
  if (p < 0.82) return 7; // Scene 8: Approach & Open Private Suite Door
  if (p < 0.94) return 8; // Scene 9: Custom Home Interiors Showcase
  return 9; // Scene 10: Final Experience
}

/**
 * Steps 1–3 Continuous 3D Luxury Home Walkthrough:
 * 01. Main Road & House -> 02. Approach Entrance -> 03. Open Main Door ->
 * 04. Enter Living Room -> 05. Turn 90° Right Into Kitchen -> 06. Return to Living Room ->
 * 07. Ascend Oak & Glass Staircase -> 08. Open Private Suite Door ->
 * 09. Custom Home Interiors -> 10. Final Experience.
 */
export function HomeTour() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const scrollProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  const [mounted, setMounted] = useState(false);
  const [use3D, setUse3D] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [activeScene, setActiveScene] = useState(0);
  const [hoveredHotspot, setHoveredHotspot] = useState<HotspotData | null>(null);
  const [activeHotspot, setActiveHotspot] = useState<HotspotData | null>(null);
  const reduceMotion = useReducedMotion();

  const handleSceneReady = useCallback(() => {
    setWebglError(false);
    setSceneReady(true);
  }, []);

  const handleWebGLError = useCallback(() => {
    setWebglError(true);
    setSceneReady(true);
  }, []);

  const handleContextRestored = useCallback(() => {
    setWebglError(false);
  }, []);

  useEffect(() => {
    setMounted(true);
    const supported = checkWebGLSupport();
    setUse3D(supported);
    if (!supported) setSceneReady(true);
    // Hard failsafe so the brand curtain never traps users even on slow networks
    const failsafe = window.setTimeout(() => setSceneReady(true), 6500);
    return () => window.clearTimeout(failsafe);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;
    const onMove = (e: PointerEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (0.5 - e.clientY / window.innerHeight) * 2,
      };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduceMotion]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const isTouchPrimary =
      typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
    const isCompactViewport =
      typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

    const lenis =
      !isTouchPrimary && typeof ResizeObserver !== "undefined"
        ? new Lenis({
            duration: 1.1,
            lerp: 0.085,
            wheelMultiplier: 0.95,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
          })
        : null;
    lenisRef.current = lenis;

    const onTick = (time: number) => {
      lenis?.raf(time * 1000);
    };
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(500, 33);
    }

    const ctx = gsap.context(() => {
      gsap.set(
        [
          ".tour-scene-approach",
          ".tour-scene-open",
          ".tour-scene-living",
          ".tour-scene-kitchen",
          ".tour-scene-return",
          ".tour-scene-staircase",
          ".tour-scene-suite-door",
          ".tour-scene-interiors",
          ".tour-scene-finale",
        ].join(", "),
        { autoAlpha: 0 },
      );

      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.from(".tour-scene-road > *", {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      }

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: isCompactViewport ? "+=380%" : "+=860%",
          pin: true,
          scrub: isTouchPrimary ? 0.5 : 0.72,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            scrollProgressRef.current = p;

            const idx = getSceneIndexForProgress(p);
            setActiveScene((prev) => {
              if (prev !== idx) {
                setActiveHotspot(null);
                setHoveredHotspot(null);
              }
              return prev === idx ? prev : idx;
            });
          },
        },
      });

      scrollTriggerRef.current = tl.scrollTrigger ?? null;

      // 01: Main Road & House (0.00 - 0.14)
      tl.to(".tour-scene-road", { autoAlpha: 0, y: -22, duration: 0.035 }, 0.115)

        // 02: Approach House & Double Door (0.14 - 0.22)
        .fromTo(
          ".tour-scene-approach",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.03 },
          0.145,
        )
        .to(".tour-scene-approach", { autoAlpha: 0, y: -20, duration: 0.025 }, 0.205)

        // 03: Open Main Door (0.22 - 0.29)
        .fromTo(
          ".tour-scene-open",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.025 },
          0.225,
        )
        .to(".tour-scene-open", { autoAlpha: 0, y: -20, duration: 0.025 }, 0.275)

        // 04: Enter Living Room (0.29 - 0.44)
        .fromTo(
          ".tour-scene-living",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.03 },
          0.295,
        )
        .to(".tour-scene-living", { autoAlpha: 0, y: -20, duration: 0.025 }, 0.425)

        // 05: Turn Right Into Kitchen (0.44 - 0.56)
        .fromTo(
          ".tour-scene-kitchen",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.03 },
          0.445,
        )
        .to(".tour-scene-kitchen", { autoAlpha: 0, y: -20, duration: 0.025 }, 0.545)

        // 06: Return to Living Room (0.56 - 0.63)
        .fromTo(
          ".tour-scene-return",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.025 },
          0.565,
        )
        .to(".tour-scene-return", { autoAlpha: 0, y: -20, duration: 0.02 }, 0.615)

        // 07: Move Toward & Ascend Staircase (0.63 - 0.74)
        .fromTo(
          ".tour-scene-staircase",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.03 },
          0.635,
        )
        .to(".tour-scene-staircase", { autoAlpha: 0, y: -20, duration: 0.025 }, 0.725)

        // 08: Approach & Open Private Suite Door (0.74 - 0.82)
        .fromTo(
          ".tour-scene-suite-door",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.025 },
          0.745,
        )
        .to(".tour-scene-suite-door", { autoAlpha: 0, y: -20, duration: 0.025 }, 0.805)

        // 09: Explore Custom Home Interiors (0.82 - 0.94)
        .fromTo(
          ".tour-scene-interiors",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.03 },
          0.825,
        )
        .to(".tour-scene-interiors", { autoAlpha: 0, y: -20, duration: 0.025 }, 0.92)

        // Continuous Scroll Progress Indicator
        .fromTo(".tour-progress-bar", { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)

        // 10: Final Experience (0.94 - 1.00)
        .fromTo(
          ".tour-scene-finale",
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.045 },
          0.945,
        );
    }, el);

    const onOrientationChange = () => {
      window.setTimeout(() => {
        requestAnimationFrame(() => ScrollTrigger.refresh());
      }, 150);
    };
    window.addEventListener("orientationchange", onOrientationChange);

    return () => {
      window.removeEventListener("orientationchange", onOrientationChange);
      ctx.revert();
      scrollTriggerRef.current = null;
      if (lenis) {
        gsap.ticker.remove(onTick);
        lenis.destroy();
      }
      lenisRef.current = null;
    };
  }, []);

  const scrollToProgress = useCallback((progress: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const targetY = st.start + (st.end - st.start) * progress;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.45 });
    } else {
      const state = { y: window.scrollY };
      gsap.to(state, {
        y: targetY,
        duration: 1.35,
        ease: "power2.inOut",
        onUpdate: () => window.scrollTo(0, state.y),
      });
    }
  }, []);

  const displayHotspot = activeHotspot ?? hoveredHotspot;

  return (
    <div className="relative">
      <section
        ref={sectionRef}
        aria-label={`${BRAND_NAME} 3D luxury home walkthrough`}
        className="homepage-hero relative h-svh min-h-[420px] overflow-hidden bg-[#F5EFE9]"
      >
        {/* Direct Real-time Three.js + R3F + Drei 3D House Exterior & Interiors */}
        {mounted && use3D && !webglError && (
          <div className="absolute inset-0 opacity-100">
            <WebGLErrorBoundary onError={handleWebGLError}>
              <Suspense fallback={null}>
                <Showroom3DScene
                  scrollProgressRef={scrollProgressRef}
                  mouseRef={mouseRef}
                  activeScene={activeScene}
                  activeHotspot={displayHotspot}
                  onHoverHotspot={setHoveredHotspot}
                  onSelectHotspot={setActiveHotspot}
                  onReady={handleSceneReady}
                  onContextLost={handleWebGLError}
                  onContextRestored={handleContextRestored}
                />
              </Suspense>
            </WebGLErrorBoundary>
          </div>
        )}

        {/* Seamless Royal Ivory Brand Splash Curtain bridging 3D chunk/shader init (zero blank screen!) */}
        <AnimatePresence>
          {(!mounted || (use3D && !webglError && !sceneReady)) && (
            <motion.div
              key="hero-brand-curtain"
              aria-hidden="true"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_78%_70%_at_50%_42%,#FAF6F2_0%,#F5EFE9_54%,#EDE4DB_100%)] px-6 text-center"
            >
              <style>{`
                @keyframes mahadev-curtain-sweep {
                  0% { transform: translateX(-100%); }
                  100% { transform: translateX(220%); }
                }
              `}</style>
              <motion.img
                src={SPLASH_LOGO}
                alt=""
                initial={reduceMotion ? false : { opacity: 0.6, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="w-[180px] select-none object-contain drop-shadow-[0_14px_24px_rgba(43,28,20,0.08)] sm:w-[230px]"
              />
              <p className="mt-4 font-['Cormorant_Garamond',Georgia,serif] text-2xl font-semibold tracking-[0.2em] text-[#2B1C14] uppercase sm:text-3xl">
                MAHADEV
              </p>
              <p className="mt-1 font-['Cormorant_Garamond',Georgia,serif] text-xs font-medium tracking-[0.32em] text-[#96734A] uppercase sm:text-sm">
                P.V.C. FURNITURE
              </p>
              <div className="mt-6 h-[2px] w-[180px] overflow-hidden rounded-full bg-[#2B1C14]/12 sm:w-[220px]">
                <div
                  style={
                    reduceMotion
                      ? { width: "100%" }
                      : {
                          width: "46%",
                          animation: "mahadev-curtain-sweep 1.25s ease-in-out infinite",
                        }
                  }
                  className="h-full rounded-full bg-gradient-to-r from-transparent via-[#C9A46C] to-transparent"
                />
              </div>
              <p className="mt-3 font-['Manrope',system-ui,sans-serif] text-[10px] font-medium tracking-[0.26em] text-[#96734A] uppercase">
                Preparing 3D Showroom
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimal warm-ivory message shown ONLY if WebGL fails or is unsupported */}
        {mounted && (!use3D || webglError) && (
          <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_78%_70%_at_50%_40%,#F5EFE9_0%,#EDE4DB_65%,#DFD2C0_100%)] px-6 text-center">
            <p className="max-w-md font-sans text-xs tracking-[0.2em] text-[#96734A] uppercase">
              3D showroom requires WebGL. Please refresh or enable hardware acceleration.
            </p>
          </div>
        )}

        {/* Subtle Top Atmospheric Veil (keeps blue sky, sun, clouds & mountains vibrant) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-[#FFFFFF]/28 to-transparent"
        />

        {/* Soft Bottom Atmospheric Contrast Scrim (keeps sunlit house bright & vivid) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#292724]/66 via-[#292724]/12 to-transparent"
        />

        {/* ================= SCENE 1: MAIN ROAD & HOUSE ================= */}
        <div className="tour-scene-road pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto flex max-w-5xl flex-col items-center px-5 pb-8 text-center text-[#F7F4EF] sm:px-6 sm:pb-16">
          <p className="inline-flex items-center gap-2 font-sans text-[10px] font-medium tracking-[0.34em] text-[#D8C7B1] uppercase sm:text-[11px] sm:tracking-[0.38em]">
            <Compass className="h-3.5 w-3.5 text-[#C5A46D]" />
            <span>{BRAND_NAME}</span>
          </p>
          <h1 className="mt-3 font-display text-[2rem] leading-[1.08] sm:mt-4 sm:text-6xl md:text-7xl">
            Where Luxury Meets Living
          </h1>
          <p className="mt-3 max-w-xl font-sans text-sm text-[#F7F4EF]/90 sm:mt-4 sm:text-lg">
            Experience the art of beautifully designed spaces.
          </p>
          <div className="pointer-events-auto mt-5 flex flex-wrap justify-center gap-4 sm:mt-7">
            <button
              type="button"
              onClick={() => scrollToProgress(0.34)}
              className="inline-flex min-h-11 items-center gap-2.5 bg-[#F7F4EF] px-7 py-3 font-sans text-xs font-medium tracking-[0.22em] text-[#292724] uppercase transition-colors hover:bg-[#C5A46D] hover:text-[#292724] sm:px-8 sm:py-3.5"
            >
              <span>Explore</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <motion.div
            animate={reduceMotion ? { y: 0 } : { y: [0, 6, 0] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
            className="mt-4 flex flex-col items-center gap-1 sm:mt-6 sm:gap-1.5"
          >
            <span className="font-sans text-[10px] tracking-[0.34em] text-[#D8C7B1]/85 uppercase">
              Scroll to explore
            </span>
            <ChevronDown className="h-4 w-4 text-[#C5A46D]" />
          </motion.div>
        </div>

        {/* ================= SCENE 2: APPROACH HOUSE & DOOR ================= */}
        <div className="tour-scene-approach pointer-events-none invisible absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-t from-[#1E140E]/78 via-[#1E140E]/38 to-transparent px-5 pt-28 pb-10 text-center text-[#F7F4EF] sm:px-6 sm:pt-36 sm:pb-20">
          <p className="font-sans text-[11px] font-medium tracking-[0.3em] text-[#E4C282] uppercase drop-shadow-sm sm:text-xs sm:tracking-[0.34em]">
            02 — ARCHITECTURAL ENTRANCE
          </p>
          <h2 className="mt-2.5 max-w-4xl font-display text-[1.95rem] leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)] sm:mt-3 sm:text-6xl md:text-7xl">
            Crafted Timber, Brass &amp; Stone.
          </h2>
          <p className="mt-3 max-w-xl font-sans text-sm text-[#F2E6D4] drop-shadow-sm sm:mt-4 sm:text-base md:text-lg">
            Approaching the monumental wooden double entrance doors, warm stone portico, and brushed
            champagne brass hardware.
          </p>
        </div>

        {/* ================= SCENE 3: OPEN MAIN DOOR ================= */}
        <div className="tour-scene-open pointer-events-none invisible absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-t from-[#1E140E]/82 via-[#1E140E]/42 to-transparent px-5 pt-28 pb-10 text-center text-[#F7F4EF] sm:px-6 sm:pt-36 sm:pb-20">
          <p className="font-sans text-[11px] font-medium tracking-[0.3em] text-[#E4C282] uppercase drop-shadow-sm sm:text-xs sm:tracking-[0.34em]">
            03 — ENTERING THE RESIDENCE
          </p>
          <h2 className="mt-2.5 max-w-4xl font-display text-[1.95rem] leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)] sm:mt-3 sm:text-6xl md:text-7xl">
            Stepping Into Quiet Luxury.
          </h2>
          <p className="mt-3 max-w-xl font-sans text-sm text-[#F2E6D4] drop-shadow-sm sm:mt-4 sm:text-base md:text-lg">
            Both solid wood panels swing inward, opening into the sunlit travertine foyer.
          </p>
        </div>

        {/* ================= SCENE 4: LIVING ROOM ================= */}
        <div className="tour-scene-living pointer-events-none invisible absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-t from-[#1E140E]/82 via-[#1E140E]/42 to-transparent px-5 pt-28 pb-10 text-center text-[#F7F4EF] sm:px-6 sm:pt-36 sm:pb-20">
          <p className="font-sans text-[11px] font-medium tracking-[0.3em] text-[#E4C282] uppercase drop-shadow-sm sm:text-xs sm:tracking-[0.34em]">
            04 — LUXURY LIVING ROOM
          </p>
          <h2 className="mt-2.5 max-w-4xl font-display text-[1.95rem] leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)] sm:mt-3 sm:text-6xl md:text-7xl">
            Designed for Living.
          </h2>
          <p className="mt-3 max-w-2xl font-sans text-sm text-[#F2E6D4] drop-shadow-sm sm:mt-4 sm:text-base md:text-lg">
            Cream bouclé sofa, sculpted designer chairs, marble coffee table, fluted walnut TV wall,
            and floor-to-ceiling courtyard windows.
          </p>
        </div>

        {/* ================= SCENE 5: TURN RIGHT INTO KITCHEN ================= */}
        <div className="tour-scene-kitchen pointer-events-none invisible absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-t from-[#1E140E]/82 via-[#1E140E]/42 to-transparent px-5 pt-28 pb-10 text-center text-[#F7F4EF] sm:px-6 sm:pt-36 sm:pb-20">
          <p className="font-sans text-[11px] font-medium tracking-[0.3em] text-[#E4C282] uppercase drop-shadow-sm sm:text-xs sm:tracking-[0.34em]">
            05 — MODULAR KITCHEN
          </p>
          <h2 className="mt-2.5 max-w-4xl font-display text-[1.95rem] leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)] sm:mt-3 sm:text-6xl md:text-7xl">
            The Heart of Every Home.
          </h2>
          <p className="mt-3 max-w-2xl font-sans text-sm text-[#F2E6D4] drop-shadow-sm sm:mt-4 sm:text-base md:text-lg">
            Beige and fluted walnut cabinetry, built-in appliances, marble waterfall island, wooden
            bar stools, and warm under-cabinet illumination.
          </p>
          <Link
            to="/collections/$category"
            params={{ category: "kitchen-furniture" }}
            className="pointer-events-auto mt-4 inline-flex min-h-10 items-center gap-2 border-b border-[#E4C282]/75 pb-1 font-sans text-xs font-medium tracking-[0.2em] text-[#F7F4EF] uppercase hover:border-[#C5A46D] hover:text-[#E4C282] sm:mt-5"
          >
            <span>Explore Kitchen Furniture</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* ================= SCENE 6: RETURN TO LIVING ROOM ================= */}
        <div className="tour-scene-return pointer-events-none invisible absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-t from-[#1E140E]/82 via-[#1E140E]/42 to-transparent px-5 pt-28 pb-10 text-center text-[#F7F4EF] sm:px-6 sm:pt-36 sm:pb-20">
          <p className="font-sans text-[11px] font-medium tracking-[0.3em] text-[#E4C282] uppercase drop-shadow-sm sm:text-xs sm:tracking-[0.34em]">
            06 — RETURNING TO LIVING ROOM
          </p>
          <h2 className="mt-2.5 max-w-4xl font-display text-[1.95rem] leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)] sm:mt-3 sm:text-6xl">
            Seamless Architectural Flow.
          </h2>
          <p className="mt-3 max-w-xl font-sans text-sm text-[#F2E6D4] drop-shadow-sm sm:mt-4 sm:text-base md:text-lg">
            Exiting back through the kitchen entrance into the living hall toward the oak staircase.
          </p>
        </div>

        {/* ================= SCENE 7: MOVE TOWARD & CLIMB STAIRCASE ================= */}
        <div className="tour-scene-staircase pointer-events-none invisible absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-t from-[#1E140E]/82 via-[#1E140E]/42 to-transparent px-5 pt-28 pb-10 text-center text-[#F7F4EF] sm:px-6 sm:pt-36 sm:pb-20">
          <p className="font-sans text-[11px] font-medium tracking-[0.3em] text-[#E4C282] uppercase drop-shadow-sm sm:text-xs sm:tracking-[0.34em]">
            07 — ARCHITECTURAL STAIRCASE
          </p>
          <h2 className="mt-2.5 max-w-4xl font-display text-[1.95rem] leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)] sm:mt-3 sm:text-6xl md:text-7xl">
            Ascending in Natural Oak &amp; Glass.
          </h2>
          <p className="mt-3 max-w-2xl font-sans text-sm text-[#F2E6D4] drop-shadow-sm sm:mt-4 sm:text-base md:text-lg">
            Natural oak wooden treads, transparent glass balustrades, and matte black metal
            handrails rising toward the private upper floor.
          </p>
        </div>

        {/* ================= SCENE 8: APPROACH & OPEN SUITE DOOR ================= */}
        <div className="tour-scene-suite-door pointer-events-none invisible absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-t from-[#1E140E]/82 via-[#1E140E]/42 to-transparent px-5 pt-28 pb-10 text-center text-[#F7F4EF] sm:px-6 sm:pt-36 sm:pb-20">
          <p className="font-sans text-[11px] font-medium tracking-[0.3em] text-[#E4C282] uppercase drop-shadow-sm sm:text-xs sm:tracking-[0.34em]">
            08 — PRIVATE SUITE ENTRANCE
          </p>
          <h2 className="mt-2.5 max-w-4xl font-display text-[1.95rem] leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)] sm:mt-3 sm:text-6xl md:text-7xl">
            Stepping Into Custom Interiors.
          </h2>
          <p className="mt-3 max-w-xl font-sans text-sm text-[#F2E6D4] drop-shadow-sm sm:mt-4 sm:text-base md:text-lg">
            The solid fluted walnut suite door pivots inward, welcoming you into the calm upper
            interior showcase.
          </p>
        </div>

        {/* ================= SCENE 9: CUSTOM HOME INTERIORS ================= */}
        <div className="tour-scene-interiors pointer-events-none invisible absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-t from-[#1E140E]/82 via-[#1E140E]/42 to-transparent px-5 pt-28 pb-10 text-center text-[#F7F4EF] sm:px-6 sm:pt-36 sm:pb-20">
          <p className="font-sans text-[11px] font-medium tracking-[0.3em] text-[#E4C282] uppercase drop-shadow-sm sm:text-xs sm:tracking-[0.34em]">
            09 — CUSTOM HOME INTERIORS
          </p>
          <h2 className="mt-2.5 max-w-4xl font-display text-[1.95rem] leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)] sm:mt-3 sm:text-6xl md:text-7xl">
            Serene Architectural Craft.
          </h2>
          <p className="mt-3 max-w-2xl font-sans text-sm text-[#F2E6D4] drop-shadow-sm sm:mt-4 sm:text-base md:text-lg">
            Fluted walnut wardrobes, custom wall paneling, designer lounge seating, dressing
            console, and warm chandelier glow.
          </p>
          <Link
            to="/collections/$category"
            params={{ category: "home-interiors" }}
            className="pointer-events-auto mt-4 inline-flex min-h-10 items-center gap-2 border-b border-[#E4C282]/75 pb-1 font-sans text-xs font-medium tracking-[0.2em] text-[#F7F4EF] uppercase hover:border-[#C5A46D] hover:text-[#E4C282] sm:mt-5"
          >
            <span>Explore Home Interiors</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* ================= SCENE 10: FINAL EXPERIENCE ================= */}
        <div className="tour-scene-finale pointer-events-none invisible absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-t from-[#1E140E]/82 via-[#1E140E]/42 to-transparent px-5 pt-28 pb-10 text-center text-[#F7F4EF] sm:px-6 sm:pt-36 sm:pb-20">
          <p className="font-sans text-[11px] font-medium tracking-[0.38em] text-[#E4C282] uppercase drop-shadow-sm">
            {BRAND_NAME}
          </p>
          <h2 className="mt-3 max-w-5xl font-display text-[1.95rem] leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)] sm:mt-4 sm:text-6xl md:text-7xl">
            Designed for Comfort.
            <span className="mt-1 block italic text-[#EBDCC4]">Crafted for Living.</span>
          </h2>
          <p className="mt-3 max-w-xl font-sans text-sm text-[#F7F4EF]/90 sm:mt-4 sm:text-base md:text-lg">
            Discover furniture that transforms your home.
          </p>
          <div className="pointer-events-auto mt-5 flex flex-wrap justify-center gap-3 sm:mt-7 sm:gap-4">
            <Link
              to="/collections"
              className="inline-flex min-h-11 items-center gap-2.5 bg-[#F7F4EF] px-6 py-3 font-sans text-xs font-medium tracking-[0.22em] text-[#292724] uppercase transition-colors hover:bg-[#C5A46D] sm:px-8 sm:py-3.5"
            >
              <span>EXPLORE COLLECTION</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center gap-2 border border-[#F7F4EF]/70 bg-[#292724]/50 px-6 py-3 font-sans text-xs font-medium tracking-[0.22em] text-[#F7F4EF] uppercase backdrop-blur-sm transition-colors hover:bg-[#F7F4EF] hover:text-[#292724] sm:px-8 sm:py-3.5"
            >
              <span>CONTACT US</span>
            </Link>
          </div>
          <div className="mt-6 flex flex-col items-center gap-1 text-[#F7F4EF]/80 sm:mt-8">
            <span className="font-nav text-[10px] font-semibold tracking-[0.28em] uppercase">
              Scroll to Open Showroom Pages
            </span>
            <ChevronDown className="h-4 w-4 animate-bounce text-[#C5A46D] [animation-duration:2.2s]" />
          </div>
        </div>

        {/* Hover / Click Furniture Hotspot Card (Displays Name, Description & Explore Action) */}
        <AnimatePresence>
          {displayHotspot && (
            <motion.div
              key={displayHotspot.id}
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className="pointer-events-auto absolute right-4 bottom-36 left-4 z-40 max-h-[44svh] overflow-y-auto rounded-2xl border border-[#C5A46D]/50 bg-[#F7F4EF]/95 p-4 text-[#292724] shadow-2xl backdrop-blur-md sm:right-auto sm:bottom-10 sm:left-6 sm:w-full sm:max-w-sm"
            >
              <div className="flex items-start gap-3.5">
                <img
                  src={displayHotspot.img}
                  alt={displayHotspot.title}
                  className="h-20 w-20 shrink-0 rounded-xl bg-[#D8C7B1] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-sans text-[10px] font-medium tracking-[0.22em] text-[#2F4E37] uppercase">
                    {displayHotspot.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg leading-snug">{displayHotspot.title}</h3>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-[#5C5349]">
                    {displayHotspot.description}
                  </p>
                </div>
                {activeHotspot && (
                  <button
                    type="button"
                    onClick={() => setActiveHotspot(null)}
                    aria-label="Close furniture hotspot"
                    className="rounded-full p-1 text-[#292724]/60 hover:bg-[#D8C7B1]/50 hover:text-[#292724]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="mt-3.5 flex items-center gap-3 border-t border-[#D8C7B1] pt-3">
                <Link
                  to="/collections/$category"
                  params={{ category: displayHotspot.categorySlug }}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#2F4E37] py-2 font-sans text-[11px] font-medium tracking-[0.16em] text-[#FFFFFF] uppercase hover:bg-[#233B29]"
                >
                  <span>View Collection</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={whatsappLink(displayHotspot.title)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-[#2F4E37] py-2 font-sans text-[11px] font-medium tracking-[0.14em] text-[#2F4E37] uppercase hover:bg-[#2F4E37] hover:text-[#FFFFFF]"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Scroll Progress Indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-1 bg-[#F7F4EF]/15"
        >
          <div className="tour-progress-bar h-full w-full origin-left scale-x-0 bg-[#C5A46D]" />
        </div>
      </section>
    </div>
  );
}
