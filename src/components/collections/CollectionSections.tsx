import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CATEGORIES, type CategoryCollection } from "@/lib/catalog";
import { BRAND_NAME, whatsappLink } from "@/lib/site";
import { HorizontalGallery } from "./HorizontalGallery";
import { ProductCard } from "./ProductCard";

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
    section: "bg-[#F7F4EF] text-[#292724]",
    heading: "text-[#292724]",
    lead: "text-[#6E655B]",
    num: "text-[#292724]/[0.06]",
    btn: "border-[#6B4935] bg-[#6B4935] text-[#F7F4EF] hover:bg-[#C5A46D] hover:border-[#C5A46D] hover:text-[#292724]",
    dark: false,
  },
  beige: {
    section: "bg-[#D8C7B1]/35 text-[#292724]",
    heading: "text-[#292724]",
    lead: "text-[#5C5349]",
    num: "text-[#292724]/[0.06]",
    btn: "border-[#6B4935] bg-[#6B4935] text-[#F7F4EF] hover:bg-[#C5A46D] hover:border-[#C5A46D] hover:text-[#292724]",
    dark: false,
  },
  walnut: {
    section: "bg-[#292724] text-[#F7F4EF]",
    heading: "text-[#F7F4EF]",
    lead: "text-[#D8C7B1]",
    num: "text-[#F7F4EF]/[0.07]",
    btn: "border-[#C5A46D] bg-[#C5A46D] text-[#292724] hover:bg-[#F7F4EF] hover:border-[#F7F4EF]",
    dark: true,
  },
};

function CategorySection({ category }: { category: CategoryCollection }) {
  const theme = THEME_STYLES[category.theme];

  return (
    <section
      id={category.slug}
      className={`relative scroll-mt-36 overflow-hidden py-24 sm:py-32 ${theme.section}`}
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header with animated category number & Playfair Display heading */}
        <div className="relative">
          <span
            data-col-num
            aria-hidden="true"
            className={`pointer-events-none select-none font-display text-[7.5rem] leading-none font-normal sm:text-[10rem] lg:text-[12rem] absolute -top-10 right-0 hidden md:block ${theme.num}`}
          >
            {category.number}
          </span>

          <div data-col-reveal className="relative z-10 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-nav text-xs font-semibold tracking-[0.3em] text-[#A47C54] uppercase">
                {category.number} — {category.name}
              </p>
              <h2
                className={`mt-4 font-display text-4xl leading-[1.06] sm:text-5xl md:text-6xl ${theme.heading}`}
              >
                {category.headline}
              </h2>
              <p className="mt-2 font-nav text-xs font-medium tracking-[0.22em] text-[#A47C54] uppercase">
                {category.subtitle}
              </p>
            </div>

            <div className="lg:col-span-5">
              <p className={`font-sans text-base leading-relaxed md:text-lg ${theme.lead}`}>
                {category.description}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Link
                  to="/collections/$category"
                  params={{ category: category.slug }}
                  className={`inline-flex items-center gap-3 border px-7 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 ${theme.btn}`}
                >
                  <span>Explore {category.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  search={{ product: category.name }}
                  className={`link-underline inline-flex items-center gap-1.5 font-nav text-xs font-semibold tracking-[0.18em] uppercase ${theme.heading}`}
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A47C54]" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Large Cinematic Category Banner */}
        <div data-col-reveal className="mt-14">
          <Link
            to="/collections/$category"
            params={{ category: category.slug }}
            className="group relative block overflow-hidden rounded-3xl border border-current/10"
          >
            <div data-col-clip className="relative aspect-[16/10] overflow-hidden md:aspect-[21/9]">
              <img
                data-col-parallax
                src={category.bannerImg}
                alt={category.bannerAlt}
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
                    {category.products.length} Curated{" "}
                    {category.products.length === 1 ? "Piece" : "Pieces"}
                  </p>
                  <h3 className="mt-1 font-display text-3xl text-[#F6F3ED] sm:text-4xl">
                    {category.name} Collection
                  </h3>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#F6F3ED]/30 bg-[#25221E]/65 px-5 py-2.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#F6F3ED] uppercase backdrop-blur-sm transition-colors group-hover:border-[#A47C54] group-hover:bg-[#A47C54]">
                  <span>Open {category.name} Page</span>
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* Alternating Product Grid & Horizontal Furniture Showcase */}
        {category.layout === "horizontal" ? (
          <HorizontalGallery products={category.products} dark={theme.dark} />
        ) : (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {category.products.map((product, idx) => (
              <ProductCard
                key={product.slug}
                product={product}
                dark={theme.dark}
                className={idx === 1 && category.products.length >= 3 ? "lg:mt-10" : ""}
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
      {CATEGORIES.map((category) => (
        <CategorySection key={category.slug} category={category} />
      ))}

      {/* Bespoke Showroom Consultation Closing Band */}
      <section className="border-t border-[#DDD4C7] bg-[#F6F3ED] py-24 sm:py-28">
        <div data-col-reveal className="mx-auto max-w-4xl px-6 text-center">
          <p className="font-nav text-xs font-semibold tracking-[0.32em] text-[#A47C54] uppercase">
            BESPOKE CONSULTATION
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-[#25221E] sm:text-5xl md:text-6xl">
            Tailored Dimensions, Woods &amp; Fabrics for Your Space.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-sans text-base leading-relaxed text-[#82796E] md:text-lg">
            Every collection piece can be customized to your room proportions and material palette.
            Visit our Keshod showroom or speak directly with our design team.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              search={{ product: "Custom Furniture Consultation" }}
              className="inline-flex items-center gap-2.5 bg-[#25221E] px-8 py-4 font-nav text-xs font-semibold tracking-[0.2em] text-[#F6F3ED] uppercase transition-colors duration-300 hover:bg-[#A47C54]"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappLink(`${BRAND_NAME} Collections`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 border border-[#25221E] px-8 py-4 font-nav text-xs font-semibold tracking-[0.2em] text-[#25221E] uppercase transition-colors duration-300 hover:bg-[#25221E] hover:text-[#F6F3ED]"
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
