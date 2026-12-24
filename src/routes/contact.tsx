import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import {
  ADDRESS,
  BRAND_NAME,
  EMAIL,
  MAPS_URL,
  OWNER_NAME,
  PHONE,
  PHONE_HREF,
  TAGLINE_PRIMARY,
  WHATSAPP_NUMBER,
  whatsappLink,
} from "@/lib/site";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { product?: string } =>
    typeof s["product"] === "string" ? { product: s["product"] } : {},
  head: () => ({
    meta: [
      { title: `Contact — ${BRAND_NAME}, Manjalpur, Vadodara` },
      {
        name: "description",
        content: `Call or WhatsApp ${OWNER_NAME} at ${PHONE} — ${BRAND_NAME}, ${ADDRESS}`,
      },
      { property: "og:title", content: `Contact ${BRAND_NAME} — Vadodara` },
      {
        property: "og:description",
        content: `${TAGLINE_PRIMARY} at ${ADDRESS}`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      {
        rel: "preload",
        as: "image",
        type: "image/webp",
        href: "/images/tour-exterior.webp",
        fetchPriority: "high",
      },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{8,}$/, "Please enter a valid phone number"),
  message: z.string().trim().min(5, "Please write a short message"),
});

function Contact() {
  const { product } = Route.useSearch();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const input =
    "mt-1 w-full border-b border-[#CFC5B6] bg-transparent py-3 font-sans text-base text-[#25221E] placeholder:text-[#7D7469] outline-hidden transition-colors focus:border-[#2F4E37]";

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const r = schema.safeParse(Object.fromEntries(f));
    if (!r.success) {
      setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    const text = `Hello ${BRAND_NAME},\nName: ${r.data.name}\nEmail: ${r.data.email}\nPhone: ${r.data.phone}\n${r.data.message}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    toast.success("Opening WhatsApp to send your enquiry");
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6F3ED] text-[#25221E]">
      <Navbar />
      <motion.main
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
        className="mx-auto max-w-7xl px-4 pt-24 pb-10 sm:px-6 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-28"
      >
        <div className="grid items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: Location, Contact Information & Direct WhatsApp */}
          <div className="lg:col-span-5">
            <p className="font-nav text-xs font-semibold tracking-[0.3em] text-[#2F4E37] uppercase">
              CONTACT &amp; SHOWROOM
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[1.08] sm:text-6xl">
              Let&apos;s talk furniture.
            </h1>
            <p className="mt-6 font-sans text-base leading-relaxed text-[#5C5349] md:text-lg">
              Reach out to {OWNER_NAME} at {BRAND_NAME} ({TAGLINE_PRIMARY}) in Manjalpur, Vadodara
              for measurements, estimates, and custom furniture or fabrication orders.
            </p>

            <div className="mt-6 space-y-3 font-sans text-sm sm:mt-8 sm:space-y-4 sm:text-base lg:mt-10">
              <p className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#2F4E37]" />
                <span>{ADDRESS}</span>
              </p>
              <a
                href={PHONE_HREF}
                className="flex items-center gap-3.5 transition-colors hover:text-[#2F4E37]"
              >
                <Phone className="h-5 w-5 shrink-0 text-[#2F4E37]" />
                <span>{PHONE}</span>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3.5 break-all transition-colors hover:text-[#2F4E37]"
              >
                <Mail className="h-5 w-5 shrink-0 text-[#2F4E37]" />
                <span>{EMAIL}</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8 sm:gap-3.5 lg:mt-9">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 rounded-full bg-[#2F4E37] px-6 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#233B29]"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
              <a
                href={whatsappLink(product)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25221E] px-6 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#2F4E37]"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#2F4E37] bg-[#FFFFFF] px-6 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#2F4E37] uppercase transition-colors hover:bg-[#2F4E37] hover:text-[#FFFFFF]"
              >
                <span>Google Maps Directions</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-[#E0D7C8] bg-[#EAE4DA] p-2 sm:mt-8 sm:p-2.5 lg:mt-10">
              <div className="aspect-[16/10] overflow-hidden rounded-xl">
                <img
                  src="/images/tour-exterior.webp"
                  alt={`${BRAND_NAME} workshop exterior in Manjalpur, Vadodara`}
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Editorial Enquiry Form */}
          <form
            onSubmit={submit}
            noValidate
            className="space-y-5 rounded-3xl border border-[#DFD6C7] bg-[#FFFFFF] p-5 shadow-[0_28px_60px_-28px_rgba(37,34,30,0.14)] sm:space-y-6 sm:p-8 lg:col-span-7 lg:space-y-7 lg:p-12"
          >
            <div>
              <p className="font-nav text-xs font-semibold tracking-[0.28em] text-[#2F4E37] uppercase">
                ENQUIRY FORM
              </p>
              <h2 className="mt-2 font-display text-3xl text-[#25221E]">
                Request Details or a Custom Quote
              </h2>
            </div>

            <div className="grid gap-7 sm:grid-cols-2">
              <label className="block font-nav text-xs font-semibold tracking-[0.18em] text-[#5C5349] uppercase">
                Your Name
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className={input}
                />
                {errors["name"] && (
                  <span className="mt-1.5 block font-sans text-xs font-normal normal-case tracking-normal text-destructive">
                    {errors["name"]}
                  </span>
                )}
              </label>

              <label className="block font-nav text-xs font-semibold tracking-[0.18em] text-[#5C5349] uppercase">
                Email Address
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={input}
                />
                {errors["email"] && (
                  <span className="mt-1.5 block font-sans text-xs font-normal normal-case tracking-normal text-destructive">
                    {errors["email"]}
                  </span>
                )}
              </label>
            </div>

            <label className="block font-nav text-xs font-semibold tracking-[0.18em] text-[#5C5349] uppercase">
              Phone Number
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                className={input}
              />
              {errors["phone"] && (
                <span className="mt-1.5 block font-sans text-xs font-normal normal-case tracking-normal text-destructive">
                  {errors["phone"]}
                </span>
              )}
            </label>

            <label className="block font-nav text-xs font-semibold tracking-[0.18em] text-[#5C5349] uppercase">
              Message
              <textarea
                name="message"
                rows={4}
                placeholder="Share the furniture pieces, room dimensions, or finishes you have in mind..."
                defaultValue={product ? `I'm interested in your ${product}.` : ""}
                className={input}
              />
              {errors["message"] && (
                <span className="mt-1.5 block font-sans text-xs font-normal normal-case tracking-normal text-destructive">
                  {errors["message"]}
                </span>
              )}
            </label>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#2F4E37] py-4 font-nav text-xs font-semibold tracking-[0.22em] text-[#FFFFFF] uppercase transition-colors duration-300 hover:bg-[#233B29]"
            >
              <span>Send Enquiry</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </motion.main>
      <Footer />
    </div>
  );
}
