import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import {
  ADDRESS,
  BRAND_NAME,
  EMAIL,
  MAPS_URL,
  OWNER_NAME,
  PHONE,
  PHONE_HREF,
  TAGLINE_PRIMARY,
  whatsappLink,
} from "@/lib/site";

/**
 * Reusable luxury showroom highlight with showroom photography,
 * Manjalpur Vadodara address, Call Now, Google Maps directions, and WhatsApp enquiry.
 */
export function ShowroomSection({ compact = false }: { compact?: boolean }) {
  return (
    <section
      id="showroom"
      className={`scroll-mt-24 overflow-x-clip ${compact ? "py-8 sm:py-14 lg:py-24" : "py-10 sm:py-16 lg:py-32"}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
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

        <div className="-mt-8 grid gap-6 sm:-mt-14 sm:gap-10 md:-mt-24 md:grid-cols-12">
          <div
            data-col-reveal
            className="relative rounded-3xl border border-[#E0D7C8] bg-[#FFFFFF] p-5 shadow-[0_30px_60px_-28px_rgba(37,34,30,0.18)] sm:p-8 md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-6 lg:p-14"
          >
            <p className="font-nav text-xs font-semibold tracking-[0.3em] text-[#2F4E37] uppercase">
              OUR SHOWROOM
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-[#25221E] sm:text-4xl md:text-5xl">
              Experience Furniture in Person.
            </h2>
            <p className="mt-5 font-sans text-base leading-relaxed text-[#5C5349]">
              Visit {BRAND_NAME} ({TAGLINE_PRIMARY}) owned by {OWNER_NAME} in Manjalpur, Vadodara to
              explore PVC modular kitchens, aluminium furniture, wooden doors, and custom
              fabrication works in person.
            </p>

            <div className="mt-8 space-y-3.5 font-sans text-sm text-[#25221E]">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2F4E37]" />
                <span>{ADDRESS}</span>
              </p>
              <a
                href={PHONE_HREF}
                className="flex items-center gap-3 transition-colors hover:text-[#2F4E37]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#2F4E37]" />
                <span>{PHONE}</span>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3 break-all transition-colors hover:text-[#2F4E37]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#2F4E37]" />
                <span>{EMAIL}</span>
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#2F4E37] px-7 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase transition-colors duration-300 hover:bg-[#233B29]"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#25221E] px-7 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase transition-colors duration-300 hover:bg-[#2F4E37]"
              >
                <span>Google Maps Directions</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={whatsappLink("Showroom Visit & Furniture Consultation")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#2F4E37] bg-[#FFFFFF] px-7 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#2F4E37] uppercase transition-colors duration-300 hover:bg-[#2F4E37] hover:text-[#FFFFFF]"
              >
                <span>WhatsApp Enquiry</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                className="link-underline inline-flex items-center self-center px-2 font-nav text-xs font-semibold tracking-[0.18em] text-[#25221E] uppercase hover:text-[#2F4E37]"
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
