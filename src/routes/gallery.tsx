import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useCollectionsMotion } from "@/components/collections/useCollectionsMotion";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { ShowroomSection } from "@/components/site/ShowroomSection";
import { BRAND_NAME, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: `Interior Gallery — ${BRAND_NAME}, Vadodara` },
      {
        name: "description",
        content: `Browse luxury modular kitchens, PVC furniture, CNC partitions, aluminium doors, dining spaces, and custom interior photography from ${BRAND_NAME}.`,
      },
    ],
    links: [
      {
        rel: "preload",
        as: "image",
        type: "image/webp",
        href: "/images/tour-living.webp",
        fetchPriority: "high",
      },
    ],
  }),
  component: GalleryPage,
});

type GalleryCategory =
  | "All"
  | "Home Interiors"
  | "Kitchens"
  | "Doors & Partitions"
  | "Dining & Tables"
  | "Office & Craft";

interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  linkTo?: string;
}

const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  "All",
  "Home Interiors",
  "Kitchens",
  "Doors & Partitions",
  "Dining & Tables",
  "Office & Craft",
];

const GALLERY_PHOTOS: readonly GalleryPhoto[] = [
  {
    id: "hall-chairs",
    src: "/images/tour-living.webp",
    title: "Curved Designer Chairs & Center Table Hall",
    category: "Home Interiors",
    linkTo: "/collections/chairs",
  },
  {
    id: "interior-foyer",
    src: "/images/col-interior-foyer.webp",
    title: "Double-Height Staircase & Fluted Wall Panels",
    category: "Home Interiors",
    linkTo: "/collections/home-interiors",
  },
  {
    id: "interior-arch",
    src: "/images/hero-bg.webp",
    title: "Sunlit Arched Limestone Living Hall",
    category: "Home Interiors",
    linkTo: "/collections/home-interiors",
  },
  {
    id: "decor-niche",
    src: "/images/col-decor-accent.webp",
    title: "Turned Walnut Stools & Ivory Entryway Bench",
    category: "Home Interiors",
    linkTo: "/collections/home-interiors",
  },
  {
    id: "kitchen-modular",
    src: "/images/col-kitchen.webp",
    title: "Fluted Walnut Modular Kitchen & Stone Island",
    category: "Kitchens",
    linkTo: "/collections/kitchen-furniture",
  },
  {
    id: "kitchen-pantry",
    src: "/images/col-wardrobe-sliding.webp",
    title: "Flush Timber Tall Storage Cabinetry",
    category: "Kitchens",
    linkTo: "/collections/kitchen-furniture",
  },
  {
    id: "cnc-partition-jaali",
    src: "/images/service-cnc-partition.webp",
    title: "Backlit CNC Jali Partition",
    category: "Doors & Partitions",
    linkTo: "/collections/home-interiors",
  },
  {
    id: "aluminium-glass-door",
    src: "/images/service-aluminium-door.webp",
    title: "Aluminium & Fluted Glass Door",
    category: "Doors & Partitions",
    linkTo: "/collections/home-interiors",
  },
  {
    id: "wooden-flush-door",
    src: "/images/service-wooden-door.webp",
    title: "Wooden Panel & Flush Door",
    category: "Doors & Partitions",
    linkTo: "/collections/home-interiors",
  },
  {
    id: "interior-wardrobe",
    src: "/images/col-wardrobe-dressing.webp",
    title: "Fluted Walnut Wardrobe & Dressing Console",
    category: "Home Interiors",
    linkTo: "/collections/home-interiors",
  },
  {
    id: "dining-round",
    src: "/images/diningtable.webp",
    title: "Round Pedestal Oak Dining Table",
    category: "Dining & Tables",
    linkTo: "/collections/tables",
  },
  {
    id: "dining-minimal",
    src: "/images/dining.webp",
    title: "Six-Seater Family Dining Suite",
    category: "Dining & Tables",
    linkTo: "/collections/tables",
  },
  {
    id: "dining-chairs",
    src: "/images/col-dining-chair.webp",
    title: "Sculpted Walnut Dining Chairs",
    category: "Dining & Tables",
    linkTo: "/collections/chairs",
  },
  {
    id: "console-walnut",
    src: "/images/decor.webp",
    title: "Walnut Console & Brass Lamp Vignette",
    category: "Dining & Tables",
    linkTo: "/collections/tables",
  },
  {
    id: "office-exec",
    src: "/images/office.webp",
    title: "Walnut Executive Desk & Bookshelf Suite",
    category: "Office & Craft",
    linkTo: "/collections/office-furniture",
  },
  {
    id: "office-boardroom",
    src: "/images/col-conference.webp",
    title: "Boardroom Conference Table & Workstations",
    category: "Office & Craft",
    linkTo: "/collections/office-furniture",
  },
  {
    id: "office-chair",
    src: "/images/col-office-chair.webp",
    title: "Cognac Leather & Walnut Office Chair",
    category: "Office & Craft",
    linkTo: "/collections/chairs",
  },
  {
    id: "craft-chair",
    src: "/images/craft.webp",
    title: "Hand-Sanded Solid Timber Joinery",
    category: "Office & Craft",
    linkTo: "/about",
  },
  {
    id: "craft-cane",
    src: "/images/chairs.webp",
    title: "Woven Cane & Solid Teak Accent Chairs",
    category: "Office & Craft",
    linkTo: "/collections/chairs",
  },
];

function GalleryPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useCollectionsMotion(rootRef);

  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      selectedCategory === "All"
        ? GALLERY_PHOTOS
        : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory),
    [selectedCategory],
  );

  const activePhoto = lightboxIdx !== null ? filtered[lightboxIdx] : undefined;

  const stepLightbox = useCallback(
    (dir: -1 | 1) => {
      setLightboxIdx((curr) => {
        if (curr === null || filtered.length === 0) return curr;
        return (curr + dir + filtered.length) % filtered.length;
      });
    },
    [filtered.length],
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, stepLightbox]);

  return (
    <div ref={rootRef} className="min-h-screen overflow-x-clip bg-[#F6F3ED] text-[#25221E]">
      <Navbar />
      <motion.main
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {/* Editorial Gallery Header */}
        <section className="mx-auto max-w-7xl px-4 pt-24 pb-6 sm:px-6 sm:pt-32 sm:pb-10 lg:pt-40 lg:pb-12">
          <div data-col-reveal className="grid items-end gap-5 sm:gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-nav text-xs font-semibold tracking-[0.32em] text-[#2F4E37] uppercase">
                INTERIOR PHOTOGRAPHY GALLERY
              </p>
              <h1 className="mt-4 font-display text-4xl leading-[1.06] sm:text-6xl md:text-7xl">
                Curated Spaces &amp; Craftsmanship.
              </h1>
            </div>
            <p className="font-sans text-base leading-relaxed text-[#5C5349] lg:col-span-4">
              Explore modular kitchens, PVC cabinetry, CNC partitions, aluminium doors, dining
              spaces, and custom interior craftsmanship from {BRAND_NAME} in Manjalpur, Vadodara.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="mt-6 flex flex-wrap gap-2 border-y border-[#DDD4C7] py-3 sm:mt-8 sm:gap-2.5 sm:py-4 lg:mt-10">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIdx(null);
                  }}
                  className={`rounded-full px-3.5 py-2 font-nav text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-[0.18em] ${
                    active
                      ? "bg-[#2F4E37] text-[#FFFFFF]"
                      : "bg-[#EFE8DC] text-[#5C5349] hover:bg-[#E9EFE9] hover:text-[#2F4E37]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </section>

        {/* Uniform Responsive Photo Grid */}
        <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-14 lg:pb-20">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
            {filtered.map((photo, index) => (
              <figure
                key={photo.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2DACD] bg-[#FFFFFF] p-3 transition-all duration-500 hover:-translate-y-1 hover:border-[#3A5A40]/45 hover:shadow-[0_24px_48px_-24px_rgba(47,78,55,0.16)]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(index)}
                  aria-label={`Inspect ${photo.title}`}
                  className="relative block aspect-[5/4] w-full shrink-0 overflow-hidden rounded-xl bg-[#EAE4DA]"
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading={index < 2 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    decoding={index === 0 ? "sync" : "async"}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <span className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#2F4E37]/90 px-3.5 py-1.5 font-nav text-[10px] font-semibold tracking-[0.18em] text-[#FFFFFF] uppercase opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-3 w-3" />
                    <span>View</span>
                  </span>
                </button>
                <figcaption className="flex flex-1 flex-col px-1.5 pt-4 pb-1.5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-nav text-[10px] font-semibold tracking-[0.22em] text-[#2F4E37] uppercase">
                      {photo.category}
                    </p>
                    {photo.linkTo && (
                      <Link
                        to={photo.linkTo}
                        className="shrink-0 font-nav text-[11px] font-semibold tracking-[0.16em] text-[#5C5349] uppercase transition-colors hover:text-[#2F4E37]"
                      >
                        Explore →
                      </Link>
                    )}
                  </div>
                  <p className="mt-1.5 font-display text-xl leading-snug text-[#25221E]">
                    {photo.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Showroom Section */}
        <ShowroomSection compact />
      </motion.main>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1814]/92 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90svh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#F6F3ED]/15 bg-[#28231E] text-[#F6F3ED] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#F6F3ED]/10 px-6 py-4">
                <div>
                  <p className="font-nav text-[10px] font-semibold tracking-[0.26em] text-[#B8D0BC] uppercase">
                    {activePhoto.category}
                  </p>
                  <p className="font-display text-xl sm:text-2xl">{activePhoto.title}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close lightbox"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F3ED]/25 transition-colors hover:bg-[#F6F3ED] hover:text-[#25221E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#1E1A16] p-3 sm:p-6">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="max-h-[65svh] w-auto max-w-full rounded-xl object-contain"
                />

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      aria-label="Previous gallery photo"
                      className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#F6F3ED]/30 bg-[#25221E]/75 text-[#F6F3ED] backdrop-blur-sm transition-colors hover:bg-[#2F4E37]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      aria-label="Next gallery photo"
                      className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#F6F3ED]/30 bg-[#25221E]/75 text-[#F6F3ED] backdrop-blur-sm transition-colors hover:bg-[#2F4E37]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F6F3ED]/10 px-6 py-4">
                <span className="font-nav text-xs tracking-[0.2em] text-[#EAE4DA]/70 uppercase">
                  {(lightboxIdx ?? 0) + 1} / {filtered.length}
                </span>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappLink(activePhoto.title)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[#F6F3ED]/35 px-5 py-2.5 font-nav text-xs font-semibold tracking-[0.18em] uppercase transition-colors hover:bg-[#F6F3ED] hover:text-[#25221E]"
                  >
                    <span>Enquire on WhatsApp</span>
                  </a>
                  {activePhoto.linkTo && (
                    <Link
                      to={activePhoto.linkTo}
                      onClick={() => setLightboxIdx(null)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#2F4E37] px-5 py-2.5 font-nav text-xs font-semibold tracking-[0.18em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FAF7F2] hover:text-[#25221E]"
                    >
                      <span>View Collection</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
