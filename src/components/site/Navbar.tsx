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
  const [past3DModel, setPast3DModel] = useState(!overHero);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let rafId: number | null = null;
    let cachedMaxScroll = 1;

    const recalcBounds = () => {
      cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    const updateScroll = () => {
      rafId = null;
      const y = window.scrollY;
      if (overHero) {
        const heroEl = document.querySelector<HTMLElement>(".homepage-hero");
        if (heroEl) {
          // GSAP ScrollTrigger wraps pinned sections inside .pin-spacer; check its bottom for exact 3D exit
          const boundary = heroEl.closest<HTMLElement>(".pin-spacer") ?? heroEl;
          const passed = boundary.getBoundingClientRect().bottom <= 100;
          setPast3DModel((prev) => (prev === passed ? prev : passed));
        } else {
          const passed = y > window.innerHeight * 0.85;
          setPast3DModel((prev) => (prev === passed ? prev : passed));
        }
      } else {
        setPast3DModel((prev) => (prev ? prev : true));
      }
      if (progressBarRef.current) {
        const p = Math.min(1, Math.max(0, y / cachedMaxScroll));
        progressBarRef.current.style.transform = `scaleX(${p})`;
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScroll);
    };
    const onResize = () => {
      recalcBounds();
      onScroll();
    };

    recalcBounds();
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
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

  const showDynamicIsland = !overHero || past3DModel || open;
  const solid = past3DModel || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        solid
          ? "border-b border-[#E5DACB]/90 bg-[#FAF6F0]/86 text-[#2B1C14] shadow-[0_12px_34px_-24px_rgba(43,28,20,0.2)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent text-[#2B1C14]"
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
              width={44}
              height={44}
              decoding="async"
              className="h-9 w-9 object-contain sm:h-11 sm:w-11"
            />
          </div>
          <span className="truncate font-display text-sm font-semibold tracking-[0.06em] text-[#292724] transition-colors duration-300 group-hover:text-[#2F4E37] sm:text-lg lg:text-xl">
            {BRAND_NAME}
          </span>
        </Link>

        {/* Modern Frosted Pearl & Champagne-Bronze Dynamic Island (reveals after exiting the 3D model) */}
        <motion.div
          layout={!reduceMotion}
          initial={false}
          animate={
            showDynamicIsland ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -14, scale: 0.94 }
          }
          transition={
            reduceMotion
              ? { duration: 0.15 }
              : { type: "spring", stiffness: 360, damping: 30, mass: 0.78 }
          }
          onMouseLeave={() => setHoveredItem(null)}
          className={`relative hidden items-center gap-0.5 rounded-full border border-[#C9A46C]/42 bg-[#FCF9F4]/90 px-2.5 py-1.5 text-[#2B1C14] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_16px_38px_-14px_rgba(43,28,20,0.2)] backdrop-blur-2xl md:flex ${
            showDynamicIsland ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {/* Minimal Architectural Live Status Dot */}
          <div
            aria-hidden="true"
            className="mr-1.5 flex items-center gap-2 border-r border-[#C9A46C]/30 pr-2.5 pl-1"
          >
            <span className="relative flex h-2 w-2 items-center justify-center rounded-full bg-[#1F422D] ring-2 ring-[#C9A46C]/35" />
          </div>

          <ul className="relative flex items-center gap-0.5 whitespace-nowrap">
            {navLinks.map((item) => {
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
                      className="inline-block text-[#1F422D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/nav:-translate-y-full"
                    >
                      {item.label}
                    </span>
                  )}
                </span>
              );

              const underlineBar = (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-3.5 bottom-1 left-3.5 h-[1.5px] origin-center rounded-full bg-gradient-to-r from-transparent via-[#C9A46C] to-transparent transition-transform duration-300 ease-out ${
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
                      : { type: "spring", stiffness: 440, damping: 32, mass: 0.65 }
                  }
                  className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#F2E9DC] shadow-[0_3px_10px_-3px_rgba(43,28,20,0.16)] ring-1 ring-[#C9A46C]/42"
                />
              );

              if (!item.hasServicesDropdown) {
                return (
                  <li
                    key={item.label}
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
                          "text-[#1F422D] font-semibold [&_.nav-active-dot]:scale-100 [&_.nav-active-dot]:opacity-100",
                      }}
                      className="group/nav relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-nav text-[11px] font-semibold tracking-[0.19em] text-[#2B1C14]/88 transition-colors duration-300 hover:text-[#1F422D]"
                    >
                      <span
                        aria-hidden="true"
                        className="nav-active-dot h-1 w-1 scale-0 rounded-full bg-[#C9A46C] opacity-0 transition-all duration-300"
                      />
                      {linkLabel}
                      {underlineBar}
                    </Link>
                  </li>
                );
              }

              return (
                <li
                  key={item.label}
                  className="relative isolate"
                  onMouseEnter={openDesktopServices}
                  onMouseLeave={scheduleCloseDesktopServices}
                >
                  {floatingPill}
                  <div className="group/nav relative flex items-center rounded-full px-3.5 py-2">
                    <Link
                      to={item.to}
                      aria-expanded={desktopServicesOpen}
                      aria-haspopup="menu"
                      onFocus={openDesktopServices}
                      activeProps={{
                        className:
                          "text-[#1F422D] font-semibold [&_.nav-active-dot]:scale-100 [&_.nav-active-dot]:opacity-100",
                      }}
                      className="relative inline-flex items-center gap-1.5 font-nav text-[11px] font-semibold tracking-[0.19em] text-[#2B1C14]/88 transition-colors duration-300 hover:text-[#1F422D]"
                    >
                      <span
                        aria-hidden="true"
                        className="nav-active-dot h-1 w-1 scale-0 rounded-full bg-[#C9A46C] opacity-0 transition-all duration-300"
                      />
                      {linkLabel}
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle Services Dropdown"
                      aria-expanded={desktopServicesOpen}
                      onClick={() => setDesktopServicesOpen((prev) => !prev)}
                      className="ml-1 flex h-5 w-5 items-center justify-center rounded-full text-[#96734A] transition-colors duration-200 hover:bg-[#C9A46C]/20 hover:text-[#1F422D]"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          desktopServicesOpen ? "rotate-180 text-[#1F422D]" : ""
                        }`}
                      />
                    </button>
                    {underlineBar}
                  </div>

                  <AnimatePresence>
                    {desktopServicesOpen && (
                      <motion.div
                        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-full left-1/2 z-50 w-[22rem] -translate-x-1/2 pt-3.5"
                      >
                        <div
                          role="menu"
                          aria-label="Services Menu"
                          className="relative overflow-hidden rounded-3xl border border-[#C9A46C]/38 bg-[#FCF9F4]/98 p-2.5 normal-case tracking-normal text-[#2B1C14] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_26px_58px_-18px_rgba(43,28,20,0.24)] backdrop-blur-2xl"
                        >
                          {/* Top champagne-gold accent hairline */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C9A46C] to-transparent"
                          />

                          <div className="flex items-center justify-between border-b border-[#E7DCCB] px-3 py-2">
                            <span className="font-nav text-[10px] font-semibold tracking-[0.24em] text-[#1F422D] uppercase">
                              Signature Services
                            </span>
                            <span className="h-2 w-2 rounded-full bg-[#C9A46C]" />
                          </div>

                          <div className="py-1.5">
                            {SHOWROOM_SERVICES.map((service, sIdx) => (
                              <motion.div
                                key={service.id}
                                initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: 0.22,
                                  delay: reduceMotion ? 0 : sIdx * 0.03,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                              >
                                <Link
                                  to="/"
                                  hash={service.id}
                                  role="menuitem"
                                  onClick={() => setDesktopServicesOpen(false)}
                                  className="group flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 transition-all duration-200 hover:bg-gradient-to-r hover:from-[#EFF3EF] hover:to-[#F7EFE1] hover:pl-3.5"
                                >
                                  <div className="flex min-w-0 items-center gap-3">
                                    <span className="font-nav text-[10px] font-semibold tracking-[0.12em] text-[#96734A] transition-colors group-hover:text-[#1F422D]">
                                      {service.number}
                                    </span>
                                    <div className="min-w-0">
                                      <p className="truncate font-nav text-[13px] font-semibold text-[#2B1C14] transition-colors group-hover:text-[#1F422D]">
                                        {service.name}
                                      </p>
                                      <p className="truncate font-nav text-[11px] text-[#6B5A49]">
                                        {service.tagline}
                                      </p>
                                    </div>
                                  </div>
                                  <ArrowRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-[#1F422D] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                                </Link>
                              </motion.div>
                            ))}
                          </div>

                          <div className="border-t border-[#E7DCCB] pt-2">
                            <Link
                              to="/collections"
                              onClick={() => setDesktopServicesOpen(false)}
                              className="group flex items-center justify-between rounded-2xl bg-[#1F422D] px-3.5 py-2.5 font-nav text-[11px] font-semibold tracking-[0.16em] text-[#FCF9F4] uppercase transition-all duration-300 hover:bg-[#173322]"
                            >
                              <span>View All Services &amp; Catalog</span>
                              <ArrowRight className="h-3.5 w-3.5 text-[#F0CC78] transition-transform duration-300 group-hover:translate-x-1" />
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

          {/* Integrated Scroll Progress Hairline hugging the bottom inside edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-5 bottom-0 left-5 h-[1.5px] overflow-hidden rounded-full bg-[#2B1C14]/8"
          >
            <div
              ref={progressBarRef}
              style={{ transform: "scaleX(0)" }}
              className="h-full w-full origin-left bg-gradient-to-r from-[#1F422D] via-[#C9A46C] to-[#1F422D]"
            />
          </div>
        </motion.div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A46C]/42 bg-[#FCF9F4]/90 text-[#2B1C14] shadow-[0_8px_22px_-12px_rgba(43,28,20,0.22)] backdrop-blur-xl transition-all duration-300 hover:border-[#1F422D] hover:text-[#1F422D] md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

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
