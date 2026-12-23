import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BRAND_NAME } from "@/lib/site";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const FLOW_CHAPTERS = [
  { id: "about", num: "01", label: "About" },
  { id: "services", num: "02", label: "Services" },
  { id: "collections", num: "03", label: "Collections" },
  { id: "featured", num: "04", label: "Featured" },
  { id: "craftsmanship", num: "05", label: "Craft" },
  { id: "gallery", num: "06", label: "Gallery" },
  { id: "why-choose-us", num: "07", label: "Standard" },
  { id: "faq", num: "08", label: "FAQ" },
  { id: "showroom", num: "09", label: "Contact" },
] as const;

/**
 * Minimal top champagne-gold reading progress filament + right-edge chapter flow rail.
 * Both remain hidden during the original 3D entrance animation and activate strictly
 * after the visitor scrolls into the post-3D showroom pages.
 */
function ShowroomSideFlowRail({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>("about");
  const topBarRef = useRef<HTMLDivElement>(null);
  const railBarRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let rafId: number | null = null;
    const applyProgress = (p: number) => {
      progressRef.current = p;
      if (topBarRef.current) topBarRef.current.style.transform = `scaleX(${p})`;
      if (railBarRef.current) railBarRef.current.style.transform = `scaleY(${p})`;
    };

    const update = () => {
      rafId = null;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const entered = rect.top < vh * 0.65;
      setVisible((prev) => (prev === entered ? prev : entered));

      if (!entered) return;
      const total = Math.max(1, el.offsetHeight - vh * 0.7);
      const passed = Math.max(0, Math.min(total, vh * 0.35 - rect.top));
      applyProgress(passed / total);

      let current: string = FLOW_CHAPTERS[0].id;
      for (const ch of FLOW_CHAPTERS) {
        const node = document.getElementById(ch.id);
        if (!node) continue;
        if (node.getBoundingClientRect().top <= vh * 0.45) {
          current = ch.id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [containerRef]);

  const scrollToChapter = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Minimal post-3D scroll progress filament along the viewport top (GPU ref, 0 React re-renders) */}
          <motion.div
            key="cinema-progress-top"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.4, ease: LUXURY_EASE }}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
          >
            <div
              ref={topBarRef}
              style={{
                transform: `scaleX(${progressRef.current})`,
                transformOrigin: "left center",
              }}
              className="h-full w-full bg-gradient-to-r from-[#2F4E37] via-[#C9A46C] to-[#A94B25]"
            />
          </motion.div>

          {/* Right-edge architectural chapter flow rail */}
          <motion.nav
            key="cinema-side-rail"
            aria-label="Showroom Page Flow"
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 20 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: LUXURY_EASE }}
            className="fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-full border border-[#C9A46C]/35 bg-[#FCF9F4]/88 px-2 py-4 shadow-[0_14px_38px_-16px_rgba(43,28,20,0.22)] backdrop-blur-xl xl:right-5 xl:flex"
          >
            <div className="relative flex flex-col items-center gap-3 py-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2 bottom-2 left-1/2 w-[1.5px] -translate-x-1/2 bg-[#2B1C14]/12"
              />
              <div
                ref={railBarRef}
                aria-hidden="true"
                style={{
                  transform: `scaleY(${progressRef.current})`,
                  transformOrigin: "top center",
                }}
                className="pointer-events-none absolute top-2 bottom-2 left-1/2 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-[#2F4E37] via-[#C9A46C] to-[#A94B25]"
              />

              {FLOW_CHAPTERS.map((ch) => {
                const isActive = activeId === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => scrollToChapter(ch.id)}
                    aria-label={`Jump to ${ch.num} ${ch.label}`}
                    className="group relative flex h-4 w-4 items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A46C]"
                  >
                    <span className="pointer-events-none absolute right-7 translate-x-1.5 whitespace-nowrap rounded-full border border-[#C9A46C]/35 bg-[#2B1C14] px-2.5 py-1 font-nav text-[9px] font-semibold tracking-[0.2em] text-[#FAF6F0] uppercase opacity-0 shadow-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                      {ch.num} · {ch.label}
                    </span>

                    <span
                      className={`relative z-10 rounded-full transition-all duration-300 ${
                        isActive
                          ? "h-2.5 w-2.5 bg-[#C9A46C] ring-4 ring-[#C9A46C]/25"
                          : "h-1.5 w-1.5 bg-[#2B1C14]/30 group-hover:scale-125 group-hover:bg-[#2F4E37]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * Architectural Royal Ivory folio sheet rising smoothly over the exit of the
 * untouched 3D showroom walkthrough. Creates a 1400px perspective stage for the
 * 3D stacked section transitions below without modifying the 3D entrance canvas.
 */
export function ShowroomExitCurvedSheet({ children }: { children: ReactNode }) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: triggerRef,
    offset: ["start end", "start 25%"],
  });

  const lipY = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const lineScaleX = useTransform(scrollYProgress, [0.08, 0.92], [0.1, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [0.2, 0.9, 0.55]);

  return (
    <div
      ref={triggerRef}
      data-cinema-stage
      className="cinema-stage relative z-20 -mt-10 w-full overflow-x-clip rounded-t-[2rem] border-t border-[#C9A46C]/45 bg-[#F7F4EF] shadow-[0_-28px_72px_-20px_rgba(43,28,20,0.22)] sm:-mt-14 sm:rounded-t-[3rem]"
    >
      {/* Subtle architectural side border accents running continuously along all pages */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 bottom-20 left-3 hidden w-px bg-gradient-to-b from-transparent via-[#C9A46C]/28 to-transparent xl:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-3 bottom-20 hidden w-px bg-gradient-to-b from-transparent via-[#C9A46C]/28 to-transparent xl:block"
      />

      {/* Animated Royal Ivory top crest & champagne-gold opening cue */}
      <motion.div
        style={reduceMotion ? {} : { y: lipY }}
        className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pt-4 pb-0 text-center sm:px-6 sm:pt-7 lg:pt-9 lg:pb-2"
      >
        <motion.div
          aria-hidden="true"
          style={reduceMotion ? {} : { opacity: glowOpacity }}
          className="h-[3px] w-16 rounded-full bg-gradient-to-r from-transparent via-[#C9A46C] to-transparent"
        />

        <motion.div
          aria-hidden="true"
          style={reduceMotion ? {} : { scaleX: lineScaleX }}
          className="mt-3 h-px w-full max-w-2xl origin-center bg-gradient-to-r from-transparent via-[#C9A46C]/70 to-transparent sm:mt-4 lg:mt-5"
        />

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.72, ease: LUXURY_EASE }}
          className="mt-2 flex items-center gap-2.5 font-nav text-[10px] font-semibold tracking-[0.28em] text-[#96734A] uppercase sm:mt-3 sm:text-[11px] lg:mt-3.5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#C9A46C]" />
          <span>{BRAND_NAME} · Showroom Pages</span>
          <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#C9A46C] [animation-duration:2.6s]" />
        </motion.div>
      </motion.div>

      <ShowroomSideFlowRail containerRef={triggerRef} />

      {children}
    </div>
  );
}

interface AnimatedPageChapterProps {
  children: ReactNode;
  className?: string;
  /** Subtle top champagne-gold hairline that unfolds from the center as the page enters. */
  accentLine?: boolean;
  /** Darker editorial tone for the Craftsmanship band. */
  tone?: "light" | "dark";
  /** Directional flow entrance connecting each chapter in one alternating rhythm. */
  direction?: "left" | "right" | "center";
  /** Enable cinematic two-panel center-opening curtain transition on reveal. */
  curtain?: "none" | "ivory" | "walnut";
  /** Participate in 3D stacked section scrolling (previous scales 1 -> 0.94 with depth). */
  stack?: boolean;
}

/**
 * Wraps each post-3D editorial section in a layered architectural chapter.
 * - Supports 3D stacked section depth scaling (1 -> 0.94, subtle <=2.8deg tilt, reversible).
 * - Optional two-panel center-opening curtain transition using exact brand colours.
 * - Always renders the exact same DOM tree for hydration safety and zero layout shift.
 */
export function AnimatedPageChapter({
  children,
  className = "",
  accentLine = true,
  tone = "light",
  direction = "center",
  curtain = "none",
  stack = true,
}: AnimatedPageChapterProps) {
  const ruleGradient =
    tone === "dark"
      ? "from-transparent via-[#C9A46C]/60 to-transparent"
      : "from-transparent via-[#C9A46C]/50 to-transparent";

  const curtainPanelColor =
    curtain === "walnut" ? "bg-[#292724] border-[#C9A46C]/35" : "bg-[#EDE4DB] border-[#C9A46C]/45";

  const chapterBg = tone === "dark" ? "bg-[#292724]" : "";

  return (
    <div
      data-cinema-stack={stack ? "" : undefined}
      data-cinema-dir={direction}
      data-cinema-curtain={curtain !== "none" ? curtain : undefined}
      className={`cinema-chapter relative w-full origin-top overflow-x-clip ${chapterBg} ${className}`}
    >
      <div className="cinema-chapter-inner relative w-full">
        {accentLine && (
          <div
            data-line-grow
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-6 top-0 z-10 mx-auto h-px max-w-6xl origin-center bg-gradient-to-r ${ruleGradient}`}
          />
        )}
        {children}
      </div>

      {/* Cinematic center-opening architectural double-door curtain panels */}
      {curtain !== "none" && (
        <div
          aria-hidden="true"
          className="cinema-curtain-layer pointer-events-none absolute inset-0 z-30 flex overflow-hidden"
        >
          <div
            data-curtain-panel-left
            className={`relative h-full w-1/2 border-r ${curtainPanelColor} shadow-[inset_-18px_0_42px_rgba(43,28,20,0.12)]`}
          >
            <div className="absolute top-0 right-3 bottom-0 w-px bg-gradient-to-b from-transparent via-[#C9A46C]/40 to-transparent" />
            <div className="absolute top-1/2 right-0 h-3 w-3 translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#C9A46C] bg-[#FAF6F0]/90" />
          </div>
          <div
            data-curtain-panel-right
            className={`relative h-full w-1/2 border-l ${curtainPanelColor} shadow-[inset_18px_0_42px_rgba(43,28,20,0.12)]`}
          >
            <div className="absolute top-0 bottom-0 left-3 w-px bg-gradient-to-b from-transparent via-[#C9A46C]/40 to-transparent" />
          </div>
        </div>
      )}
    </div>
  );
}
