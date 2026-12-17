import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BRAND_LOGO, BRAND_NAME, SHOWROOM_SERVICES } from "@/lib/site";

interface NavItem {
  label: string;
  to: "/" | "/collections" | "/about" | "/gallery" | "/contact";
  hasServicesDropdown?: boolean;
}

const navLinks: readonly NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/collections", hasServicesDropdown: true },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export function Navbar({ overHero = false }: { overHero?: boolean }) {
  const [scrolled, setScrolled] = useState(!overHero);
  const [open, setOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!overHero) return;
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [overHero]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const openDesktopServices = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setDesktopServicesOpen(true);
  };

  const scheduleCloseDesktopServices = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = window.setTimeout(() => {
      setDesktopServicesOpen(false);
    }, 120);
  };

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "border-b border-[#E2DACD] bg-[#FAF7F2]/96 text-[#292724] shadow-xs backdrop-blur-md"
          : "bg-[#FAF7F2]/70 text-[#292724] backdrop-blur-xs"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 font-sans text-xs font-medium tracking-[0.18em] text-[#292724] uppercase sm:px-6"
      >
        <Link
          to="/"
          aria-label={`${BRAND_NAME} Home`}
          className="group flex min-w-0 items-center gap-2.5 leading-none sm:gap-3"
        >
          <img
            src={BRAND_LOGO}
            alt={BRAND_NAME}
            className="h-9 w-9 shrink-0 rounded-lg bg-[#FFFFFF] object-contain shadow-xs ring-1 ring-[#3A5A40]/30 transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11"
          />
          <span className="truncate font-display text-sm font-semibold tracking-[0.06em] text-[#292724] transition-colors group-hover:text-[#2F4E37] sm:text-lg lg:text-xl">
            {BRAND_NAME}
          </span>
        </Link>

        <ul className="hidden items-center gap-8 whitespace-nowrap md:flex">
          {navLinks.map((item) => {
            if (!item.hasServicesDropdown) {
              return (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    activeProps={{ className: "text-[#2F4E37] font-semibold" }}
                    className="link-underline py-1 text-[#292724] transition-colors duration-300 hover:text-[#2F4E37]"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            }

            return (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={openDesktopServices}
                onMouseLeave={scheduleCloseDesktopServices}
              >
                <div className="flex items-center gap-1">
                  <Link
                    to={item.to}
                    aria-expanded={desktopServicesOpen}
                    aria-haspopup="menu"
                    onFocus={openDesktopServices}
                    activeProps={{ className: "text-[#2F4E37] font-semibold" }}
                    className="link-underline py-1 text-[#292724] transition-colors duration-300 hover:text-[#2F4E37]"
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-label="Toggle Services Dropdown"
                    aria-expanded={desktopServicesOpen}
                    onClick={() => setDesktopServicesOpen((prev) => !prev)}
                    className="flex h-6 w-5 items-center justify-center text-[#5C5349] transition-colors hover:text-[#3A5A40]"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        desktopServicesOpen ? "rotate-180 text-[#3A5A40]" : ""
                      }`}
                    />
                  </button>
                </div>

                <AnimatePresence>
                  {desktopServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
                      className="absolute top-full left-1/2 z-50 w-80 -translate-x-1/2 pt-3"
                    >
                      <div
                        role="menu"
                        aria-label="Services Menu"
                        className="overflow-hidden rounded-2xl border border-[#DFD7C8] bg-[#FAF7F2]/98 p-2 normal-case tracking-normal text-[#292724] shadow-[0_24px_56px_-18px_rgba(41,39,36,0.22)] backdrop-blur-md"
                      >
                        <div className="flex items-center justify-between border-b border-[#EAE3D7] px-3 py-2">
                          <span className="font-nav text-[10px] font-semibold tracking-[0.22em] text-[#3A5A40] uppercase">
                            Signature Services
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-[#3A5A40]" />
                        </div>

                        <div className="py-1.5">
                          {SHOWROOM_SERVICES.map((service) => (
                            <Link
                              key={service.id}
                              to="/"
                              hash={service.id}
                              role="menuitem"
                              onClick={() => setDesktopServicesOpen(false)}
                              className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#EDF2ED]"
                            >
                              <div className="min-w-0">
                                <p className="truncate font-nav text-[13px] font-semibold text-[#292724] transition-colors group-hover:text-[#2F4E37]">
                                  {service.name}
                                </p>
                                <p className="truncate font-nav text-[11px] text-[#5C5349]">
                                  {service.tagline}
                                </p>
                              </div>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#2F4E37] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                            </Link>
                          ))}
                        </div>

                        <div className="border-t border-[#EAE3D7] pt-1.5">
                          <Link
                            to="/collections"
                            onClick={() => setDesktopServicesOpen(false)}
                            className="flex items-center justify-between rounded-xl px-3 py-2 font-nav text-[11px] font-semibold tracking-[0.14em] text-[#2F4E37] uppercase transition-colors hover:bg-[#E9EFE9]"
                          >
                            <span>View All Services &amp; Catalog</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-md text-[#292724] transition-colors hover:bg-[#EFE8DC] hover:text-[#2F4E37] md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-[#E2DACD] bg-[#FAF7F2] px-6 pb-8 font-display text-2xl text-[#292724] md:hidden"
          >
            {navLinks.map((item) => {
              if (!item.hasServicesDropdown) {
                return (
                  <li key={item.label} className="border-b border-[#E5DDD0] py-3.5">
                    <Link
                      to={item.to}
                      activeProps={{ className: "text-[#2F4E37]" }}
                      className="block w-full text-[#292724] transition-colors hover:text-[#2F4E37]"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li key={item.label} className="border-b border-[#E5DDD0] py-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <Link
                      to={item.to}
                      activeProps={{ className: "text-[#2F4E37]" }}
                      className="block flex-1 text-[#292724] transition-colors hover:text-[#2F4E37]"
                      onClick={() => {
                        setOpen(false);
                        setMobileServicesOpen(false);
                      }}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle Services submenu"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C7D6C8] bg-[#EDF2ED] text-[#2F4E37] transition-colors active:bg-[#DCE7DC]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-3 space-y-1 rounded-2xl border border-[#EAE3D7] bg-[#FAF7F2] p-2 font-nav text-sm">
                          {SHOWROOM_SERVICES.map((service) => (
                            <li key={service.id}>
                              <Link
                                to="/"
                                hash={service.id}
                                onClick={() => {
                                  setOpen(false);
                                  setMobileServicesOpen(false);
                                }}
                                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[#292724] transition-colors active:bg-[#E9EFE9]"
                              >
                                <span className="font-medium">{service.name}</span>
                                <ArrowRight className="h-3.5 w-3.5 text-[#3A5A40]" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
