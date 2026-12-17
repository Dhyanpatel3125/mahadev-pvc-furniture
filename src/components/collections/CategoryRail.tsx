import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { CATEGORIES } from "@/lib/catalog";

interface RailChapter {
  id: string;
  number: string;
  label: string;
}

const RAIL_CHAPTERS: readonly RailChapter[] = [
  { id: "services-showcase", number: "00", label: "Services" },
  ...CATEGORIES.map((cat) => ({
    id: cat.slug,
    number: cat.number,
    label: cat.navLabel,
  })),
];

/**
 * Sticky editorial chapter navigation rail below the main Navbar.
 * Tracks scroll position across the Services Showcase and furniture collections.
 */
export function CategoryRail() {
  const [activeId, setActiveId] = useState<string>("services-showcase");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    RAIL_CHAPTERS.forEach((chapter) => {
      const el = document.getElementById(chapter.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveId(chapter.id);
            }
          }
        },
        { rootMargin: "-28% 0px -55% 0px", threshold: 0.04 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav
      aria-label="Services and furniture collection chapters"
      className="sticky top-20 z-30 border-b border-[#DDD4C7] bg-[#F6F3ED]/94 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 py-3 sm:px-6">
        {RAIL_CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className={`relative shrink-0 rounded-full px-3.5 py-2 font-nav text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                isActive ? "text-[#FFFFFF]" : "text-[#5C5349] hover:text-[#2F4E37]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="collections-active-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#2F4E37]"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <span className={isActive ? "text-[#CFE2D2]" : "text-[#2F4E37]"}>
                  {chapter.number}
                </span>
                <span>{chapter.label}</span>
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
