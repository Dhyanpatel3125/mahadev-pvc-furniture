import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { CATEGORIES } from "@/lib/catalog";

/**
 * Sticky editorial chapter navigation rail below the main Navbar.
 * Tracks scroll position across all 9 furniture categories.
 */
export function CategoryRail() {
  const [activeId, setActiveId] = useState<string>(CATEGORIES[0]?.slug ?? "chairs");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    CATEGORIES.forEach((cat) => {
      const el = document.getElementById(cat.slug);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveId(cat.slug);
            }
          }
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: 0.04 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav
      aria-label="Furniture collection chapters"
      className="sticky top-20 z-30 border-b border-[#DDD4C7] bg-[#F6F3ED]/92 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 py-3 sm:px-6">
        {CATEGORIES.map((cat) => {
          const isActive = activeId === cat.slug;
          return (
            <a
              key={cat.slug}
              href={`#${cat.slug}`}
              className={`relative shrink-0 rounded-full px-3.5 py-2 font-nav text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                isActive ? "text-[#F6F3ED]" : "text-[#82796E] hover:text-[#25221E]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="collections-active-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#25221E]"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <span className={isActive ? "text-[#A47C54]" : "text-[#A47C54]/80"}>
                  {cat.number}
                </span>
                <span>{cat.navLabel}</span>
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
