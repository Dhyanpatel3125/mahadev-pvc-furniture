import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { BRAND_NAME, PROFILE_PARTNER, TAGLINE_SECONDARY, whatsappLink } from "@/lib/site";
import { EDITORIAL_SERVICES, type EditorialServiceItem } from "./servicesCatalog";

function EditorialServiceCard({ service }: { service: EditorialServiceItem }) {
  return (
    <article
      data-col-reveal
      className={`group flex flex-col overflow-hidden rounded-3xl border border-[#DDD4C7]/90 bg-[#FAF7F2] p-4 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#A47C54]/70 hover:shadow-[0_32px_64px_-28px_rgba(53,27,11,0.18)] sm:p-5 ${service.gridClass}`}
    >
      <div
        className={`relative overflow-hidden rounded-2xl bg-[#EAE2D6] ${service.aspectClass}`}
      >
        <img
          src={service.img}
          alt={service.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#292724]/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </div>

      <div className="flex flex-1 flex-col px-1.5 pt-6 pb-1 sm:px-2">
        <div className="flex items-center justify-between gap-3">
          <p className="font-nav text-[11px] font-semibold tracking-[0.26em] text-[#9A7148] uppercase">
            {service.number} • {service.tagline}
          </p>
        </div>

        <h3 className="mt-2.5 font-display text-2xl leading-snug tracking-tight text-[#351B0B] transition-transform duration-500 ease-out group-hover:translate-x-1 sm:text-3xl">
          {service.name}
        </h3>

        <p className="mt-2.5 max-w-xl font-nav text-sm leading-relaxed text-[#5C5349]">
          {service.description}
        </p>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center gap-3 border-t border-[#E5DDD1] pt-5">
            <Link
              to="/contact"
              search={{ product: service.name }}
              className="inline-flex items-center gap-2 rounded-full bg-[#351B0B] px-5 py-2.5 font-nav text-[11px] font-semibold tracking-[0.18em] text-[#FAF7F2] uppercase transition-colors duration-300 hover:bg-[#6B4935]"
            >
              <span>Enquire</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <a
              href={whatsappLink(service.name)}
              target="_blank"
              rel="noreferrer"
              aria-label={`WhatsApp enquiry for ${service.name}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#C9B7A0] bg-[#FFFFFF]/70 px-5 py-2.5 font-nav text-[11px] font-semibold tracking-[0.18em] text-[#351B0B] uppercase transition-colors duration-300 hover:border-[#351B0B] hover:bg-[#EFE8DC]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#9A7148]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * Asymmetric architectural showcase presenting the 9 core business services
 * in warm cream, beige, and walnut-brown tones.
 */
export function ServicesShowcase() {
  return (
    <section
      id="services-showcase"
      aria-labelledby="services-showcase-heading"
      className="scroll-mt-36 bg-[#F6F3ED] py-20 text-[#351B0B] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div
          data-col-reveal
          className="flex flex-col justify-between gap-8 border-b border-[#DDD4C7] pb-12 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-nav text-xs font-semibold tracking-[0.3em] text-[#9A7148] uppercase">
              CRAFTED IN MANJALPUR, VADODARA • {PROFILE_PARTNER}
            </p>
            <h2
              id="services-showcase-heading"
              className="mt-4 font-display text-4xl leading-[1.08] tracking-tight text-[#351B0B] sm:text-5xl md:text-6xl"
            >
              Nine Disciplines of Architectural Joinery &amp; Fabrication
            </h2>
          </div>

          <p className="max-w-md font-nav text-sm leading-relaxed text-[#5C5349] sm:text-base">
            From moisture-proof modular cabinetry to custom CNC partitions and steel railings, each
            commission by {BRAND_NAME} unites enduring materials with {TAGLINE_SECONDARY.toLowerCase()}.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {EDITORIAL_SERVICES.map((service) => (
            <EditorialServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
