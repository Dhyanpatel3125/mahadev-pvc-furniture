import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProductItem } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";

interface ProductCardProps {
  product: ProductItem;
  dark?: boolean;
  aspect?: string;
  className?: string;
}

/**
 * Editorial furniture product card:
 * - Large photography with hover zoom
 * - Product name, category, short description, and material/finish notes when provided
 * - View Details (/products/:slug) and Enquire on WhatsApp actions
 * - Zero invented prices or specifications
 */
export function ProductCard({
  product,
  dark = false,
  aspect = "aspect-[4/5]",
  className = "",
}: ProductCardProps) {
  const cardSurface = dark
    ? "border-[#4E4237] bg-[#362E27] text-[#F7F4EF] hover:border-[#C5A46D]/65 hover:shadow-[0_28px_56px_-24px_rgba(0,0,0,0.55)]"
    : "border-[#D8C7B1]/70 bg-[#FCFBF8] text-[#292724] hover:border-[#C5A46D] hover:shadow-[0_28px_56px_-24px_rgba(41,39,36,0.2)]";

  const mutedCls = dark ? "text-[#D8C7B1]" : "text-[#6E655B]";
  const tagBg = dark
    ? "border-[#5B4D40] bg-[#29231D] text-[#D8C7B1]"
    : "border-[#D8C7B1] bg-[#F7F4EF] text-[#6B4935]";

  return (
    <article
      data-col-reveal
      className={`group flex flex-col overflow-hidden rounded-2xl border p-3.5 transition-all duration-500 ease-out hover:-translate-y-1.5 sm:p-4 ${cardSurface} ${className}`}
    >
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        aria-label={`View ${product.name}`}
        className={`relative block overflow-hidden rounded-xl bg-[#EAE2D6] ${aspect}`}
      >
        <img
          src={product.img}
          alt={product.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#292724]/38 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </Link>

      <div className="flex flex-1 flex-col px-1 pt-5 pb-1">
        <div className="flex items-center justify-between gap-2">
          <p className="font-sans text-[11px] font-medium tracking-[0.22em] text-[#C5A46D] uppercase">
            {product.categoryName}
          </p>
          <span className="font-sans text-[11px] text-[#6B4935]/80 dark:text-[#D8C7B1]">
            {product.tagline}
          </span>
        </div>

        <Link to="/products/$slug" params={{ slug: product.slug }} className="mt-1.5 block">
          <h3 className="font-display text-2xl leading-snug transition-transform duration-500 ease-out group-hover:translate-x-1 sm:text-[1.6rem]">
            {product.name}
          </h3>
        </Link>

        <p className={`mt-2 line-clamp-2 font-sans text-sm leading-relaxed ${mutedCls}`}>
          {product.description}
        </p>

        {product.materials && product.materials.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {product.materials.slice(0, 2).map((mat) => (
              <span
                key={mat}
                className={`rounded-full border px-2.5 py-0.5 font-sans text-[10px] font-medium tracking-[0.12em] ${tagBg}`}
              >
                {mat}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-current/10 pt-4">
            <Link
              to="/products/$slug"
              params={{ slug: product.slug }}
              className="inline-flex items-center gap-1.5 font-sans text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-300 hover:text-[#C5A46D]"
            >
              <span>View Details</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <a
              href={whatsappLink(product.name)}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1 font-sans text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-300 ${
                dark ? "text-[#C5A46D] hover:text-[#F7F4EF]" : "text-[#6B4935] hover:text-[#C5A46D]"
              }`}
            >
              <span>Enquire on WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
