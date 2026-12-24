import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { CATEGORIES, type CategoryCollection, type ProductItem } from "@/lib/catalog";
import { BRAND_NAME, whatsappLink } from "@/lib/site";
import { HorizontalGallery } from "./HorizontalGallery";
import { ProductCard } from "./ProductCard";

const SAFE_EDITORIAL_IMAGE_MAP: Record<string, { img: string; alt?: string }> = {
  "/images/col-coffee-table.webp": {
    img: "/images/diningtable.webp",
    alt: "Solid wood centerpiece dining and living table crafted in warm natural finish",
  },
  "/images/col-travertine-table.webp": {
    img: "/images/tour-living.webp",
    alt: "Solid walnut center table framed by sculptural curved timber armchairs",
  },
  "/images/col-interior-foyer.webp": {
    img: "/images/service-editorial-pvc.webp",
    alt: "Bespoke fluted walnut and matte cream modular wall cabinetry with warm lighting",
  },
};

function sanitizeProductForServicesPage(product: ProductItem): ProductItem {
  const mapped = SAFE_EDITORIAL_IMAGE_MAP[product.img];
  if (!mapped) return product;
  return {
    ...product,
    img: mapped.img,
    alt: mapped.alt ?? product.alt,
  };
}

function sanitizeCategoryForServicesPage(category: CategoryCollection): CategoryCollection {
  const mappedBanner = SAFE_EDITORIAL_IMAGE_MAP[category.bannerImg];
  return {
    ...category,
    bannerImg: mappedBanner ? mappedBanner.img : category.bannerImg,
    bannerAlt: mappedBanner?.alt ?? category.bannerAlt,
    products: category.products.map(sanitizeProductForServicesPage),
  };
}

const THEME_STYLES: Record<
  CategoryCollection["theme"],
  {
    section: string;
    heading: string;
    lead: string;
    num: string;
    btn: string;
    dark: boolean;
  }
> = {
  ivory: {
    section: "bg-[#F6F3ED] text-[#292724]",
    heading: "text-[#292724]",
    lead: "text-[#5C5349]",
    num: "text-[#292724]/[0.06]",
    btn: "border-[#2F4E37] bg-[#2F4E37] text-[#FFFFFF] hover:bg-[#233B29] hover:border-[#233B29]",
    dark: false,
  },
  beige: {
    section: "bg-[#EFE8DC]/65 text-[#292724]",
    heading: "text-[#292724]",
    lead: "text-[#5C5349]",
    num: "text-[#292724]/[0.06]",
    btn: "border-[#2F4E37] bg-[#2F4E37] text-[#FFFFFF] hover:bg-[#233B29] hover:border-[#233B29]",
    dark: false,
  },
  walnut: {
    section: "bg-[#292724] text-[#F7F4EF]",
    heading: "text-[#F7F4EF]",
    lead: "text-[#D8C7B1]",
    num: "text-[#F7F4EF]/[0.07]",
    btn: "border-[#FAF7F2] bg-[#FAF7F2] text-[#292724] hover:bg-[#2F4E37] hover:border-[#2F4E37] hover:text-[#FFFFFF]",
    dark: true,
  },
};

function CategorySection({ category }: { category: CategoryCollection }) {
  const safeCategory = sanitizeCategoryForServicesPage(category);
  const theme = THEME_STYLES[safeCategory.theme];

  return (
    <section
      id={safeCategory.slug}
      className={`relative scroll-mt-36 overflow-hidden border-t border-current/10 py-10 sm:py-16 lg:py-28 ${theme.section}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative">
          <span
            data-col-num
            aria-hidden="true"
            className={`pointer-events-none select-none font-display text-[7.5rem] leading-none font-normal sm:text-[10rem] lg:text-[12rem] absolute -top-10 right-0 hidden md:block ${theme.num}`}
          >
            {safeCategory.number}
          </span>

          <div data-col-reveal className="relative z-10 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p
                className={`font-nav text-xs font-semibold tracking-[0.3em] uppercase ${
                  theme.dark ? "text-[#B8D0BC]" : "text-[#2F4E37]"
                }`}
              >
                {safeCategory.number} — {safeCategory.name}
              </p>
              <h2
                className={`mt-4 font-display text-4xl leading-[1.06] sm:text-5xl md:text-6xl ${theme.heading}`}
              >
                {safeCategory.headline}
              </h2>
              <p
                className={`mt-2 font-nav text-xs font-medium tracking-[0.22em] uppercase ${
                  theme.dark ? "text-[#D8C7B1]" : "text-[#5C5349]"
                }`}
              >
                {safeCategory.subtitle}
              </p>
            </div>

            <div className="lg:col-span-5">
              <p className={`font-nav text-base leading-relaxed md:text-lg ${theme.lead}`}>
                {safeCategory.description}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/collections/$category"
                  params={{ category: safeCategory.slug }}
                  className={`inline-flex items-center gap-3 rounded-full border px-6 py-3 font-nav text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 ${theme.btn}`}
                >
                  <span>Explore {safeCategory.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  search={{ product: safeCategory.name }}
                  className={`link-underline inline-flex items-center gap-1.5 font-nav text-xs font-semibold tracking-[0.18em] uppercase ${theme.heading}`}
                >
                  <span>Enquire</span>
                  <ArrowUpRight
                    className={`h-3.5 w-3.5 ${theme.dark ? "text-[#B8D0BC]" : "text-[#2F4E37]"}`}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div data-col-reveal className="mt-7 sm:mt-10 lg:mt-14">
          <Link
            to="/collections/$category"
            params={{ category: safeCategory.slug }}
            className="group relative block overflow-hidden rounded-3xl border border-current/10"
          >
            <div data-col-clip className="relative aspect-[16/10] overflow-hidden md:aspect-[21/9]">
              <img
                data-col-parallax
                src={safeCategory.bannerImg}
                alt={safeCategory.bannerAlt}
                loading="lazy"
                className="h-[115%] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#25221E]/75 via-[#25221E]/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-10">
                <div>
                  <p className="font-nav text-[11px] font-semibold tracking-[0.26em] text-[#EAE4DA]/80 uppercase">
                    {safeCategory.products.length} Curated{" "}
                    {safeCategory.products.length === 1 ? "Piece" : "Pieces"}
                  </p>
                  <h3 className="mt-1 font-display text-3xl text-[#F6F3ED] sm:text-4xl">
                    {safeCategory.name}
                  </h3>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#F6F3ED]/30 bg-[#25221E]/75 px-5 py-2.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#F6F3ED] uppercase backdrop-blur-sm transition-colors group-hover:border-[#2F4E37] group-hover:bg-[#2F4E37]">
                  <span>View Collection</span>
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
        </div>

        {safeCategory.layout === "horizontal" ? (
          <HorizontalGallery products={safeCategory.products} dark={theme.dark} />
        ) : (
          <div className="mt-7 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-3 lg:gap-8">
            {safeCategory.products.map((product, idx) => (
              <ProductCard
                key={product.slug}
                product={product}
                dark={theme.dark}
                className={idx === 1 && safeCategory.products.length >= 3 ? "lg:mt-10" : ""}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function CollectionSections() {
  return (
    <>
      <div className="border-t border-[#DDD4C7] bg-[#EFE8DC]/55 py-10 text-center text-[#292724] sm:py-12 lg:py-16">
        <div data-col-reveal className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="font-nav text-xs font-semibold tracking-[0.3em] text-[#2F4E37] uppercase">
            CURATED PRODUCT CATALOG
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">
            Explore Signature Furniture Categories
          </h2>
          <p className="mt-3 font-nav text-sm leading-relaxed text-[#5C5349] sm:text-base">
            Browse made-to-order chairs, tables, modular kitchens, workspace systems, and fitted
            wardrobes alongside our core architectural services above.
          </p>
        </div>
      </div>

      {CATEGORIES.map((category) => (
        <CategorySection key={category.slug} category={category} />
      ))}

      {/* Bespoke Showroom Consultation Closing Band */}
      <section className="border-t border-[#DDD4C7] bg-[#F6F3ED] py-10 sm:py-16 lg:py-28">
        <div data-col-reveal className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="font-nav text-xs font-semibold tracking-[0.32em] text-[#2F4E37] uppercase">
            BESPOKE CONSULTATION
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-[#292724] sm:text-5xl md:text-6xl">
            Tailored Dimensions, Woods &amp; Profiles for Your Space.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-nav text-base leading-relaxed text-[#5C5349] md:text-lg">
            Every PVC cabinet, aluminium door, CNC partition, and custom piece is fabricated to your
            exact site measurements. Visit our Manjalpur, Vadodara workshop or chat with our team.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              search={{ product: "Custom Furniture & Fabrication Consultation" }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#2F4E37] px-8 py-4 font-nav text-xs font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase transition-colors duration-300 hover:bg-[#233B29]"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappLink(`${BRAND_NAME} Services`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#2F4E37] bg-[#FFFFFF] px-8 py-4 font-nav text-xs font-semibold tracking-[0.2em] text-[#2F4E37] uppercase transition-colors duration-300 hover:bg-[#2F4E37] hover:text-[#FFFFFF]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
