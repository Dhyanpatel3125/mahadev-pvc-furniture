import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { ADDRESS, BRAND_NAME, EMAIL, MAPS_URL, OWNER_NAME, PHONE, PHONE_HREF, TAGLINE_PRIMARY, whatsappLink } from "@/lib/site";

/**
 * Reusable luxury showroom highlight with showroom photography,
 * Manjalpur Vadodara address, Call Now, Google Maps directions, and WhatsApp enquiry.
 */
export function ShowroomSection({ compact = false }: { compact?: boolean }) {
  return (
    <section
      id="showroom"
      className={`scroll-mt-24 overflow-x-clip ${compact ? "py-16 sm:py-24" : "py-24 sm:py-32"}`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div
          data-col-clip
          className="hover-fx relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#DDD4C7] md:aspect-[21/9]"
        >
          <div className="photo-hover-layer h-full w-full">
            <img
              data-col-parallax
              src="/images/tour-exterior.webp"
              alt={`Entrance to the ${BRAND_NAME} showroom in Manjalpur, Vadodara`}
              loading="lazy"
              className="h-[115%] w-full object-cover"
            />
          </div>
        </div>

        <div className="-mt-14 grid gap-10 md:-mt-24 md:grid-cols-12">
          <div
            data-col-reveal
            className="relative rounded-3xl border border-[#E0D7C8] bg-[#FAF8F3] p-8 shadow-[0_30px_60px_-28px_rgba(37,34,30,0.24)] sm:p-10 md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-6 lg:p-14"
          >
            <p className="font-nav text-xs font-semibold tracking-[0.3em] text-[#A47C54] uppercase">
              OUR SHOWROOM
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-[#25221E] sm:text-4xl md:text-5xl">
              Experience Furniture in Person.
            </h2>
            <p className="mt-5 font-sans text-base leading-relaxed text-[#6D645A]">
              Visit {BRAND_NAME} ({TAGLINE_PRIMARY}) owned by {OWNER_NAME} in Manjalpur, Vadodara
              to explore PVC modular kitchens, aluminium furniture, wooden doors, and custom
              fabrication works in person.
            </p>

            <div className="mt-8 space-y-3.5 font-sans text-sm text-[#25221E]">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A47C54]" />
                <span>{ADDRESS}</span>
              </p>
              <a
                href={PHONE_HREF}
                className="flex items-center gap-3 transition-colors hover:text-[#A47C54]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#A47C54]" />
                <span>{PHONE}</span>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3 break-all transition-colors hover:text-[#A47C54]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#A47C54]" />
                <span>{EMAIL}</span>
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2.5 bg-[#6B4935] px-7 py-4 font-nav text-xs font-semibold tracking-[0.2em] text-[#F6F3ED] uppercase transition-colors duration-300 hover:bg-[#25221E]"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#25221E] px-7 py-4 font-nav text-xs font-semibold tracking-[0.2em] text-[#F6F3ED] uppercase transition-colors duration-300 hover:bg-[#A47C54]"
              >
                <span>Google Maps Directions</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={whatsappLink("Showroom Visit & Furniture Consultation")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 border border-[#25221E] px-7 py-4 font-nav text-xs font-semibold tracking-[0.2em] text-[#25221E] uppercase transition-colors duration-300 hover:bg-[#25221E] hover:text-[#F6F3ED]"
              >
                <span>WhatsApp Enquiry</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                className="link-underline inline-flex items-center self-center px-2 font-nav text-xs font-semibold tracking-[0.18em] text-[#25221E] uppercase"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
