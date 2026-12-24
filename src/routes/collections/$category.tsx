import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { HorizontalGallery } from "@/components/collections/HorizontalGallery";
import { ProductCard } from "@/components/collections/ProductCard";
import { useCollectionsMotion } from "@/components/collections/useCollectionsMotion";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { CATEGORIES, getCategoryBySlug } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/collections/$category")({
  head: ({ params }) => {
    const cat = getCategoryBySlug(params.category);
    return {
      meta: [
        {
          title: cat
            ? `${cat.name} — MAHADEV P.V.C. FURNITURE, Vadodara`
            : "Collection Not Found — MAHADEV P.V.C. FURNITURE",
        },
        {
          name: "description",
          content:
            cat?.description ??
            "Explore luxury handcrafted furniture collections at MAHADEV P.V.C. FURNITURE in Manjalpur, Vadodara.",
        },
      ],
      ...(cat
        ? {
            links: [
              {
                rel: "preload",
                as: "image",
                type: "image/webp",
                href: cat.bannerImg,
                fetchPriority: "high" as const,
              },
            ],
          }
        : {}),
    };
  },
  component: CategoryDetailPage,
});

function CategoryDetailPage() {
  const { category: slug } = Route.useParams();
  const category = getCategoryBySlug(slug);
  const rootRef = useRef<HTMLDivElement>(null);
  useCollectionsMotion(rootRef);

  if (!category) {
    return (
      <div className="min-h-screen bg-[#F6F3ED] text-[#25221E]">
        <Navbar />
        <main className="mx-auto flex max-w-3xl flex-col items-center px-6 pt-44 pb-32 text-center">
          <p className="font-nav text-xs font-semibold tracking-[0.3em] text-[#2F4E37] uppercase">
            COLLECTIONS
          </p>
          <h1 className="mt-4 font-display text-5xl">Category not found</h1>
          <p className="mt-4 font-sans text-base text-[#5C5349]">
            The collection you requested isn&apos;t available. Browse all 5 furniture collections
            below.
          </p>
          <Link
            to="/collections"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#2F4E37] px-7 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#233B29]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>View All Collections</span>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div ref={rootRef} className="min-h-screen overflow-x-clip bg-[#F6F3ED] text-[#25221E]">
      <Navbar overHero />
      <motion.main
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {/* Cinematic Category Hero Banner */}
        <section
          data-col-hero
          className="relative flex min-h-[54svh] items-end overflow-hidden bg-[#28231E] pt-24 pb-10 sm:min-h-[68svh] sm:pt-28 sm:pb-16 lg:min-h-[76svh] lg:pb-24"
        >
          <div data-col-hero-parallax className="pointer-events-none absolute inset-[-5%]">
            <img
              data-col-hero-img
              src={category.bannerImg}
              alt={category.bannerAlt}
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              className="h-full w-full object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#F6F3ED]/90 via-[#F6F3ED]/50 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#25221E]/90 via-[#25221E]/38 to-transparent"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6">
            <div data-col-hero-text className="max-w-3xl text-[#F6F3ED]">
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 font-nav text-xs font-semibold tracking-[0.26em] text-[#EAE4DA]/90 uppercase transition-colors hover:text-[#B8D0BC]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Services &amp; Collections</span>
              </Link>
              <p className="mt-5 font-nav text-xs font-semibold tracking-[0.32em] text-[#B8D0BC] uppercase">
                {category.number} — {category.name}
              </p>
              <h1 className="mt-3 font-display text-4xl leading-[1.06] sm:text-6xl md:text-7xl">
                {category.headline}
              </h1>
              <p className="mt-5 font-sans text-lg leading-relaxed text-[#EAE4DA]/90">
                {category.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  search={{ product: category.name }}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#FAF7F2] px-7 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#25221E] uppercase transition-colors hover:bg-[#2F4E37] hover:text-[#FFFFFF]"
                >
                  <span>Enquire About {category.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappLink(category.name)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F6F3ED]/60 bg-[#25221E]/55 px-7 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#F6F3ED] uppercase backdrop-blur-sm transition-colors hover:bg-[#F6F3ED] hover:text-[#25221E]"
                >
                  <span>WhatsApp Enquiry</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Category Switcher Bar */}
        <nav
          aria-label="Switch furniture category"
          className="sticky top-20 z-30 border-b border-[#DDD4C7] bg-[#F6F3ED]/92 backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-6 py-3">
            {CATEGORIES.map((c) => {
              const active = c.slug === category.slug;
              return (
                <Link
                  key={c.slug}
                  to="/collections/$category"
                  params={{ category: c.slug }}
                  className={`shrink-0 rounded-full px-4 py-2 font-nav text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                    active
                      ? "bg-[#2F4E37] text-[#FFFFFF]"
                      : "text-[#5C5349] hover:bg-[#E9EFE9] hover:text-[#2F4E37]"
                  }`}
                >
                  {c.number} {c.name}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Category Product Grid */}
        <section className="mx-auto max-w-7xl overflow-x-clip px-4 py-10 sm:px-6 sm:py-16 lg:py-24">
          <div
            data-col-reveal
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div>
              <p className="font-nav text-xs font-semibold tracking-[0.28em] text-[#2F4E37] uppercase">
                {category.subtitle}
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">{category.name} Showcase</h2>
            </div>
            <p className="max-w-md font-sans text-sm leading-relaxed text-[#5C5349]">
              Click any piece below to view larger photography, gallery details, and direct studio
              enquiry options.
            </p>
          </div>

          <div className="mt-7 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-8">
            {category.products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>

          {/* Horizontal Related Gallery if category has 3+ pieces */}
          {category.products.length >= 3 && (
            <div className="mt-10 border-t border-[#DDD4C7] pt-8 sm:mt-16 sm:pt-12 lg:mt-24 lg:pt-16">
              <p className="font-nav text-xs font-semibold tracking-[0.28em] text-[#2F4E37] uppercase">
                GALLERY STRIP
              </p>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl">
                Browse {category.name} Horizontally
              </h3>
              <HorizontalGallery products={category.products} />
            </div>
          )}
        </section>
      </motion.main>
      <Footer />
    </div>
  );
}
