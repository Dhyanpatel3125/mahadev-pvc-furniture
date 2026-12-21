import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
  const [scrollProgress, setScrollProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      if (overHero) setScrolled(y > 40);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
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
    setHoveredItem("Services");
  };

  const scheduleCloseDesktopServices = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = window.setTimeout(() => {
      setDesktopServicesOpen(false);
    }, 140);
  };

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "border-b border-[#DFD6C7] bg-[#FAF7F2]/94 text-[#292724] shadow-[0_12px_36px_-22px_rgba(41,39,36,0.22)] backdrop-blur-lg"
          : "border-b border-transparent bg-[#FAF7F2]/72 text-[#292724] backdrop-blur-md"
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
          <div className="relative shrink-0 overflow-hidden rounded-lg bg-[#FFFFFF] shadow-xs ring-1 ring-[#C89A3D]/35 transition-all duration-300 group-hover:scale-105 group-hover:ring-[#2F4E37]/50 group-hover:shadow-[0_6px_18px_-6px_rgba(200,154,61,0.45)]">
            <img
              src={BRAND_LOGO}
              alt={BRAND_NAME}
              className="h-9 w-9 object-contain sm:h-11 sm:w-11"
            />
          </div>
          <span className="truncate font-display text-sm font-semibold tracking-[0.06em] text-[#292724] transition-colors duration-300 group-hover:text-[#2F4E37] sm:text-lg lg:text-xl">
            {BRAND_NAME}
          </span>
        </Link>

        {/* Animated Glass Navigation Pill Rail (Desktop) */}
        <ul
          onMouseLeave={() => setHoveredItem(null)}
          className="relative hidden items-center gap-1 rounded-full border border-[#DFD6C7]/90 bg-[#FFFDF9]/82 p-1.5 whitespace-nowrap shadow-[0_10px_30px_-16px_rgba(41,39,36,0.16)] backdrop-blur-md md:flex"
        >
          {navLinks.map((item, idx) => {
            const isHovered = hoveredItem === item.label;
            const isServicesActive = item.hasServicesDropdown && desktopServicesOpen;
            const showPill = isHovered || isServicesActive;

            const linkLabel = (
              <span className="relative inline-flex h-[1.2em] flex-col overflow-hidden leading-[1.2em]">
                <span
                  className={`inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    reduceMotion ? "" : "group-hover/nav:-translate-y-full"
                  }`}
                >
                  {item.label}
                </span>
                {!reduceMotion && (
                  <span
                    aria-hidden="true"
                    className="inline-block text-[#2F4E37] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/nav:-translate-y-full"
                  >
                    {item.label}
                  </span>
                )}
              </span>
            );

            const underlineBar = (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute right-4 bottom-1 left-4 h-[1.5px] origin-center rounded-full bg-gradient-to-r from-[#C89A3D] via-[#2F4E37] to-[#C89A3D] transition-transform duration-300 ease-out ${
                  showPill ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                }`}
              />
            );

            const floatingPill = showPill && (
              <motion.span
                layoutId="navbar-hover-pill"
                aria-hidden="true"
                transition={
                  reduceMotion
                    ? { duration: 0.1 }
                    : { type: "spring", stiffness: 420, damping: 32, mass: 0.7 }
                }
                className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#EDF2ED] via-[#F7F1E4] to-[#EDF2ED] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_12px_-6px_rgba(47,78,55,0.22)] ring-1 ring-[#C89A3D]/35"
              />
            );

            const itemMotionProps = reduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: -8 },
                  animate: { opacity: 1, y: 0 },
                  transition: {
                    duration: 0.45,
                    delay: idx * 0.055,
                    ease: [0.22, 1, 0.36, 1] as const,
                  },
                };

            if (!item.hasServicesDropdown) {
              return (
                <motion.li
                  key={item.label}
                  {...itemMotionProps}
                  className="relative isolate"
                  onMouseEnter={() => setHoveredItem(item.label)}
                >
                  {floatingPill}
                  <Link
                    to={item.to}
                    onFocus={() => setHoveredItem(item.label)}
                    onBlur={() => setHoveredItem(null)}
                    activeProps={{
                      className:
                        "text-[#2F4E37] font-semibold [&_.nav-active-dot]:scale-100 [&_.nav-active-dot]:opacity-100",
                    }}
                    className="group/nav relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-nav text-[11.5px] font-semibold tracking-[0.19em] text-[#292724] transition-colors duration-300 hover:text-[#2F4E37]"
                  >
                    <span
                      aria-hidden="true"
                      className="nav-active-dot h-1 w-1 scale-0 rounded-full bg-[#C89A3D] opacity-0 transition-all duration-300"
                    />
                    {linkLabel}
                    {underlineBar}
                  </Link>
                </motion.li>
              );
            }

            return (
              <motion.li
                key={item.label}
                {...itemMotionProps}
                className="relative isolate"
                onMouseEnter={openDesktopServices}
                onMouseLeave={scheduleCloseDesktopServices}
              >
                {floatingPill}
                <div className="group/nav relative flex items-center rounded-full px-4 py-2">
                  <Link
                    to={item.to}
                    aria-expanded={desktopServicesOpen}
                    aria-haspopup="menu"
                    onFocus={openDesktopServices}
                    activeProps={{
                      className:
                        "text-[#2F4E37] font-semibold [&_.nav-active-dot]:scale-100 [&_.nav-active-dot]:opacity-100",
                    }}
                    className="relative inline-flex items-center gap-1.5 font-nav text-[11.5px] font-semibold tracking-[0.19em] text-[#292724] transition-colors duration-300 hover:text-[#2F4E37]"
                  >
                    <span
                      aria-hidden="true"
                      className="nav-active-dot h-1 w-1 scale-0 rounded-full bg-[#C89A3D] opacity-0 transition-all duration-300"
                    />
                    {linkLabel}
                  </Link>
                  <button
                    type="button"
                    aria-label="Toggle Services Dropdown"
                    aria-expanded={desktopServicesOpen}
                    onClick={() => setDesktopServicesOpen((prev) => !prev)}
                    className="ml-1 flex h-5 w-5 items-center justify-center rounded-full text-[#5C5349] transition-colors duration-200 hover:bg-[#E4ECE4] hover:text-[#2F4E37]"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        desktopServicesOpen ? "rotate-180 text-[#2F4E37]" : ""
                      }`}
                    />
                  </button>
                  {underlineBar}
                </div>

                <AnimatePresence>
                  {desktopServicesOpen && (
                    <motion.div
                      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute top-full left-1/2 z-50 w-[21.5rem] -translate-x-1/2 pt-3.5"
                    >
                      <div
                        role="menu"
                        aria-label="Services Menu"
                        className="relative overflow-hidden rounded-2xl border border-[#DFD6C7] bg-[#FFFDF9]/98 p-2.5 normal-case tracking-normal text-[#292724] shadow-[0_28px_60px_-20px_rgba(41,39,36,0.26),0_0_0_1px_rgba(200,154,61,0.12)] backdrop-blur-xl"
                      >
                        {/* Top brushed-gold accent hairline */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C89A3D] to-transparent"
                        />

                        <div className="flex items-center justify-between border-b border-[#EAE3D7] px-3 py-2">
                          <span className="font-nav text-[10px] font-semibold tracking-[0.24em] text-[#2F4E37] uppercase">
                            Signature Services
                          </span>
                          <span className="relative flex h-2 w-2">
                            {!reduceMotion && (
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C89A3D] opacity-60" />
                            )}
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C89A3D]" />
                          </span>
                        </div>

                        <div className="py-1.5">
                          {SHOWROOM_SERVICES.map((service, sIdx) => (
                            <motion.div
                              key={service.id}
                              initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.22,
                                delay: reduceMotion ? 0 : sIdx * 0.035,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                            >
                              <Link
                                to="/"
                                hash={service.id}
                                role="menuitem"
                                onClick={() => setDesktopServicesOpen(false)}
                                className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-all duration-200 hover:bg-gradient-to-r hover:from-[#EDF2ED] hover:to-[#F7F1E4] hover:pl-3.5"
                              >
                                <div className="flex min-w-0 items-center gap-3">
                                  <span className="font-nav text-[10px] font-semibold tracking-[0.12em] text-[#C89A3D] transition-colors group-hover:text-[#2F4E37]">
                                    {service.number}
                                  </span>
                                  <div className="min-w-0">
                                    <p className="truncate font-nav text-[13px] font-semibold text-[#292724] transition-colors group-hover:text-[#2F4E37]">
                                      {service.name}
                                    </p>
                                    <p className="truncate font-nav text-[11px] text-[#5C5349]">
                                      {service.tagline}
                                    </p>
                                  </div>
                                </div>
                                <ArrowRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-[#2F4E37] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                              </Link>
                            </motion.div>
                          ))}
                        </div>

                        <div className="border-t border-[#EAE3D7] pt-2">
                          <Link
                            to="/collections"
                            onClick={() => setDesktopServicesOpen(false)}
                            className="group flex items-center justify-between rounded-xl bg-[#2F4E37] px-3.5 py-2.5 font-nav text-[11px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase transition-all duration-300 hover:bg-[#233B29]"
                          >
                            <span>View All Services &amp; Catalog</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full border border-[#DFD6C7] bg-[#FFFDF9]/85 text-[#292724] shadow-xs transition-all duration-300 hover:border-[#C89A3D] hover:bg-[#EDF2ED] hover:text-[#2F4E37] md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Razor-thin Scroll Progress Accent Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-transparent"
      >
        <div
          style={{ transform: `scaleX(${scrollProgress})` }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#2F4E37] via-[#C89A3D] to-[#2F4E37] transition-transform duration-150 ease-out"
        />
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-[#E2DACD] bg-[#FAF7F2]/98 px-6 pb-8 font-display text-2xl text-[#292724] backdrop-blur-lg md:hidden"
          >
            {navLinks.map((item, idx) => {
              const rowMotion = reduceMotion
                ? {}
                : {
                    initial: { opacity: 0, x: -10 },
                    animate: { opacity: 1, x: 0 },
                    transition: { duration: 0.25, delay: idx * 0.04 },
                  };

              if (!item.hasServicesDropdown) {
                return (
                  <motion.li
                    key={item.label}
                    {...rowMotion}
                    className="border-b border-[#E5DDD0] py-3.5"
                  >
                    <Link
                      to={item.to}
                      activeProps={{ className: "text-[#2F4E37]" }}
                      className="flex items-center justify-between text-[#292724] transition-all duration-200 hover:pl-1.5 hover:text-[#2F4E37]"
                      onClick={() => setOpen(false)}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 text-[#C89A3D]" />
                    </Link>
                  </motion.li>
                );
              }

              return (
                <motion.li
                  key={item.label}
                  {...rowMotion}
                  className="border-b border-[#E5DDD0] py-3.5"
                >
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
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C89A3D]/40 bg-[#EDF2ED] text-[#2F4E37] transition-colors active:bg-[#DCE7DC]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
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
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-3 space-y-1 rounded-2xl border border-[#EAE3D7] bg-[#FFFDF9] p-2 font-nav text-sm shadow-xs">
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
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
