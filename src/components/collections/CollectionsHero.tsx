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
      className="relative overflow-hidden border-b border-[#DDD4C7] bg-[#F6F3ED] pt-32 pb-16 text-[#351B0B] sm:pt-36 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[420px] w-[420px] rounded-full bg-[#E8DEC9]/45 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div data-col-hero-text className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 font-nav text-[11px] font-semibold tracking-[0.32em] text-[#9A7148] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#A47C54]" />
              <span>
                {BRAND_NAME} • {TAGLINE_PRIMARY}
              </span>
            </p>

            <h1 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-[#351B0B] sm:text-6xl lg:text-[4.25rem]">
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
                className="group inline-flex items-center gap-3 rounded-full bg-[#351B0B] px-7 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#FAF7F2] uppercase transition-colors duration-300 hover:bg-[#6B4935]"
              >
                <span>Explore 9 Services</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>

              <Link
                to="/contact"
                search={{ product: "Services & Collections Consultation" }}
                className="inline-flex items-center gap-2 rounded-full border border-[#C9B7A0] bg-[#FAF7F2] px-7 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#351B0B] uppercase transition-colors duration-300 hover:border-[#351B0B] hover:bg-[#EFE8DC]"
              >
                <span>Enquire</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#9A7148]" />
              </Link>

              <a
                href={whatsappLink("Furniture & Fabrication Services")}
                target="_blank"
                rel="noreferrer"
                className="link-underline px-2 py-2 font-nav text-xs font-semibold tracking-[0.18em] text-[#9A7148] uppercase transition-colors hover:text-[#351B0B]"
              >
                WhatsApp Studio
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#DDD4C7] pt-7">
              <div>
                <p className="font-display text-2xl text-[#351B0B] sm:text-3xl">09</p>
                <p className="mt-1 font-nav text-[11px] font-medium tracking-[0.16em] text-[#6E655B] uppercase">
                  Core Services
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#351B0B] sm:text-3xl">05</p>
                <p className="mt-1 font-nav text-[11px] font-medium tracking-[0.16em] text-[#6E655B] uppercase">
                  Collections
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#351B0B] sm:text-3xl">Custom</p>
                <p className="mt-1 font-nav text-[11px] font-medium tracking-[0.16em] text-[#6E655B] uppercase">
                  Manjalpur Craft
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#DDD4C7] bg-[#FAF7F2] p-3.5 shadow-[0_30px_70px_-34px_rgba(53,27,11,0.22)] sm:p-4">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#EAE2D6]">
                <img
                  data-col-hero-img
                  src="/images/col-kitchen.jpg"
                  alt="MAHADEV P.V.C. FURNITURE modular walnut kitchen island and interior joinery"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3.5 pb-1">
                <p className="font-nav text-[11px] font-semibold tracking-[0.22em] text-[#9A7148] uppercase">
                  Bespoke Kitchens, Doors &amp; Modular Interiors
                </p>
                <p className="font-nav text-[11px] tracking-[0.16em] text-[#6E655B] uppercase">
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
