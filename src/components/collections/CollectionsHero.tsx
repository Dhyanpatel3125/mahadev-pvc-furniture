import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { BRAND_NAME, PROFILE_PARTNER, TAGLINE_PRIMARY, whatsappLink } from "@/lib/site";

/**
 * Editorial Services & Collections heading section in warm cream, beige,
 * and walnut-brown tones (sofa-free and bed-free architectural imagery).
 */
export function CollectionsHero() {
  const scrollToServices = () => {
    const target = document.getElementById("services-showcase");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      data-col-hero
      className="relative overflow-hidden border-b border-[#DDD4C7] bg-[#F6F3ED] pt-24 pb-10 text-[#351B0B] sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[420px] w-[420px] rounded-full bg-[#DCE7DC]/45 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-14">
          <div data-col-hero-text className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#C7D6C8] bg-[#E9EFE9] px-3.5 py-1 font-nav text-[11px] font-semibold tracking-[0.24em] text-[#2F4E37] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#2F4E37]" />
              <span>
                {BRAND_NAME} • {TAGLINE_PRIMARY}
              </span>
            </p>

            <h1 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-[#292724] sm:text-6xl lg:text-[4.25rem]">
              Services &amp; Curated Architecture
            </h1>

            <p className="mt-6 max-w-xl font-nav text-base leading-relaxed text-[#5C5349] sm:text-lg">
              Thoughtfully engineered waterproof PVC cabinetry, modular kitchens, precision
              aluminium doors &amp; windows, solid wooden joinery, CNC partitions, and complete
              interior fabrication built with {PROFILE_PARTNER}.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToServices}
                className="group inline-flex items-center gap-3 rounded-full bg-[#2F4E37] px-7 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase transition-colors duration-300 hover:bg-[#233B29]"
              >
                <span>Explore 9 Services</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>

              <Link
                to="/contact"
                search={{ product: "Services & Collections Consultation" }}
                className="inline-flex items-center gap-2 rounded-full border border-[#2F4E37] bg-[#FFFFFF] px-7 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#2F4E37] uppercase transition-colors duration-300 hover:bg-[#2F4E37] hover:text-[#FFFFFF]"
              >
                <span>Enquire</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              <a
                href={whatsappLink("Furniture & Fabrication Services")}
                target="_blank"
                rel="noreferrer"
                className="link-underline px-2 py-2 font-nav text-xs font-semibold tracking-[0.18em] text-[#2F4E37] uppercase transition-colors hover:text-[#233B29]"
              >
                WhatsApp Studio
              </a>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[#DDD4C7] pt-5 sm:mt-8 sm:gap-6 sm:pt-6 lg:mt-10 lg:pt-7">
              <div>
                <p className="font-display text-2xl text-[#292724] sm:text-3xl">09</p>
                <p className="mt-1 font-nav text-[11px] font-medium tracking-[0.16em] text-[#5C5349] uppercase">
                  Core Services
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#292724] sm:text-3xl">05</p>
                <p className="mt-1 font-nav text-[11px] font-medium tracking-[0.16em] text-[#5C5349] uppercase">
                  Collections
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#292724] sm:text-3xl">Custom</p>
                <p className="mt-1 font-nav text-[11px] font-medium tracking-[0.16em] text-[#5C5349] uppercase">
                  Manjalpur Craft
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#DDD4C7] bg-[#FFFFFF] p-3.5 shadow-[0_30px_70px_-34px_rgba(47,78,55,0.18)] sm:p-4">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#EAE2D6]">
                <img
                  data-col-hero-img
                  src="/images/col-kitchen.webp"
                  alt="MAHADEV P.V.C. FURNITURE modular walnut kitchen island and interior joinery"
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3.5 pb-1">
                <p className="font-nav text-[11px] font-semibold tracking-[0.22em] text-[#2F4E37] uppercase">
                  Bespoke Kitchens, Doors &amp; Modular Interiors
                </p>
                <p className="font-nav text-[11px] tracking-[0.16em] text-[#5C5349] uppercase">
                  Vadodara, Gujarat
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
