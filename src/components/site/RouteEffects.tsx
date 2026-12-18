import { useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

/**
 * Global navigation progress bar and automatic scroll-to-top
 * on route changes without hashes.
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
          transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
          className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-[#2F4E37]"
        />
      )}
    </AnimatePresence>
  );
}
