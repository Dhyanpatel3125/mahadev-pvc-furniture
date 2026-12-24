import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Gem,
  Hammer,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Ruler,
} from "lucide-react";
import { Suspense, lazy, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { ProductCard } from "@/components/collections/ProductCard";
import { Footer } from "@/components/site/Footer";
import { HomeTour } from "@/components/site/HomeTour";
import { Navbar } from "@/components/site/Navbar";
import {
  AnimatedPageChapter,
  ShowroomExitCurvedSheet,
} from "@/components/site/PostHeroRevealShell";
import { useScrollAnimations } from "@/components/site/useReveal";

const AboutFurniture3DCarousel = lazy(() => import("@/components/site/AboutFurniture3DCarousel"));
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ALL_PRODUCTS, CATEGORIES } from "@/lib/catalog";
import {
  ADDRESS,
  BRAND_NAME,
  EMAIL,
  MAPS_URL,
  OWNER_NAME,
  PHONE,
  PHONE_HREF,
  PROFILE_PARTNER,
  SHOWROOM_SERVICES,
  TAGLINE_PRIMARY,
  TAGLINE_SECONDARY,
  WHATSAPP_NUMBER,
  whatsappLink,
} from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${BRAND_NAME} — ${TAGLINE_PRIMARY} | Manjalpur, Vadodara` },
      {
        name: "description",
        content: `${BRAND_NAME} by ${OWNER_NAME} in Manjalpur, Vadodara, Gujarat — ${TAGLINE_PRIMARY}. ${TAGLINE_SECONDARY}: PVC Furniture, PVC Modular Kitchen, Aluminium Doors & Windows, CNC Partitions, and Steel Fabrication.`,
      },
      { property: "og:title", content: `${BRAND_NAME} — ${TAGLINE_PRIMARY} | Vadodara` },
      {
        property: "og:description",
        content: `${BRAND_NAME} in Manjalpur, Vadodara — ${TAGLINE_PRIMARY} & ${TAGLINE_SECONDARY}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "preload",
        as: "image",
        type: "image/webp",
        href: "/images/mahadev_pvc_furniture_logo_splash.webp",
        imageSrcSet:
          "/images/mahadev_pvc_furniture_logo_splash-sm.webp 420w, /images/mahadev_pvc_furniture_logo_splash.webp 640w",
        imageSizes: "(max-width: 639px) 200px, (max-width: 1023px) 300px, 325px",
        fetchPriority: "high",
      },
    ],
  }),
  component: Index,
});

const btnDark =
  "inline-flex items-center gap-2 rounded-full bg-[#2F4E37] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.18em] text-[#FFFFFF] uppercase transition-all duration-300 hover:gap-3.5 hover:bg-[#233B29]";
const btnLine =
  "inline-flex items-center gap-2 rounded-full border border-[#2F4E37] bg-[#FFFFFF] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.18em] text-[#2F4E37] uppercase transition-colors duration-300 hover:bg-[#2F4E37] hover:text-[#FFFFFF]";
const eyebrow = "font-nav text-xs font-semibold tracking-[0.3em] text-[#2F4E37] uppercase";

function Index() {
  const root = useRef<HTMLDivElement>(null);
  useScrollAnimations(root);
  return (
    <div ref={root} id="top" className="w-full overflow-x-clip bg-[#F7F4EF] text-[#292724]">
      <Navbar overHero />
      <main>
        <HomeTour />
        <ShowroomExitCurvedSheet>
          <AnimatedPageChapter accentLine={false} direction="center" curtain="ivory">
            <AboutSection />
          </AnimatedPageChapter>
          <AnimatedPageChapter direction="left" curtain="ivory">
            <ServicesSection />
          </AnimatedPageChapter>
          <AnimatedPageChapter direction="right" curtain="ivory">
            <CollectionsSection />
          </AnimatedPageChapter>
          <AnimatedPageChapter direction="left" curtain="ivory">
            <FeaturedSection />
          </AnimatedPageChapter>
          <AnimatedPageChapter tone="dark" direction="right" curtain="walnut">
            <CraftsmanshipSection />
          </AnimatedPageChapter>
          <AnimatedPageChapter direction="left" curtain="ivory">
            <InteriorGallerySection />
          </AnimatedPageChapter>
          <AnimatedPageChapter direction="right" curtain="ivory">
            <WhyChooseUsSection />
          </AnimatedPageChapter>
          <AnimatedPageChapter direction="left">
            <FaqSection />
          </AnimatedPageChapter>
          <AnimatedPageChapter direction="right" stack={false}>
            <HomeContactSection />
          </AnimatedPageChapter>
          <AnimatedPageChapter accentLine={false} direction="center" stack={false}>
            <Footer />
          </AnimatedPageChapter>
        </ShowroomExitCurvedSheet>
      </main>
    </div>
  );
}

/* 1. ABOUT US */
function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-7xl scroll-mt-20 items-center gap-7 px-4 pt-6 pb-10 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-16 lg:py-28"
    >
      <div className="group/about-photo relative lg:col-span-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 -left-3 h-20 w-20 rounded-tl-3xl border-t-2 border-l-2 border-[#C9A46C]/65 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/about-photo:-top-4 group-hover/about-photo:-left-4 group-hover/about-photo:h-24 group-hover/about-photo:w-24 group-hover/about-photo:border-[#C9A46C]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-3 -bottom-3 h-20 w-20 rounded-br-3xl border-r-2 border-b-2 border-[#2F4E37]/35 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/about-photo:-right-4 group-hover/about-photo:-bottom-4 group-hover/about-photo:h-24 group-hover/about-photo:w-24 group-hover/about-photo:border-[#2F4E37]/80"
        />
        <div
          className="relative overflow-hidden rounded-3xl shadow-[0_28px_64px_-28px_rgba(43,28,20,0.28)] ring-1 ring-transparent transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/about-photo:-translate-y-1.5 group-hover/about-photo:shadow-[0_40px_86px_-26px_rgba(43,28,20,0.38)] group-hover/about-photo:ring-[#C9A46C]/55"
          data-curtain-left
        >
          <Suspense
            fallback={
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[#EDE4DB]">
                <img
                  src="/images/about-showroom-luxury.webp"
                  alt={`${BRAND_NAME} luxury modular kitchen, aluminium partition, and CNC jali showroom in Manjalpur, Vadodara`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            }
          >
            <AboutFurniture3DCarousel />
          </Suspense>
        </div>
      </div>
      <div className="group/about-copy lg:col-span-6">
        <div data-flow-right data-cinema-text>
          <p className={eyebrow}>01 — ABOUT US</p>
          <div
            data-line-grow-left
            aria-hidden="true"
            className="mt-3 h-px w-24 bg-gradient-to-r from-[#C9A46C] to-transparent transition-all duration-500 ease-out group-hover/about-copy:w-44"
          />
          <h2 className="mt-4 font-display text-4xl leading-tight transition-colors duration-500 group-hover/about-copy:text-[#1F3424] sm:text-5xl md:text-6xl">
            {TAGLINE_PRIMARY}
          </h2>
          <p className="mt-3 font-sans text-xs font-semibold tracking-[0.22em] text-[#6B4935] uppercase">
            {TAGLINE_SECONDARY}
          </p>
          <p className="mt-4 font-sans text-base leading-relaxed text-[#5C5349] sm:mt-6 md:text-lg">
            {BRAND_NAME} is a furniture and fabrication business owned by{" "}
            <span className="font-medium text-[#292724]">{OWNER_NAME}</span> in Manjalpur, Vadodara.
            We specialize in PVC furniture, PVC modular kitchens, aluminium furniture, wooden
            furniture, and all fabrication works crafted for lasting durability and everyday
            comfort.
          </p>
        </div>
        <div className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4">
          <div
            data-stagger-item
            className="about-info-card group rounded-2xl border border-[#DFD6C7] bg-[#FFFFFF] p-4 shadow-xs"
          >
            <p className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#2F4E37] uppercase transition-colors duration-300 group-hover:text-[#96734A]">
              Proprietor
            </p>
            <p className="mt-1 font-display text-xl text-[#292724] transition-transform duration-300 group-hover:translate-x-1">
              {OWNER_NAME}
            </p>
            <p className="mt-0.5 font-sans text-xs text-[#5C5349]">Manjalpur, Vadodara</p>
          </div>
          <div
            data-stagger-item
            className="about-info-card group rounded-2xl border border-[#DFD6C7] bg-[#FFFFFF] p-4 shadow-xs"
          >
            <p className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#2F4E37] uppercase transition-colors duration-300 group-hover:text-[#96734A]">
              Profile Partner
            </p>
            <p className="mt-1 flex items-center gap-1.5 font-display text-xl text-[#292724] transition-transform duration-300 group-hover:translate-x-1">
              <BadgeCheck className="h-4 w-4 shrink-0 text-[#2F4E37] transition-transform duration-300 group-hover:scale-110" />
              <span>{PROFILE_PARTNER}</span>
            </p>
            <p className="mt-0.5 font-sans text-xs text-[#5C5349]">Waterproof PVC &amp; Hardware</p>
          </div>
        </div>
        <div data-stagger-item className="mt-6 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
          <Link to="/about" data-magnetic className={`${btnLine} group cinema-btn-mag`}>
            Our Story &amp; Details{" "}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            data-magnetic
            className={`${btnDark} group cinema-btn-mag`}
          >
            Google Maps Directions{" "}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* 02. SERVICES SECTION (6 SHOWROOM SERVICES) */
function ServicesSection() {
  return (
    <section
      id="services"
      className="w-full scroll-mt-20 border-t border-[#E2DACD] bg-gradient-to-b from-[#FAF7F2] via-[#F7F4EF] to-[#EFE8DC]/70 py-10 text-[#292724] sm:py-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
          <div data-flow-left data-cinema-text className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#C7D6C8] bg-[#E9EFE9] px-3.5 py-1 font-nav text-[11px] font-semibold tracking-[0.24em] text-[#2F4E37] uppercase">
              {BRAND_NAME} • {TAGLINE_PRIMARY}
            </p>
            <h2 className="mt-4 font-display text-4xl text-[#292724] sm:text-5xl md:text-6xl">
              Our Signature Services
            </h2>
            <p className="mt-4 font-nav text-base leading-relaxed text-[#5C5349] md:text-lg">
              Architectural CNC partitions, waterproof PVC modular kitchens, precision aluminium
              doors, and custom wooden interiors crafted with {PROFILE_PARTNER} in Vadodara.
            </p>
          </div>
          <div data-flow-right className="flex flex-wrap gap-3">
            <a
              href={PHONE_HREF}
              data-magnetic
              className="cinema-btn-mag inline-flex shrink-0 items-center gap-2 rounded-full border border-[#CFC6B8] bg-[#FFFFFF] px-6 py-3.5 font-nav text-xs font-semibold tracking-[0.18em] text-[#292724] uppercase hover:border-[#2F4E37] hover:text-[#2F4E37]"
            >
              <Phone className="h-4 w-4 text-[#3A5A40]" />
              <span>Call Now</span>
            </a>
            <a
              href={whatsappLink("Furniture & Fabrication Services")}
              target="_blank"
              rel="noreferrer"
              data-magnetic
              className="cinema-btn-mag inline-flex shrink-0 items-center gap-2 rounded-full border border-[#2F4E37] bg-[#2F4E37] px-6 py-3.5 font-nav text-xs font-semibold tracking-[0.18em] text-[#FFFFFF] uppercase hover:bg-[#233B29]"
            >
              <span>WhatsApp Enquiry</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-8">
          {SHOWROOM_SERVICES.map((service, idx) => (
            <div key={service.id} data-service-fan={idx % 3} className="h-full">
              <Link
                id={service.id}
                to={service.targetTo}
                hash={service.targetHash}
                data-service-tilt
                className="service-cinema-card group flex h-full scroll-mt-24 flex-col overflow-hidden rounded-3xl border border-[#E2DACD] bg-[#FFFFFF] p-4 shadow-xs sm:p-5"
              >
                <div className="service-photo-shell relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#EFE8DC]">
                  <img
                    src={service.img}
                    alt={service.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                  />
                </div>

                <div className="flex flex-1 flex-col px-1 pt-4 pb-1 sm:pt-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#EDF2ED] px-3 py-1 font-nav text-[10px] font-semibold tracking-[0.18em] text-[#2F4E37] uppercase transition-colors duration-300 group-hover:bg-[#2F4E37] group-hover:text-[#F7F4EF]">
                      {service.tagline}
                    </span>
                    <span className="font-nav text-xs font-semibold tracking-[0.2em] text-[#9A8F82] transition-colors duration-300 group-hover:text-[#96734A]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl leading-snug text-[#292724] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#2F4E37]">
                    {service.name}
                  </h3>

                  <p className="mt-2.5 flex-1 font-nav text-sm leading-relaxed text-[#5C5349]">
                    {service.desc}
                  </p>

                  <div className="mt-4 border-t border-[#EEE8DD] pt-3.5 sm:mt-5 sm:pt-4">
                    <span className="service-cta-shimmer relative inline-flex w-full items-center justify-between gap-2 overflow-hidden rounded-full bg-[#2F4E37] px-5 py-3 font-nav text-xs font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors duration-300 group-hover:bg-[#233B29]">
                      <span className="relative z-10">Explore Service</span>
                      <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 2. COLLECTIONS (ALL 6 NON-SOFA CATEGORIES) */
function CollectionsSection() {
  return (
    <section
      id="collections"
      className="w-full scroll-mt-20 border-t border-[#D8C7B1]/60 bg-[#D8C7B1]/25 py-10 sm:py-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
          <div data-flow-left className="max-w-2xl">
            <p className={eyebrow}>02 — COLLECTIONS</p>
            <div
              data-line-grow-left
              aria-hidden="true"
              className="mt-3 h-px w-20 bg-gradient-to-r from-[#C9A46C] to-transparent"
            />
            <h2 className="collections-heading-blink mt-4 font-display text-4xl sm:text-5xl md:text-6xl">
              Explore Our Collections
            </h2>
            <p className="collections-sub-blink mt-4 font-sans text-lg text-[#5C5349]">
              Six specialized furniture categories thoughtfully crafted for every room and
              workspace.
            </p>
          </div>
          <div data-flow-right>
            <Link to="/collections" data-magnetic className={`${btnLine} cinema-btn-mag`}>
              View All Collections <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {CATEGORIES.map((c, idx) => (
            <div key={c.slug} data-service-fan={idx % 3} className={idx === 1 ? "lg:mt-8" : ""}>
              <Link
                to="/collections/$category"
                params={{ category: c.slug }}
                data-service-tilt
                className="service-cinema-card group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DFD6C7] bg-[#FFFFFF] p-3.5 shadow-xs"
              >
                <div
                  data-zoom
                  className="service-photo-shell relative aspect-[4/3] overflow-hidden rounded-xl bg-[#EAE2D6]"
                >
                  <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
                    <img
                      src={c.bannerImg}
                      alt={c.bannerAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="px-1.5 pt-5 pb-2">
                  <p className="font-nav text-[11px] font-semibold tracking-[0.2em] text-[#2F4E37] uppercase transition-colors duration-300 group-hover:text-[#96734A]">
                    {c.number} • {c.subtitle}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-4">
                    <h3 className="font-display text-2xl transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#2F4E37] sm:text-3xl">
                      {c.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#2F4E37] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#96734A]" />
                  </div>
                  <p className="mt-2 line-clamp-2 font-sans text-sm text-[#5C5349]">
                    {c.description}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3. FEATURED PRODUCTS (CURATED ACROSS ALL 5 CATEGORIES, ZERO SOFAS OR BEDS) */
const featuredSlugs = [
  "woven-cane-accent-chair",
  "pedestal-dining-table",
  "modular-fluted-kitchen-units",
  "executive-walnut-desk-suite",
  "fluted-wall-panels-and-custom-interiors",
  "fluted-walnut-wardrobes-and-vanity",
];

function FeaturedSection() {
  const featured = featuredSlugs
    .map((slug) => ALL_PRODUCTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section
      id="featured"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-10 sm:px-6 sm:py-16 lg:py-28"
    >
      <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
        <div data-flow-left>
          <p className={eyebrow}>03 — FEATURED PRODUCTS</p>
          <div
            data-line-grow-left
            aria-hidden="true"
            className="mt-3 h-px w-20 bg-gradient-to-r from-[#C9A46C] to-transparent"
          />
          <h2 className="mt-4 max-w-xl font-display text-4xl sm:text-5xl md:text-6xl">
            Designed to Make Every Space Special
          </h2>
        </div>
        <div data-flow-right className="flex flex-col items-start gap-2 md:items-end">
          <p className="max-w-sm font-sans text-sm text-[#5C5349] md:text-right">
            Ask us about sizes, wood finishes, and availability directly on WhatsApp.
          </p>
          <Link
            to="/collections"
            className="link-underline font-sans text-xs font-medium tracking-[0.2em] uppercase"
          >
            Browse Full Catalog →
          </Link>
        </div>
      </div>

      <div className="mt-7 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-8">
        {featured.map((product, i) => (
          <div key={product.slug} data-cinema-depth-col className={i % 3 === 1 ? "lg:mt-10" : ""}>
            <div data-service-fan={i % 3} className="h-full">
              <div data-service-tilt className="h-full">
                <ProductCard product={product} className="h-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* 4. OUR CRAFTSMANSHIP */
function CraftsmanshipSection() {
  return (
    <section
      id="craftsmanship"
      className="w-full bg-[#292724] py-10 text-[#F7F4EF] sm:py-16 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-16">
        <div data-flow-left data-cinema-text className="lg:col-span-6">
          <p className="font-nav text-xs font-semibold tracking-[0.3em] text-[#B8D0BC] uppercase">
            04 — OUR CRAFTSMANSHIP
          </p>
          <div
            data-line-grow-left
            aria-hidden="true"
            className="mt-3 h-px w-24 bg-gradient-to-r from-[#C9A46C] to-transparent"
          />
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
            Honest Timber, Stone &amp; Hand-Rubbed Finishes.
          </h2>
          <p className="mt-6 font-sans text-base leading-relaxed text-[#D8C7B1] md:text-lg">
            Every chair, table, modular kitchen, and wardrobe begins with seasoned timber, PVC
            profiles, precision joinery, and hand-sanded edges. Our finishers apply matte oils and
            durable architectural finishes designed to age gracefully over years of daily use.
          </p>
          <div className="mt-6 grid gap-3.5 sm:mt-8 sm:grid-cols-2 sm:gap-5">
            {[
              {
                label: "Solid Wood Joinery",
                desc: "Carefully selected timber grain and sturdy mortise joints.",
              },
              {
                label: "Bespoke Finishes",
                desc: "Matte walnut, natural oak, honed stone, and custom fabrics.",
              },
            ].map((item) => (
              <div
                key={item.label}
                data-stagger-item
                className="craft-cinema-card rounded-2xl border border-[#49423B] bg-[#332E29] p-5"
              >
                <p className="font-display text-xl text-[#F7F4EF]">{item.label}</p>
                <p className="mt-2 font-sans text-sm text-[#D8C7B1]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:col-span-6">
          <div
            data-curtain-right
            className="flow-sheen group aspect-[3/4] overflow-hidden rounded-2xl shadow-xl ring-1 ring-[#C9A46C]/20 transition-all duration-500 hover:shadow-[0_32px_68px_-20px_rgba(0,0,0,0.65)] hover:ring-[#C9A46C]/65"
          >
            <img
              src="/images/craft.webp"
              alt="Craftsman hand-sanding solid wood chair joinery"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
          </div>
          <div
            data-curtain-right
            className="flow-sheen group mt-5 aspect-[3/4] overflow-hidden rounded-2xl shadow-xl ring-1 ring-[#C9A46C]/20 transition-all duration-500 hover:shadow-[0_32px_68px_-20px_rgba(0,0,0,0.65)] hover:ring-[#C9A46C]/65 sm:mt-8 lg:mt-10"
          >
            <img
              src="/images/col-dining-chair.webp"
              alt="Finished sculpted walnut dining chairs"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* 5. INTERIOR GALLERY */
const galleryShowcase = [
  { img: "/images/tour-living.webp", title: "Home Hall & Designer Chairs", cat: "chairs" },
  { img: "/images/col-kitchen.webp", title: "Modular Walnut Kitchen", cat: "kitchen-furniture" },
  {
    img: "/images/col-interior-foyer.webp",
    title: "Fluted Wall Panels & Custom Interiors",
    cat: "home-interiors",
  },
  { img: "/images/office.webp", title: "Executive Office & Storage", cat: "office-furniture" },
] as const;

function InteriorGallerySection() {
  return (
    <section
      id="gallery"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-10 sm:px-6 sm:py-16 lg:py-28"
    >
      <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
        <div data-flow-left data-cinema-text>
          <p className={eyebrow}>05 — INTERIOR GALLERY</p>
          <div
            data-line-grow-left
            aria-hidden="true"
            className="mt-3 h-px w-20 bg-gradient-to-r from-[#C9A46C] to-transparent"
          />
          <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl">
            Rooms Shaped in Warm Light
          </h2>
        </div>
        <div data-flow-right>
          <Link to="/gallery" data-magnetic className={`${btnLine} cinema-btn-mag`}>
            Open Full Gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Horizontal scroll-linked dual gallery rows preserving every image, title & link */}
      <div className="mt-7 space-y-4 sm:mt-10 sm:space-y-6 lg:mt-14">
        <div data-cinema-hrow="left" className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {galleryShowcase.slice(0, 2).map((g, idx) => (
            <Link
              key={g.title}
              to="/collections/$category"
              params={{ category: g.cat }}
              data-flow-left={idx === 0 ? "" : undefined}
              data-flow-right={idx === 1 ? "" : undefined}
              className="gallery-cinema-tile group relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#EAE2D6] shadow-sm ring-1 ring-transparent"
            >
              <img
                src={g.img}
                alt={g.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#292724]/82 via-[#292724]/15 to-transparent transition-opacity duration-500 group-hover:from-[#292724]/90" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-[#F7F4EF]">
                <h3 className="font-display text-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 sm:text-3xl">
                  {g.title}
                </h3>
                <ArrowUpRight className="h-5 w-5 text-[#C5A46D] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </Link>
          ))}
        </div>
        <div data-cinema-hrow="right" className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {galleryShowcase.slice(2, 4).map((g, idx) => (
            <Link
              key={g.title}
              to="/collections/$category"
              params={{ category: g.cat }}
              data-flow-left={idx === 0 ? "" : undefined}
              data-flow-right={idx === 1 ? "" : undefined}
              className="gallery-cinema-tile group relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#EAE2D6] shadow-sm ring-1 ring-transparent"
            >
              <img
                src={g.img}
                alt={g.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#292724]/82 via-[#292724]/15 to-transparent transition-opacity duration-500 group-hover:from-[#292724]/90" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-[#F7F4EF]">
                <h3 className="font-display text-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 sm:text-3xl">
                  {g.title}
                </h3>
                <ArrowUpRight className="h-5 w-5 text-[#C5A46D] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 6. WHY CHOOSE US */
const reasons = [
  {
    icon: Hammer,
    title: "Quality Craftsmanship",
    text: "Pieces hand-finished by skilled craftsmen using fine seasoned materials.",
  },
  {
    icon: Gem,
    title: "Modern & Timeless Designs",
    text: "Balanced silhouettes bridging contemporary architecture and enduring warmth.",
  },
  {
    icon: Ruler,
    title: "Customization Options",
    text: "Sizes, finishes, and fabrics tailored specifically to your space.",
  },
  {
    icon: HeartHandshake,
    title: "Customer-Focused Service",
    text: "Dedicated guidance from first showroom visit through delivery.",
  },
];

function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="w-full scroll-mt-20 border-y border-[#E2DACD] bg-[#EFE8DC]/55"
    >
      <div
        data-flow-left
        className="mx-auto max-w-7xl px-4 pt-10 pb-3 sm:px-6 sm:pt-14 sm:pb-6 lg:pt-20 lg:pb-8"
      >
        <p className={eyebrow}>06 — WHY CHOOSE US</p>
        <div
          data-line-grow-left
          aria-hidden="true"
          className="mt-3 h-px w-20 bg-gradient-to-r from-[#C9A46C] to-transparent"
        />
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">The {BRAND_NAME} Standard</h2>
      </div>
      <div className="mx-auto grid max-w-7xl md:grid-cols-2 lg:grid-cols-4">
        {reasons.map((r) => (
          <div
            key={r.title}
            data-flow-wave
            className="pillar-cinema-card group border-b border-[#DFD6C7]/70 px-4 py-5 sm:px-6 sm:py-8 md:border-r lg:border-b-0 lg:py-12 last:border-r-0 last:border-b-0"
          >
            <r.icon
              strokeWidth={1.25}
              className="h-9 w-9 text-[#2F4E37] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:text-[#96734A]"
            />
            <h3 className="mt-4 font-display text-2xl transition-transform duration-300 group-hover:translate-x-1 sm:mt-6 lg:mt-7">
              {r.title}
            </h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-[#5C5349] sm:mt-3">
              {r.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* 7. FAQ */
const faqs = [
  {
    q: `How can I contact ${BRAND_NAME}?`,
    a: `You can reach ${OWNER_NAME} by phone or WhatsApp at ${PHONE}, by email at ${EMAIL}, or by visiting us at ${ADDRESS}`,
  },
  {
    q: "Can I enquire or book measurements over the phone?",
    a: `Yes. Call or WhatsApp ${PHONE} and our team will guide you on PVC furniture, modular kitchens, aluminium doors, wooden furniture, and site measurements in Vadodara.`,
  },
  {
    q: "Do you undertake residential and commercial fabrication projects?",
    a: "Yes. We handle residential homes, modular kitchens, aluminium doors and windows, CNC partitions, steel railings, and custom fabrication works.",
  },
  {
    q: "Can furniture and PVC kitchens be customized?",
    a: `Yes. We build custom sizes, finishes, and layouts using quality materials including ${PROFILE_PARTNER} tailored to your room.`,
  },
  {
    q: "Where is MAHADEV P.V.C. FURNITURE located?",
    a: ADDRESS,
  },
];

function FaqSection() {
  return (
    <section
      id="faq"
      className="mx-auto grid max-w-7xl scroll-mt-20 gap-6 px-4 py-10 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-28"
    >
      <div data-flow-left data-cinema-text className="lg:col-span-4">
        <p className={eyebrow}>07 — FAQ</p>
        <div
          data-line-grow-left
          aria-hidden="true"
          className="mt-3 h-px w-20 bg-gradient-to-r from-[#C9A46C] to-transparent"
        />
        <h2 className="mt-4 font-display text-4xl sm:text-5xl">Questions, answered.</h2>
      </div>
      <Accordion type="single" collapsible className="lg:col-span-8">
        {faqs.map((f, i) => (
          <AccordionItem
            key={f.q}
            value={`f${i}`}
            data-stagger-item
            className="faq-cinema-row px-3"
          >
            <AccordionTrigger className="py-4 text-left font-display text-xl font-normal hover:no-underline sm:py-5 sm:text-2xl lg:py-6">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="pb-4 font-sans text-base text-[#5C5349] sm:pb-5 lg:pb-6">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

/* 8. CONTACT US */
const homeContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{8,}$/, "Please enter a valid phone number"),
  message: z.string().trim().min(5, "Please write a short message"),
});

function HomeContactSection() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const inputCls =
    "mt-1 w-full border-b border-[#CFC6B8] bg-transparent py-3 font-sans text-base text-[#292724] placeholder:text-[#7D7469] outline-hidden focus:border-[#2F4E37] sm:text-sm";

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const parsed = homeContactSchema.safeParse(Object.fromEntries(f));
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((x) => [String(x.path[0]), x.message])));
      return;
    }
    setErrors({});
    const text = `Hello ${BRAND_NAME},\nName: ${parsed.data.name}\nEmail: ${parsed.data.email}\nPhone: ${parsed.data.phone}\n${parsed.data.message}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    toast.success("Opening WhatsApp to send your enquiry");
  }

  return (
    <section
      id="showroom"
      className="w-full scroll-mt-20 border-t border-[#E2DACD] bg-[#EFE8DC]/60 py-10 sm:py-16 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div data-flow-left data-cinema-text className="lg:col-span-5">
          <p className={eyebrow}>08 — CONTACT US &amp; WORKSHOP</p>
          <div
            data-line-grow-left
            aria-hidden="true"
            className="mt-3 h-px w-20 bg-gradient-to-r from-[#C9A46C] to-transparent"
          />
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Let&apos;s Create a Space You&apos;ll Love.
          </h2>
          <p className="mt-5 font-sans text-base leading-relaxed text-[#5C5349]">
            Contact {OWNER_NAME} at our Manjalpur, Vadodara workshop or send us a message about PVC
            furniture, modular kitchens, aluminium doors, wooden furniture, or fabrication works.
          </p>

          <div className="mt-5 space-y-3 font-sans text-sm sm:mt-8 sm:space-y-4">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2F4E37]" />
              <span>{ADDRESS}</span>
            </p>
            <a href={PHONE_HREF} className="flex items-center gap-3 hover:text-[#2F4E37]">
              <Phone className="h-4 w-4 text-[#2F4E37]" />
              <span>{PHONE}</span>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-3 break-all hover:text-[#2F4E37]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#2F4E37]" />
              <span>{EMAIL}</span>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8 sm:gap-3.5">
            <a href={PHONE_HREF} data-magnetic className={`${btnDark} cinema-btn-mag`}>
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              data-magnetic
              className={`${btnLine} cinema-btn-mag`}
            >
              WhatsApp <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              data-magnetic
              className={`${btnLine} cinema-btn-mag`}
            >
              Google Maps Directions <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          data-flow-right
          className="about-info-card space-y-4 rounded-3xl border border-[#DFD6C7] bg-[#FFFFFF] p-5 shadow-[0_28px_60px_-28px_rgba(41,39,36,0.16)] sm:space-y-6 sm:p-8 lg:col-span-7 lg:p-10"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block font-nav text-xs font-semibold tracking-[0.18em] text-[#2F4E37] uppercase">
              Name
              <input name="name" type="text" placeholder="Your full name" className={inputCls} />
              {errors["name"] && (
                <span className="mt-1 block text-xs font-normal normal-case tracking-normal text-destructive">
                  {errors["name"]}
                </span>
              )}
            </label>
            <label className="block font-nav text-xs font-semibold tracking-[0.18em] text-[#2F4E37] uppercase">
              Email
              <input name="email" type="email" placeholder="you@example.com" className={inputCls} />
              {errors["email"] && (
                <span className="mt-1 block text-xs font-normal normal-case tracking-normal text-destructive">
                  {errors["email"]}
                </span>
              )}
            </label>
          </div>
          <label className="block font-nav text-xs font-semibold tracking-[0.18em] text-[#2F4E37] uppercase">
            Phone
            <input name="phone" type="tel" placeholder="+91 98765 43210" className={inputCls} />
            {errors["phone"] && (
              <span className="mt-1 block text-xs font-normal normal-case tracking-normal text-destructive">
                {errors["phone"]}
              </span>
            )}
          </label>
          <label className="block font-nav text-xs font-semibold tracking-[0.18em] text-[#2F4E37] uppercase">
            Message
            <textarea
              name="message"
              rows={3}
              placeholder="Tell us what furniture or interior pieces you're looking for..."
              className={inputCls}
            />
            {errors["message"] && (
              <span className="mt-1 block text-xs font-normal normal-case tracking-normal text-destructive">
                {errors["message"]}
              </span>
            )}
          </label>
          <button
            type="submit"
            data-magnetic
            className="service-cta-shimmer cinema-btn-mag group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#2F4E37] py-4 font-nav text-xs font-semibold tracking-[0.22em] text-[#FFFFFF] uppercase hover:bg-[#233B29]"
          >
            <span className="relative z-10">Send Enquiry</span>
            <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </button>
        </form>
      </div>
    </section>
  );
}
