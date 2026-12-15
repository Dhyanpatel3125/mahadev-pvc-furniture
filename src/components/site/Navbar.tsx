import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BRAND_LOGO, BRAND_NAME } from "@/lib/site";

interface NavItem {
  label: string;
  to: "/" | "/collections" | "/about" | "/gallery" | "/contact";
}

const navLinks: readonly NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Collections", to: "/collections" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export function Navbar({ overHero = false }: { overHero?: boolean }) {
  const [scrolled, setScrolled] = useState(!overHero);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!overHero) return;
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [overHero]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "border-b border-border bg-background/94 backdrop-blur-md shadow-xs"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 font-sans text-xs font-medium tracking-[0.18em] text-[#171717] uppercase sm:px-6"
      >
        <Link
          to="/"
          aria-label={`${BRAND_NAME} Home`}
          className="group flex min-w-0 items-center gap-2.5 leading-none sm:gap-3"
        >
          <img
            src={BRAND_LOGO}
            alt={BRAND_NAME}
            className="h-9 w-9 shrink-0 rounded-lg bg-[#F7EFE7] object-contain shadow-xs ring-1 ring-[#D99A28]/60 transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11"
          />
          <span className="truncate font-display text-sm font-semibold tracking-[0.06em] text-[#351B0B] transition-colors group-hover:text-[#D99A28] sm:text-lg lg:text-xl">
            {BRAND_NAME}
          </span>
        </Link>

        <ul className="hidden items-center gap-8 whitespace-nowrap md:flex">
          {navLinks.map((item) => (
            <li key={item.label}>
              <Link
                to={item.to}
                className="link-underline py-1 transition-colors duration-300 hover:text-[#6B4935]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-md md:hidden"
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
            className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-border bg-background px-6 pb-8 font-display text-2xl md:hidden"
          >
            {navLinks.map((item) => (
              <li key={item.label} className="border-b border-border py-3.5">
                <Link
                  to={item.to}
                  className="block w-full transition-colors hover:text-[#6B4935]"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
