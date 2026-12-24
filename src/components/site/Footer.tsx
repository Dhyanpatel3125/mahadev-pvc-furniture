import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BadgeCheck, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { CATEGORIES } from "@/lib/catalog";
import {
  ADDRESS,
  BRAND_LOGO,
  BRAND_NAME,
  EMAIL,
  MAPS_URL,
  OWNER_NAME,
  PHONE,
  PHONE_HREF,
  PROFILE_PARTNER,
  SERVICES,
  TAGLINE_PRIMARY,
  TAGLINE_SECONDARY,
  whatsappLink,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="w-full border-t border-[#40342A] bg-[#292724] text-[#F7F4EF]">
      <div className="mx-auto grid max-w-7xl gap-7 px-4 py-10 sm:gap-9 sm:px-6 sm:py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-12 lg:py-20">
        <div className="lg:col-span-4">
          <Link to="/" className="inline-flex items-center gap-3.5">
            <img
              src={BRAND_LOGO}
              alt={BRAND_NAME}
              width={48}
              height={48}
              loading="lazy"
              decoding="async"
              className="h-12 w-12 shrink-0 rounded-lg bg-[#F7EFE7] object-contain shadow-xs ring-1 ring-[#D99A28]/70"
            />
            <div>
              <p className="font-display text-xl tracking-wide text-[#F7F4EF] sm:text-2xl">
                {BRAND_NAME}
              </p>
              <p className="mt-0.5 text-[11px] tracking-[0.18em] text-[#B8D0BC] uppercase">
                {TAGLINE_PRIMARY}
              </p>
            </div>
          </Link>
          <p className="mt-5 max-w-sm font-sans text-sm leading-relaxed text-[#D8C7B1]">
            {TAGLINE_SECONDARY}. Owned by {OWNER_NAME} in Manjalpur, Vadodara.
          </p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#B8D0BC]/40 bg-[#332E29] px-3 py-1 font-sans text-[11px] tracking-[0.14em] text-[#F7F4EF] uppercase">
            <BadgeCheck className="h-3.5 w-3.5 text-[#B8D0BC]" />
            <span>Featuring {PROFILE_PARTNER}</span>
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#2F4E37] bg-[#2F4E37] px-5 py-2.5 font-sans text-xs font-medium tracking-[0.18em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#EDF2ED] hover:text-[#292724]"
            >
              <span>WhatsApp Enquiry</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#49423B] text-[#D8C7B1] transition-colors hover:border-[#B8D0BC] hover:text-[#B8D0BC]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#49423B] text-[#D8C7B1] transition-colors hover:border-[#B8D0BC] hover:text-[#B8D0BC]"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="font-sans text-sm lg:col-span-2">
          <p className="mb-3 text-xs font-medium tracking-[0.26em] text-[#B8D0BC] uppercase sm:mb-4 lg:mb-5">
            QUICK LINKS
          </p>
          <ul className="space-y-2 text-[#D8C7B1] sm:space-y-2.5 lg:space-y-3">
            <li>
              <Link to="/" className="link-underline transition-colors hover:text-[#F7F4EF]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="link-underline transition-colors hover:text-[#F7F4EF]">
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/collections"
                className="link-underline transition-colors hover:text-[#F7F4EF]"
              >
                Services
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="link-underline transition-colors hover:text-[#F7F4EF]">
                Gallery
              </Link>
            </li>
            <li>
              <Link to="/contact" className="link-underline transition-colors hover:text-[#F7F4EF]">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="font-sans text-sm lg:col-span-3">
          <p className="mb-3 text-xs font-medium tracking-[0.26em] text-[#B8D0BC] uppercase sm:mb-4 lg:mb-5">
            SERVICES &amp; COLLECTIONS
          </p>
          <ul className="space-y-2 text-[#D8C7B1]">
            {SERVICES.slice(0, 5).map((s) => (
              <li key={s.name}>
                <Link
                  to="/"
                  hash="services"
                  className="link-underline transition-colors hover:text-[#F7F4EF]"
                >
                  {s.name}
                </Link>
              </li>
            ))}
            {CATEGORIES.slice(0, 3).map((c) => (
              <li key={c.slug}>
                <Link
                  to="/collections/$category"
                  params={{ category: c.slug }}
                  className="link-underline transition-colors hover:text-[#F7F4EF]"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="font-sans text-sm text-[#D8C7B1] lg:col-span-3">
          <p className="mb-3 text-xs font-medium tracking-[0.26em] text-[#B8D0BC] uppercase sm:mb-4 lg:mb-5">
            VISIT SHOWROOM
          </p>
          <p className="flex items-start gap-3 leading-relaxed">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#B8D0BC]" />
            <span>{ADDRESS}</span>
          </p>
          <a
            href={PHONE_HREF}
            className="mt-4 flex items-center gap-3 transition-colors hover:text-[#F7F4EF]"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#B8D0BC]" />
            <span>{PHONE}</span>
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-3.5 flex items-center gap-3 break-all transition-colors hover:text-[#F7F4EF]"
          >
            <Mail className="h-4 w-4 shrink-0 text-[#B8D0BC]" />
            <span>{EMAIL}</span>
          </a>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.18em] text-[#F7F4EF] uppercase transition-colors hover:text-[#B8D0BC]"
          >
            <span>Google Maps Directions</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="border-t border-[#40342A] bg-[#211F1C] py-4 sm:py-5 lg:py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-center text-xs text-[#A79E92] sm:flex-row sm:gap-3 sm:px-6">
          <p>
            © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </p>
          <p className="tracking-widest uppercase">Manjalpur, Vadodara, Gujarat, India</p>
        </div>
      </div>
    </footer>
  );
}
