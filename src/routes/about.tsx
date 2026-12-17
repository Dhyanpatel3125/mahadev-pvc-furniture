import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Gem, Hammer, HeartHandshake, Ruler } from "lucide-react";
import { useRef } from "react";
import { useCollectionsMotion } from "@/components/collections/useCollectionsMotion";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { ShowroomSection } from "@/components/site/ShowroomSection";
import { ADDRESS, BRAND_NAME, OWNER_NAME, PROFILE_PARTNER, TAGLINE_PRIMARY, TAGLINE_SECONDARY, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About Us — ${BRAND_NAME}, Manjalpur, Vadodara` },
      {
        name: "description",
        content: `${BRAND_NAME} owned by ${OWNER_NAME} in Manjalpur, Vadodara — ${TAGLINE_PRIMARY}. ${TAGLINE_SECONDARY}.`,
      },
    ],
  }),
  component: AboutPage,
});

const pillars = [
  {
    icon: Hammer,
    title: "Quality Craftsmanship",
    text: "Pieces hand-finished by skilled craftsmen using seasoned solid wood and fine upholstery materials built to endure daily living.",
  },
  {
    icon: Gem,
    title: "Modern & Timeless Designs",
    text: "From contemporary architectural simplicity to classic warmth, proportioned to complement evolving interiors effortlessly.",
  },
  {
    icon: Ruler,
    title: "Custom Furniture Solutions",
    text: "Tailored dimensions, wood polishes, and upholstery fabrics customized to suit residential rooms and commercial projects.",
  },
  {
    icon: HeartHandshake,
    title: "Customer-Focused Service",
    text: "Personal showroom guidance from material selection through accurate ordering and thoughtful delivery.",
  },
];

function AboutPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  useCollectionsMotion(rootRef);

  return (
    <div ref={rootRef} className="min-h-screen overflow-x-clip bg-[#F6F3ED] text-[#25221E]">
      <Navbar overHero />
      <motion.main
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {/* Cinematic Brand Story Hero */}
        <section
          data-col-hero
          className="relative flex min-h-[78svh] items-end overflow-hidden bg-[#28231E] pt-28 pb-16 sm:pb-24"
        >
          <div data-col-hero-parallax className="pointer-events-none absolute inset-[-5%]">
            <img
              data-col-hero-img
              src="/images/craft.webp"
              alt={`Artisan hand-finishing a curved solid wooden chair frame at ${BRAND_NAME}`}
              className="h-full w-full object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#F6F3ED]/90 via-[#F6F3ED]/50 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#25221E]/92 via-[#25221E]/40 to-transparent"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
            <div data-col-hero-text className="max-w-3xl text-[#F6F3ED]">
              <p className="font-nav text-xs font-semibold tracking-[0.34em] text-[#A47C54] uppercase">
                ABOUT {BRAND_NAME}
              </p>
              <h1 className="mt-4 font-display text-4xl leading-[1.06] sm:text-6xl md:text-7xl">
                {TAGLINE_PRIMARY}
              </h1>
              <p className="mt-5 font-sans text-lg leading-relaxed text-[#EAE4DA]/90">
                {BRAND_NAME} is a furniture and fabrication business owned by {OWNER_NAME} in
                Manjalpur, Vadodara — specializing in PVC furniture, kitchen furniture, aluminium
                furniture, wooden furniture, and all fabrication works.
              </p>
            </div>
          </div>
        </section>

        {/* Brand Philosophy & Craftsmanship Editorial */}
        <section className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div data-col-clip className="overflow-hidden rounded-3xl lg:col-span-6">
              <div className="aspect-[4/5] overflow-hidden bg-[#EAE4DA]">
                <img
                  data-col-parallax
                  src="/images/chairs.webp"
                  alt="Handcrafted wooden and cane lounge chairs in warm sunlit living room"
                  loading="lazy"
                  className="h-[115%] w-full object-cover"
                />
              </div>
            </div>

            <div data-col-reveal className="lg:col-span-6">
              <p className="font-nav text-xs font-semibold tracking-[0.3em] text-[#A47C54] uppercase">
                BRAND PHILOSOPHY
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                Thoughtful Proportions. Honest Materials.
              </h2>
              <p className="mt-6 font-sans text-base leading-relaxed text-[#5D554C] md:text-lg">
                {BRAND_NAME} is owned and led by {OWNER_NAME} at {ADDRESS} We specialize in
                waterproof PVC furniture, PVC modular kitchens, aluminium doors and windows,
                wooden furniture, CNC partitions, and steel railing fabrication using quality{" "}
                {PROFILE_PARTNER} materials.
              </p>
              <p className="mt-4 font-sans text-base leading-relaxed text-[#5D554C] md:text-lg">
                {TAGLINE_SECONDARY} — tailored to residential homes, kitchens, and commercial
                interiors across Vadodara.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/collections"
                  className="inline-flex items-center gap-2.5 bg-[#25221E] px-7 py-4 font-nav text-xs font-semibold tracking-[0.2em] text-[#F6F3ED] uppercase transition-colors hover:bg-[#A47C54]"
                >
                  <span>Explore Collections</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2.5 border border-[#25221E] px-7 py-4 font-nav text-xs font-semibold tracking-[0.2em] text-[#25221E] uppercase transition-colors hover:bg-[#25221E] hover:text-[#F6F3ED]"
                >
                  <span>View Interior Gallery</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Quality & Craftsmanship Four Pillars */}
        <section className="border-y border-[#DDD4C7] bg-[#EAE4DA]/70 py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <div data-col-reveal className="max-w-2xl">
              <p className="font-nav text-xs font-semibold tracking-[0.3em] text-[#A47C54] uppercase">
                QUALITY &amp; DESIGN
              </p>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl">
                Crafted for Longevity and Everyday Ease.
              </h2>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((p) => (
                <article
                  key={p.title}
                  data-col-reveal
                  className="group rounded-2xl border border-[#DDD4C7] bg-[#FAF8F3] p-8 transition-all duration-500 hover:-translate-y-1 hover:border-[#A47C54]/60 hover:shadow-[0_24px_48px_-24px_rgba(37,34,30,0.2)]"
                >
                  <p.icon
                    strokeWidth={1.3}
                    className="h-9 w-9 text-[#A47C54] transition-transform duration-500 group-hover:-translate-y-1"
                  />
                  <h3 className="mt-7 font-display text-2xl text-[#25221E]">{p.title}</h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#6D645A]">{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Custom Furniture Solutions */}
        <section className="bg-[#28231E] py-24 text-[#F6F3ED] sm:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16">
            <div data-col-reveal className="lg:col-span-5">
              <p className="font-nav text-xs font-semibold tracking-[0.3em] text-[#A47C54] uppercase">
                CUSTOM FURNITURE SOLUTIONS
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                Tailored to Your Room &amp; Lifestyle.
              </h2>
              <p className="mt-6 font-sans text-base leading-relaxed text-[#C6BEB2] md:text-lg">
                Every home and commercial interior carries its own proportions. Our studio offers
                bespoke sizing, timber finish matching, and upholstery fabric selection—alongside
                dedicated support for bulk residential and office orders.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  search={{ product: "Custom Furniture Solution" }}
                  className="inline-flex items-center gap-2.5 bg-[#F6F3ED] px-7 py-4 font-nav text-xs font-semibold tracking-[0.2em] text-[#25221E] uppercase transition-colors hover:bg-[#A47C54] hover:text-[#F6F3ED]"
                >
                  <span>Start a Custom Order</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappLink("Custom Furniture Consultation")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#F6F3ED]/50 px-7 py-4 font-nav text-xs font-semibold tracking-[0.2em] text-[#F6F3ED] uppercase transition-colors hover:bg-[#F6F3ED] hover:text-[#25221E]"
                >
                  <span>WhatsApp Us</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div data-col-clip className="overflow-hidden rounded-3xl lg:col-span-7">
              <div className="aspect-[16/10] overflow-hidden bg-[#322B24]">
                <img
                  data-col-parallax
                  src="/images/col-interior-foyer.jpg"
                  alt="Custom residential interior with fluted walnut paneling and bespoke seating"
                  loading="lazy"
                  className="h-[115%] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Showroom Section */}
        <ShowroomSection />
      </motion.main>
      <Footer />
    </div>
  );
}
