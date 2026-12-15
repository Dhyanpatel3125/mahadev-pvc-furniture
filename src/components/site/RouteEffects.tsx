import { useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Global navigation progress bar, subtle initial studio reveal loader,
 * and automatic scroll-to-top on route changes without hashes.
 */
export function RouteEffects() {
  const reduceMotion = useReducedMotion();
  const [introDone, setIntroDone] = useState(true);
  const isNavigating = useRouterState({
    select: (s) => s.status === "pending",
  });
  const location = useRouterState({
    select: (s) => ({ pathname: s.location.pathname, hash: s.location.hash }),
  });

  useEffect(() => {
    if (reduceMotion) return;
    setIntroDone(false);
    const timer = window.setTimeout(() => setIntroDone(true), 420);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location.pathname, location.hash]);

  return (
    <>
      {/* Top bronze route transition progress bar */}
      <AnimatePresence>
        {isNavigating && (
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 0.85, opacity: 1 }}
            exit={{ scaleX: 1, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
            className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-[#A47C54]"
          />
        )}
      </AnimatePresence>

      {/* Initial subtle luxury brand shimmer curtain (non-blocking) */}
      <AnimatePresence>
        {!introDone && !reduceMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.92 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
            className="pointer-events-none fixed inset-0 z-[65] flex flex-col items-center justify-center bg-[#28231E] text-[#F6F3ED]"
          >
            <p className="text-center font-display text-2xl tracking-wider sm:text-4xl">
              MAHADEV P.V.C FURNITURE
            </p>
            <p className="mt-1 font-nav text-[10px] tracking-[0.32em] text-[#D99A28] uppercase">
              CNC PARTITION • PVC FURNITURE • DOORS • KITCHEN
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
