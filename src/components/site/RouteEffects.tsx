import { useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Global navigation progress bar (Forest Green -> Champagne Gold -> Soft Saffron)
 * and automatic scroll-to-top on route changes without hashes.
 */
export function RouteEffects() {
  const isNavigating = useRouterState({
    select: (s) => s.status === "pending",
  });
  const location = useRouterState({
    select: (s) => ({ pathname: s.location.pathname, hash: s.location.hash }),
  });

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location.pathname, location.hash]);

  return (
    <AnimatePresence>
      {isNavigating && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 0.85, opacity: 1 }}
          exit={{ scaleX: 1, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-[#1F422D] via-[#C9A46C] to-[#A94B25]"
        />
      )}
    </AnimatePresence>
  );
}

/**
 * Smooth editorial page-flow entrance wrapper applied across all website routes.
 * Animates opacity only (no transform or will-change: transform) so position:fixed
 * elements like Navbar and GSAP ScrollTrigger's pinned 3D hero always stay locked
 * to the viewport without containing-block glitches.
 */
export function PageFlowWrapper({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const reduceMotion = useReducedMotion();
  const hasMountedRef = useRef(false);

  useEffect(() => {
    hasMountedRef.current = true;
  }, []);

  return (
    <motion.div
      key={pathname}
      initial={reduceMotion || !hasMountedRef.current ? false : { opacity: 0.25 }}
      animate={{ opacity: 1 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen"
    >
      {children}
    </motion.div>
  );
}
