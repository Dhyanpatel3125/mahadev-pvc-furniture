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
          <p className="font-nav text-xs font-semibold tracking-[0.3em] text-[#A47C54] uppercase">
            PRODUCT SHOWCASE
          </p>
          <h1 className="mt-4 font-display text-5xl">Piece not found</h1>
          <p className="mt-4 font-sans text-base text-[#82796E]">
            The furniture piece you&apos;re looking for could not be found. Browse our collections
            to explore available designs.
          </p>
          <Link
            to="/collections"
            className="mt-8 inline-flex items-center gap-2 bg-[#25221E] px-7 py-4 font-nav text-xs font-semibold tracking-[0.2em] text-[#F6F3ED] uppercase transition-colors hover:bg-[#A47C54]"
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
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
        className="mx-auto max-w-7xl px-6 pt-32 pb-28"
      >
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-10 flex flex-wrap items-center gap-2 font-nav text-xs tracking-[0.18em] text-[#82796E] uppercase"
        >
          <Link to="/" className="transition-colors hover:text-[#25221E]">
            Home
          </Link>
          <span>/</span>
          <Link to="/collections" className="transition-colors hover:text-[#25221E]">
            Collections
          </Link>
          <span>/</span>
          <Link
            to="/collections/$category"
            params={{ category: product.categorySlug }}
            className="transition-colors hover:text-[#25221E]"
          >
            {product.categoryName}
          </Link>
          <span>/</span>
          <span className="text-[#25221E]">{product.name}</span>
        </nav>

        {/* Main Product Presentation */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Large Main Image + Additional Product Gallery */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#E0D7C8] bg-[#EAE4DA] p-3 shadow-[0_24px_56px_-28px_rgba(37,34,30,0.2)] sm:p-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#DDD5C7] sm:aspect-[5/4]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage.src}
                    src={activeImage.src}
                    alt={activeImage.alt}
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
                          ? "border-[#25221E] bg-[#EAE4DA] ring-1 ring-[#25221E]"
                          : "border-[#E0D7C8] bg-[#FAF8F3] opacity-75 hover:opacity-100"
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
            <p className="font-nav text-xs font-semibold tracking-[0.28em] text-[#A47C54] uppercase">
              {product.categoryName} • {product.tagline}
            </p>

            <h1 className="mt-3 font-display text-4xl leading-[1.08] text-[#25221E] sm:text-5xl">
              {product.name}
            </h1>

            <p className="mt-6 font-sans text-base leading-relaxed text-[#585149] md:text-lg">
              {product.description}
            </p>

            {/* Available Materials & Finishes (only shown when provided) */}
            {product.materials && product.materials.length > 0 && (
              <div className="mt-8 rounded-2xl border border-[#DDD4C7] bg-[#FAF8F3] p-6">
                <p className="font-nav text-[11px] font-semibold tracking-[0.24em] text-[#A47C54] uppercase">
                  Materials &amp; Finishes
                </p>
                <ul className="mt-4 space-y-2.5">
                  {product.materials.map((mat) => (
                    <li
                      key={mat}
                      className="flex items-center gap-3 font-sans text-sm text-[#25221E]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#A47C54]" />
                      <span>{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 rounded-2xl border border-[#E3DBCE] bg-[#EAE4DA]/65 p-6">
              <p className="font-nav text-[11px] font-semibold tracking-[0.22em] text-[#25221E] uppercase">
                Custom Sizing &amp; Consultation
              </p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#6D645A]">
                {product.customizationNote}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
              <Link
                to="/contact"
                search={{ product: product.name }}
                className="inline-flex flex-1 items-center justify-center gap-2.5 bg-[#25221E] px-7 py-4 font-nav text-xs font-semibold tracking-[0.2em] text-[#F6F3ED] uppercase transition-colors duration-300 hover:bg-[#A47C54]"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappLink(product.name)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2.5 border border-[#25221E] px-7 py-4 font-nav text-xs font-semibold tracking-[0.2em] text-[#25221E] uppercase transition-colors duration-300 hover:bg-[#25221E] hover:text-[#F6F3ED]"
              >
                <span>WhatsApp Enquiry</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Related Products in the same Category */}
        {related.length > 0 && (
          <section className="mt-28 border-t border-[#DDD4C7] pt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-nav text-xs font-semibold tracking-[0.28em] text-[#A47C54] uppercase">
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

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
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
