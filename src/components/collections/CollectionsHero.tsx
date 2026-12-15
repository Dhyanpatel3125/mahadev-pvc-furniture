import { Link } from "@tanstack/react-router";
import { ArrowDown, Compass } from "lucide-react";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { CATEGORIES } from "@/lib/catalog";

import { BRAND_NAME } from "@/lib/site";

const HERO_BANNER = {
  src: "/images/col-interior-foyer.jpg",
  alt: "Sunlit MAHADEV P.V.C FURNITURE architectural interior with curved oak staircase, fluted walnut paneling, and daybed",
};

/**
 * Full-width cinematic introduction for the Collections page with slow
 * load zoom, scroll parallax, subtle cursor parallax, and smooth text reveal.
 */
export function CollectionsHero() {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [enableMouse, setEnableMouse] = useState(false);

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnableMouse(hoverQuery.matches && !reduceQuery.matches);
    sync();
    hoverQuery.addEventListener("change", sync);
    reduceQuery.addEventListener("change", sync);
    return () => {
      hoverQuery.removeEventListener("change", sync);
      reduceQuery.removeEventListener("change", sync);
    };
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      if (!enableMouse) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      setMouseOffset({ x: nx * -16, y: ny * -12 });
    },
    [enableMouse],
  );

  const scrollToCollections = () => {
    const target = document.getElementById("chairs");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      data-col-hero
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[90svh] items-end overflow-hidden bg-[#28231E] pt-28 pb-16 sm:pb-24"
    >
      <div
        data-col-hero-parallax
        className="pointer-events-none absolute inset-[-6%] overflow-hidden"
        style={
          enableMouse
            ? {
                transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
                transition: "transform 450ms cubic-bezier(0.2, 0.7, 0.2, 1)",
              }
            : undefined
        }
      >
        <img
          data-col-hero-img
          src={HERO_BANNER.src}
          alt={HERO_BANNER.alt}
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#F6F3ED]/92 via-[#F6F3ED]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#25221E]/90 via-[#25221E]/40 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div data-col-hero-text className="lg:col-span-8">
            <p className="inline-flex items-center gap-2.5 font-nav text-xs font-semibold tracking-[0.34em] text-[#EAE4DA] uppercase">
              <Compass className="h-3.5 w-3.5 text-[#A47C54]" />
              <span>{BRAND_NAME} • 6 Curated Collections</span>
            </p>
            <h1 className="mt-5 font-display text-4xl leading-[1.06] tracking-tight text-[#F6F3ED] sm:text-6xl md:text-7xl lg:text-8xl">
              Explore Our Collections
            </h1>
            <p className="mt-6 max-w-2xl font-sans text-lg leading-relaxed text-[#EAE4DA]/90 md:text-xl">
              Thoughtfully designed furniture for every corner of your life.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={scrollToCollections}
                className="group inline-flex items-center gap-3 bg-[#F6F3ED] px-8 py-4 font-nav text-xs font-semibold tracking-[0.22em] text-[#25221E] uppercase transition-all duration-300 hover:bg-[#A47C54] hover:text-[#F6F3ED]"
              >
                <span>Explore Collections</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-[#F6F3ED]/55 bg-[#25221E]/40 px-7 py-4 font-nav text-xs font-semibold tracking-[0.22em] text-[#F6F3ED] uppercase backdrop-blur-sm transition-colors hover:bg-[#F6F3ED] hover:text-[#25221E]"
              >
                <span>Bespoke Enquiry</span>
              </Link>
            </div>
          </div>

          {/* Right side quick-chapter index across all 9 categories */}
          <div
            data-col-hero-text
            className="hidden rounded-2xl border border-[#F6F3ED]/15 bg-[#28231E]/68 p-5 text-[#F6F3ED] backdrop-blur-md lg:col-span-4 lg:block"
          >
            <p className="font-nav text-[11px] font-semibold tracking-[0.28em] text-[#A47C54] uppercase">
              Collection Chapters
            </p>
            <ul className="mt-3 grid grid-cols-1 divide-y divide-[#F6F3ED]/10">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to="/collections/$category"
                    params={{ category: cat.slug }}
                    className="group flex items-center justify-between py-1.5 text-sm transition-colors hover:text-[#A47C54]"
                  >
                    <span className="font-display text-base">{cat.name}</span>
                    <span className="font-nav text-[11px] tracking-[0.22em] text-[#EAE4DA]/65 transition-colors group-hover:text-[#A47C54]">
                      {cat.number}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
