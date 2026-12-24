import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { ProductCard } from "@/components/collections/ProductCard";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { getCategoryBySlug, getProductBySlug } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/products/$slug")({
  head: ({ params }) => {
    const product = getProductBySlug(params.slug);
    return {
      meta: [
        {
          title: product
            ? `${product.name} — MAHADEV P.V.C. FURNITURE, Vadodara`
            : "Product Not Found — MAHADEV P.V.C. FURNITURE",
        },
        {
          name: "description",
          content:
            product?.description ??
            "Explore handcrafted furniture pieces at MAHADEV P.V.C. FURNITURE in Manjalpur, Vadodara.",
        },
      ],
      ...(product
        ? {
            links: [
              {
                rel: "preload",
                as: "image",
                type: "image/webp",
                href: product.gallery[0]?.src ?? product.img,
                fetchPriority: "high" as const,
              },
            ],
          }
        : {}),
    };
  },
  component: ProductDetailsPage,
});

function ProductDetailsPage() {
  const { slug } = Route.useParams();
  const product = getProductBySlug(slug);
  const reduceMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F6F3ED] text-[#25221E]">
        <Navbar />
        <main className="mx-auto flex max-w-3xl flex-col items-center px-6 pt-44 pb-32 text-center">
          <p className="font-nav text-xs font-semibold tracking-[0.3em] text-[#2F4E37] uppercase">
            PRODUCT SHOWCASE
          </p>
          <h1 className="mt-4 font-display text-5xl">Piece not found</h1>
          <p className="mt-4 font-sans text-base text-[#5C5349]">
            The furniture piece you&apos;re looking for could not be found. Browse our collections
            to explore available designs.
          </p>
          <Link
            to="/collections"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#2F4E37] px-7 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#233B29]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Collections</span>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const gallery =
    product.gallery.length > 0 ? product.gallery : [{ src: product.img, alt: product.alt }];
  const activeImage = gallery[activeIdx] ?? gallery[0] ?? { src: product.img, alt: product.alt };
  const category = getCategoryBySlug(product.categorySlug);
  const related = category?.products.filter((p) => p.slug !== product.slug) ?? [];

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6F3ED] text-[#25221E]">
      <Navbar />
      <motion.main
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
        className="mx-auto max-w-7xl px-4 pt-24 pb-10 sm:px-6 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-28"
      >
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 font-nav text-xs tracking-[0.18em] text-[#5C5349] uppercase sm:mb-8 lg:mb-10"
        >
          <Link to="/" className="transition-colors hover:text-[#2F4E37]">
            Home
          </Link>
          <span>/</span>
          <Link to="/collections" className="transition-colors hover:text-[#2F4E37]">
            Services &amp; Collections
          </Link>
          <span>/</span>
          <Link
            to="/collections/$category"
            params={{ category: product.categorySlug }}
            className="transition-colors hover:text-[#2F4E37]"
          >
            {product.categoryName}
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#25221E]">{product.name}</span>
        </nav>

        {/* Main Product Presentation */}
        <div className="grid items-start gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: Large Main Image + Additional Product Gallery */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#E0D7C8] bg-[#EAE4DA] p-3 shadow-[0_24px_56px_-28px_rgba(37,34,30,0.2)] sm:p-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#DDD5C7] sm:aspect-[5/4]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={activeImage.src}
                    src={activeImage.src}
                    alt={activeImage.alt}
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                    initial={reduceMotion ? false : { opacity: 0.4, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    {...(!reduceMotion ? { exit: { opacity: 0.4 } } : {})}
                    transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
            </div>

            {gallery.length > 1 && (
              <div className="mt-5 grid grid-cols-3 gap-4 sm:grid-cols-4">
                {gallery.map((g, i) => {
                  const selected = i === activeIdx;
                  return (
                    <button
                      key={`${g.src}-${i}`}
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      aria-label={`View gallery photo ${i + 1} for ${product.name}`}
                      className={`group overflow-hidden rounded-xl border p-1.5 transition-all ${
                        selected
                          ? "border-[#2F4E37] bg-[#E9EFE9] ring-1 ring-[#2F4E37]"
                          : "border-[#E0D7C8] bg-[#FFFFFF] opacity-80 hover:opacity-100"
                      }`}
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-lg">
                        <img
                          src={g.src}
                          alt={g.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Editorial Details & Direct Enquiry */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <p className="font-nav text-xs font-semibold tracking-[0.28em] text-[#2F4E37] uppercase">
              {product.categoryName} • {product.tagline}
            </p>

            <h1 className="mt-3 font-display text-4xl leading-[1.08] text-[#25221E] sm:text-5xl">
              {product.name}
            </h1>

            <p className="mt-4 font-sans text-base leading-relaxed text-[#5C5349] sm:mt-6 md:text-lg">
              {product.description}
            </p>

            {/* Available Materials & Finishes (only shown when provided) */}
            {product.materials && product.materials.length > 0 && (
              <div className="mt-5 rounded-2xl border border-[#DFD6C7] bg-[#FFFFFF] p-4 sm:mt-8 sm:p-6">
                <p className="font-nav text-[11px] font-semibold tracking-[0.24em] text-[#2F4E37] uppercase">
                  Materials &amp; Finishes
                </p>
                <ul className="mt-4 space-y-2.5">
                  {product.materials.map((mat) => (
                    <li
                      key={mat}
                      className="flex items-center gap-3 font-sans text-sm text-[#25221E]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#2F4E37]" />
                      <span>{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-4 rounded-2xl border border-[#DFD6C7] bg-[#EFE8DC]/70 p-4 sm:mt-6 sm:p-6">
              <p className="font-nav text-[11px] font-semibold tracking-[0.22em] text-[#25221E] uppercase">
                Custom Sizing &amp; Consultation
              </p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#5C5349]">
                {product.customizationNote}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-3.5">
              <Link
                to="/contact"
                search={{ product: product.name }}
                className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-[#2F4E37] px-7 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase transition-colors duration-300 hover:bg-[#233B29]"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappLink(product.name)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full border border-[#2F4E37] bg-[#FFFFFF] px-7 py-3.5 font-nav text-xs font-semibold tracking-[0.2em] text-[#2F4E37] uppercase transition-colors duration-300 hover:bg-[#2F4E37] hover:text-[#FFFFFF]"
              >
                <span>WhatsApp Enquiry</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Related Products in the same Category */}
        {related.length > 0 && (
          <section className="mt-10 border-t border-[#DDD4C7] pt-8 sm:mt-16 sm:pt-12 lg:mt-28 lg:pt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-nav text-xs font-semibold tracking-[0.28em] text-[#2F4E37] uppercase">
                  CONTINUE EXPLORING
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl">
                  More in {product.categoryName}
                </h2>
              </div>
              <Link
                to="/collections/$category"
                params={{ category: product.categorySlug }}
                className="link-underline font-nav text-xs font-semibold tracking-[0.2em] uppercase"
              >
                View All {product.categoryName} →
              </Link>
            </div>

            <div className="mt-7 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-3 lg:gap-8">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </section>
        )}
      </motion.main>
      <Footer />
    </div>
  );
}
