import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CookingPot,
  DoorClosed,
  DoorOpen,
  Gem,
  Hammer,
  HeartHandshake,
  Layers,
  LayoutGrid,
  Mail,
  MapPin,
  Phone,
  Ruler,
} from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { ProductCard } from "@/components/collections/ProductCard";
import { Footer } from "@/components/site/Footer";
import { HomeTour } from "@/components/site/HomeTour";
import { Navbar } from "@/components/site/Navbar";
import { useScrollAnimations } from "@/components/site/useReveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ALL_PRODUCTS, CATEGORIES } from "@/lib/catalog";
import { ADDRESS, BRAND_NAME, EMAIL, MAPS_URL, PHONE, PHONE_HREF, SERVICES, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${BRAND_NAME} — Beautiful Furniture in Keshod, Gujarat` },
      {
        name: "description",
        content:
          `${BRAND_NAME} in Keshod, Gujarat — CNC Partition, PVC Furniture, Aluminium Door, Wooden Door, Wooden Kitchen, and interactive 3D home interiors.`,
      },
      { property: "og:title", content: `${BRAND_NAME} — A Home. A Feeling. A Lifestyle.` },
      {
        property: "og:description",
        content:
          `${BRAND_NAME} — CNC Partition, PVC Furniture, Aluminium Door, Wooden Door, and Wooden Kitchen showroom in Keshod, Gujarat.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const btnDark =
  "inline-flex items-center gap-2 bg-[#6B4935] px-7 py-4 font-sans text-xs font-medium tracking-[0.18em] text-[#F7F4EF] uppercase transition-all duration-300 hover:gap-3.5 hover:bg-[#292724]";
const btnLine =
  "inline-flex items-center gap-2 border border-[#292724] px-7 py-4 font-sans text-xs font-medium tracking-[0.18em] text-[#292724] uppercase transition-colors duration-300 hover:bg-[#292724] hover:text-[#F7F4EF]";
const eyebrow = "font-sans text-xs font-medium tracking-[0.3em] text-[#C5A46D] uppercase";

function Index() {
  const root = useRef<HTMLDivElement>(null);
  useScrollAnimations(root);
  return (
    <div ref={root} id="top" className="overflow-x-clip bg-[#F7F4EF] text-[#292724]">
      <Navbar overHero />
      <main>
        <HomeTour />
        <AboutSection />
        <ServicesSection />
        <CollectionsSection />
        <FeaturedSection />
        <CraftsmanshipSection />
        <InteriorGallerySection />
        <WhyChooseUsSection />
        <ReviewsSection />
        <FaqSection />
        <HomeContactSection />
      </main>
      <Footer />
    </div>
  );
}

/* 1. ABOUT US */
function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-7xl scroll-mt-20 items-center gap-14 px-6 py-28 lg:grid-cols-12 lg:gap-16"
    >
      <div
        className="hover-fx relative aspect-[4/5] overflow-hidden rounded-3xl lg:col-span-6"
        data-clip
        data-zoom
      >
        <div className="photo-hover-layer h-full w-full">
          <img
            src="/images/tour-exterior.webp"
            alt={`${BRAND_NAME} showroom exterior in golden daylight`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
      <div data-reveal className="lg:col-span-6">
        <p className={eyebrow}>01 — ABOUT US</p>
        <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
          More Than Furniture. It&apos;s a Way of Living.
        </h2>
        <p className="mt-7 font-sans text-base leading-relaxed text-[#5C5349] md:text-lg">
          At {BRAND_NAME} in Keshod, Gujarat, we craft and curate furniture that reflects your
          home&apos;s architecture, warmth, and daily rhythm. From precision CNC partitions and PVC
          furniture to aluminium and wooden doors, modular wooden kitchens, and home interiors,
          every piece balances enduring materials with quiet elegance.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link to="/about" className={btnLine}>
            Our Story &amp; Showroom <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={MAPS_URL} target="_blank" rel="noreferrer" className={btnDark}>
            Visit Showroom <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

const SERVICE_ICONS = {
  cnc: LayoutGrid,
  pvc: Layers,
  aluminium: DoorOpen,
  "wooden-door": DoorClosed,
  kitchen: CookingPot,
} as const;

/* SERVICE OF MAHADEV P.V.C FURNITURE */
function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-[#D99A28]/30 bg-[#F7EFE7] py-24 text-[#171717] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-semibold tracking-[0.3em] text-[#D99A28] uppercase">
              SERVICE OF {BRAND_NAME}
            </p>
            <h2 className="mt-4 font-display text-4xl text-[#351B0B] sm:text-5xl md:text-6xl">
              Our Specialized Services
            </h2>
            <p className="mt-4 font-sans text-base text-[#351B0B]/80 md:text-lg">
              Custom CNC partitions, waterproof PVC furniture, aluminium doors, wooden doors, and
              modular wooden kitchens built to fit your space.
            </p>
          </div>
          <a
            href={whatsappLink("Custom Service Consultation")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 border border-[#351B0B] bg-[#351B0B] px-7 py-4 font-sans text-xs font-semibold tracking-[0.18em] text-[#F7EFE7] uppercase transition-colors duration-300 hover:border-[#D99A28] hover:bg-[#D99A28] hover:text-[#171717]"
          >
            <span>Enquire on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.iconKey];
            return (
              <article
                key={service.name}
                data-reveal
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#D99A28]/35 bg-[#FFFFFF] p-4 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D99A28] hover:shadow-[0_24px_48px_-22px_rgba(53,27,11,0.28)]"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-xl bg-[#F7EFE7]">
                  <img
                    src={service.img}
                    alt={`${service.name} by ${BRAND_NAME}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7EFE7] text-[#D99A28] ring-1 ring-[#D99A28]/50 transition-colors duration-300 group-hover:bg-[#351B0B] group-hover:text-[#D99A28]">
                    <Icon className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <h3 className="font-sans text-sm font-bold tracking-[0.08em] text-[#351B0B]">
                    {service.name}
                  </h3>
                </div>
                <p className="mt-2.5 flex-1 font-sans text-sm leading-relaxed text-[#171717]/80">
                  {service.desc}
                </p>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#D99A28]/25 pt-3 font-sans text-xs font-semibold tracking-[0.12em] uppercase">
                  <Link
                    to="/contact"
                    search={{ product: service.name }}
                    className="link-underline text-[#351B0B]"
                  >
                    Enquire
                  </Link>
                  <a
                    href={whatsappLink(service.name)}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline text-[#D99A28]"
                  >
                    WhatsApp
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 2. COLLECTIONS (ALL 6 NON-SOFA CATEGORIES) */
function CollectionsSection() {
  return (
    <section
      id="collections"
      className="scroll-mt-20 border-y border-[#D8C7B1]/60 bg-[#D8C7B1]/25 py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className={eyebrow}>02 — COLLECTIONS</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl">
              Explore Our Collections
            </h2>
            <p className="mt-4 font-sans text-lg text-[#5C5349]">
              Six specialized furniture categories thoughtfully crafted for every room and
              workspace.
            </p>
          </div>
          <Link to="/collections" className={btnLine}>
            View All Collections <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, idx) => (
            <Link
              key={c.slug}
              to="/collections/$category"
              params={{ category: c.slug }}
              data-reveal
              className={`group block overflow-hidden rounded-2xl border border-[#D8C7B1] bg-[#FCFBF8] p-3.5 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#C5A46D] hover:shadow-[0_28px_56px_-24px_rgba(41,39,36,0.2)] ${
                idx % 3 === 1 ? "lg:mt-8" : ""
              }`}
            >
              <div data-zoom className="aspect-[4/3] overflow-hidden rounded-xl bg-[#EAE2D6]">
                <img
                  src={c.bannerImg}
                  alt={c.bannerAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
              </div>
              <div className="px-1.5 pt-5 pb-2">
                <p className="font-sans text-[11px] font-medium tracking-[0.22em] text-[#C5A46D] uppercase">
                  {c.number} • {c.subtitle}
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-4">
                  <h3 className="font-display text-2xl sm:text-3xl">{c.name}</h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6B4935] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-2 line-clamp-2 font-sans text-sm text-[#5C5349]">
                  {c.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3. FEATURED PRODUCTS (1 FROM EACH OF THE 6 CATEGORIES, ZERO SOFAS) */
const featuredSlugs = [
  "woven-cane-accent-chair",
  "pedestal-dining-table",
  "modular-fluted-kitchen-units",
  "executive-walnut-desk-suite",
  "king-size-sanctuary-bed",
  "fluted-walnut-wardrobes-and-vanity",
];

function FeaturedSection() {
  const featured = featuredSlugs
    .map((slug) => ALL_PRODUCTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section id="featured" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-28">
      <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className={eyebrow}>03 — FEATURED PRODUCTS</p>
          <h2 className="mt-4 max-w-xl font-display text-4xl sm:text-5xl md:text-6xl">
            Designed to Make Every Space Special
          </h2>
        </div>
        <div className="flex flex-col items-start gap-2 md:items-end">
          <p className="max-w-sm font-sans text-sm text-[#5C5349] md:text-right">
            Ask us about sizes, wood finishes, and availability directly on WhatsApp.
          </p>
          <Link
            to="/collections"
            className="link-underline font-sans text-xs font-medium tracking-[0.2em] uppercase"
          >
            Browse Full Catalog →
          </Link>
        </div>
      </div>

      <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((product, i) => (
          <ProductCard
            key={product.slug}
            product={product}
            className={i % 3 === 1 ? "lg:mt-10" : ""}
          />
        ))}
      </div>
    </section>
  );
}

/* 4. OUR CRAFTSMANSHIP */
function CraftsmanshipSection() {
  return (
    <section id="craftsmanship" className="bg-[#292724] py-28 text-[#F7F4EF]">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16">
        <div data-reveal className="lg:col-span-6">
          <p className={eyebrow}>04 — OUR CRAFTSMANSHIP</p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
            Honest Timber, Stone &amp; Hand-Rubbed Finishes.
          </h2>
          <p className="mt-6 font-sans text-base leading-relaxed text-[#D8C7B1] md:text-lg">
            Every chair, table, bed frame, and wardrobe begins with seasoned hardwood, precision
            joinery, and hand-sanded edges. Our finishers apply matte oils and breathable upholstery
            designed to age gracefully over years of daily use.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {[
              {
                label: "Solid Wood Joinery",
                desc: "Carefully selected timber grain and sturdy mortise joints.",
              },
              {
                label: "Bespoke Finishes",
                desc: "Matte walnut, natural oak, honed stone, and custom fabrics.",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#49423B] bg-[#332E29] p-5"
              >
                <p className="font-display text-xl text-[#F7F4EF]">{item.label}</p>
                <p className="mt-2 font-sans text-sm text-[#D8C7B1]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5 lg:col-span-6">
          <div data-clip className="aspect-[3/4] overflow-hidden rounded-2xl">
            <img
              src="/images/craft.webp"
              alt="Craftsman hand-sanding solid wood chair joinery"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div data-clip className="mt-10 aspect-[3/4] overflow-hidden rounded-2xl">
            <img
              src="/images/col-dining-chair.jpg"
              alt="Finished sculpted walnut dining chairs"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* 5. INTERIOR GALLERY */
const galleryShowcase = [
  { img: "/images/tour-living.webp", title: "Home Hall & Designer Chairs", cat: "chairs" },
  { img: "/images/col-kitchen.jpg", title: "Modular Walnut Kitchen", cat: "kitchen-furniture" },
  { img: "/images/luxury-bedroom.webp", title: "Master Bedroom Suite", cat: "beds" },
  { img: "/images/office.webp", title: "Executive Office & Storage", cat: "office-furniture" },
] as const;

function InteriorGallerySection() {
  return (
    <section id="gallery" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-28">
      <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className={eyebrow}>05 — INTERIOR GALLERY</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl">
            Rooms Shaped in Warm Light
          </h2>
        </div>
        <Link to="/gallery" className={btnLine}>
          Open Full Gallery <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {galleryShowcase.map((g) => (
          <Link
            key={g.title}
            to="/collections/$category"
            params={{ category: g.cat }}
            data-reveal
            className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#EAE2D6]"
          >
            <img
              src={g.img}
              alt={g.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#292724]/80 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-[#F7F4EF]">
              <h3 className="font-display text-2xl sm:text-3xl">{g.title}</h3>
              <ArrowUpRight className="h-5 w-5 text-[#C5A46D]" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* 6. WHY CHOOSE US */
const reasons = [
  {
    icon: Hammer,
    title: "Quality Craftsmanship",
    text: "Pieces hand-finished by skilled craftsmen using fine seasoned materials.",
  },
  {
    icon: Gem,
    title: "Modern & Timeless Designs",
    text: "Balanced silhouettes bridging contemporary architecture and enduring warmth.",
  },
  {
    icon: Ruler,
    title: "Customization Options",
    text: "Sizes, finishes, and fabrics tailored specifically to your space.",
  },
  {
    icon: HeartHandshake,
    title: "Customer-Focused Service",
    text: "Dedicated guidance from first showroom visit through delivery.",
  },
];

function WhyChooseUsSection() {
  return (
    <section className="border-y border-[#D8C7B1]/60 bg-[#D8C7B1]/20">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-8">
        <p className={eyebrow}>06 — WHY CHOOSE US</p>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">The {BRAND_NAME} Standard</h2>
      </div>
      <div className="mx-auto grid max-w-7xl md:grid-cols-2 lg:grid-cols-4">
        {reasons.map((r) => (
          <div
            key={r.title}
            data-reveal
            className="group border-[#D8C7B1]/60 px-6 py-12 transition-colors duration-500 hover:bg-[#FCFBF8] md:border-r last:border-r-0"
          >
            <r.icon
              strokeWidth={1.25}
              className="h-9 w-9 text-[#6B4935] transition-transform duration-500 group-hover:-translate-y-1"
            />
            <h3 className="mt-7 font-display text-2xl">{r.title}</h3>
            <p className="mt-3 font-sans text-sm leading-relaxed text-[#5C5349]">{r.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* 7. CUSTOMER REVIEWS */
const reviews = [
  `I had a great experience with ${BRAND_NAME}. The staff was very helpful and friendly, and the furniture I ordered was delivered on time and in perfect condition.`,
  `I would highly recommend ${BRAND_NAME} to anyone looking for high-quality furniture at a great price. I was very happy with my purchase.`,
  `The customer service at ${BRAND_NAME} was outstanding. I had a few questions about my order, and they were very responsive and helpful.`,
  `I was very impressed with the quality of the furniture I ordered from ${BRAND_NAME}. It is exactly what I was looking for.`,
];

function ReviewsSection() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + reviews.length) % reviews.length);
  return (
    <section className="bg-[#D8C7B1]/30 py-28">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className={eyebrow}>07 — CUSTOMER REVIEWS</p>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl">
          What Our Customers Say
        </h2>
        <div className="relative mt-14 min-h-52" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-display text-2xl italic leading-relaxed md:text-4xl">
                “{reviews[i]}”
              </p>
              <footer className="mt-8 font-sans text-xs tracking-widest text-[#6B4935] uppercase">
                MAHADEV P.V.C FURNITURE CUSTOMER
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            type="button"
            aria-label="Previous review"
            onClick={() => go(-1)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#292724] transition-colors hover:bg-[#292724] hover:text-[#F7F4EF]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <span className="font-sans text-sm font-medium">
            {i + 1} / {reviews.length}
          </span>
          <button
            type="button"
            aria-label="Next review"
            onClick={() => go(1)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#292724] transition-colors hover:bg-[#292724] hover:text-[#F7F4EF]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* 8. FAQ */
const faqs = [
  {
    q: `How can I contact ${BRAND_NAME}?`,
    a: `You can reach us by phone at ${PHONE}, by email at ${EMAIL}, on WhatsApp, or by visiting our showroom in Keshod.`,
  },
  {
    q: "Can I order furniture over the phone?",
    a: "Yes. Call us at +91 9408584557 during business hours and our team will guide you, answer your questions and make sure your order is placed accurately.",
  },
  {
    q: "Do you accept bulk orders?",
    a: "Certainly. We welcome bulk orders for homes, commercial spaces and events, and offer special pricing for large quantities.",
  },
  {
    q: "Can I customize furniture?",
    a: "Yes. Talk to us about sizes, finishes and fabrics, and we'll help you create pieces that suit your space.",
  },
  {
    q: "Where is your showroom located?",
    a: "Giriraj Udhyog Nagar – 2, Veraval Road, Sondarda, Keshod, Gujarat, India.",
  },
];

function FaqSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-6 py-28 lg:grid-cols-12">
      <div data-reveal className="lg:col-span-4">
        <p className={eyebrow}>08 — FAQ</p>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl">Questions, answered.</h2>
      </div>
      <Accordion type="single" collapsible className="lg:col-span-8">
        {faqs.map((f, i) => (
          <AccordionItem key={f.q} value={`f${i}`}>
            <AccordionTrigger className="py-6 text-left font-display text-xl font-normal hover:no-underline sm:text-2xl">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="pb-6 font-sans text-base text-[#5C5349]">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

/* 9. CONTACT US */
const homeContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{8,}$/, "Please enter a valid phone number"),
  message: z.string().trim().min(5, "Please write a short message"),
});

function HomeContactSection() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const inputCls =
    "mt-1 w-full border-b border-[#D8C7B1] bg-transparent py-3 font-sans text-base text-[#292724] outline-hidden focus:border-[#6B4935] sm:text-sm";

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const parsed = homeContactSchema.safeParse(Object.fromEntries(f));
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((x) => [String(x.path[0]), x.message])));
      return;
    }
    setErrors({});
    const text = `Hello ${BRAND_NAME},\nName: ${parsed.data.name}\nEmail: ${parsed.data.email}\nPhone: ${parsed.data.phone}\n${parsed.data.message}`;
    window.open(
      `https://wa.me/919408584557?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    toast.success("Opening WhatsApp to send your enquiry");
  }

  return (
    <section
      id="showroom"
      className="scroll-mt-20 border-t border-[#D8C7B1]/60 bg-[#D8C7B1]/25 py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-5">
          <p className={eyebrow}>09 — CONTACT US &amp; SHOWROOM</p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Let&apos;s Create a Space You&apos;ll Love.
          </h2>
          <p className="mt-5 font-sans text-base leading-relaxed text-[#5C5349]">
            Visit our Keshod showroom or send us a message about custom dimensions, finishes, or
            bulk orders.
          </p>

          <div className="mt-8 space-y-4 font-sans text-sm">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6B4935]" />
              <span>{ADDRESS}</span>
            </p>
            <a href={PHONE_HREF} className="flex items-center gap-3 hover:text-[#6B4935]">
              <Phone className="h-4 w-4 text-[#6B4935]" />
              <span>{PHONE}</span>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-3 break-all hover:text-[#6B4935]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#6B4935]" />
              <span>{EMAIL}</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <a href={MAPS_URL} target="_blank" rel="noreferrer" className={btnDark}>
              Directions <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className={btnLine}>
              WhatsApp Enquiry <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          data-reveal
          className="space-y-6 rounded-3xl border border-[#D8C7B1] bg-[#FCFBF8] p-8 shadow-[0_28px_60px_-28px_rgba(41,39,36,0.18)] sm:p-10 lg:col-span-7"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block font-sans text-xs font-medium tracking-[0.18em] text-[#6B4935] uppercase">
              Name
              <input name="name" type="text" placeholder="Your full name" className={inputCls} />
              {errors["name"] && (
                <span className="mt-1 block text-xs font-normal normal-case tracking-normal text-destructive">
                  {errors["name"]}
                </span>
              )}
            </label>
            <label className="block font-sans text-xs font-medium tracking-[0.18em] text-[#6B4935] uppercase">
              Email
              <input name="email" type="email" placeholder="you@example.com" className={inputCls} />
              {errors["email"] && (
                <span className="mt-1 block text-xs font-normal normal-case tracking-normal text-destructive">
                  {errors["email"]}
                </span>
              )}
            </label>
          </div>
          <label className="block font-sans text-xs font-medium tracking-[0.18em] text-[#6B4935] uppercase">
            Phone
            <input name="phone" type="tel" placeholder="+91 98765 43210" className={inputCls} />
            {errors["phone"] && (
              <span className="mt-1 block text-xs font-normal normal-case tracking-normal text-destructive">
                {errors["phone"]}
              </span>
            )}
          </label>
          <label className="block font-sans text-xs font-medium tracking-[0.18em] text-[#6B4935] uppercase">
            Message
            <textarea
              name="message"
              rows={3}
              placeholder="Tell us what furniture or interior pieces you're looking for..."
              className={inputCls}
            />
            {errors["message"] && (
              <span className="mt-1 block text-xs font-normal normal-case tracking-normal text-destructive">
                {errors["message"]}
              </span>
            )}
          </label>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2.5 bg-[#6B4935] py-4 font-sans text-xs font-medium tracking-[0.22em] text-[#F7F4EF] uppercase transition-colors hover:bg-[#292724]"
          >
            <span>Send Enquiry</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
