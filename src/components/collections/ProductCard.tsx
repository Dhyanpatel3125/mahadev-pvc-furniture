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
    ? "border-[#4E4237] bg-[#362E27] text-[#F7F4EF] hover:border-[#A8C5AC]/65 hover:shadow-[0_28px_56px_-24px_rgba(0,0,0,0.55)]"
    : "border-[#DFD6C7] bg-[#FFFFFF] text-[#292724] hover:border-[#3A5A40]/55 hover:shadow-[0_28px_56px_-24px_rgba(47,78,55,0.16)]";

  const mutedCls = dark ? "text-[#D8C7B1]" : "text-[#5C5349]";
  const eyebrowCls = dark ? "text-[#B8D0BC]" : "text-[#2F4E37]";
  const subTagCls = dark ? "text-[#D8C7B1]" : "text-[#5C5349]";
  const tagBg = dark
    ? "border-[#5B4D40] bg-[#29231D] text-[#E5E0D8]"
    : "border-[#C7D6C8] bg-[#EFF4EF] text-[#2F4E37]";

  return (
    <article
      data-col-reveal
      className={`service-cinema-card group flex flex-col overflow-hidden rounded-2xl border p-3.5 sm:p-4 ${
        dark ? "card-dark" : ""
      } ${cardSurface} ${className}`}
    >
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        aria-label={`View ${product.name}`}
        className={`service-photo-shell relative block overflow-hidden rounded-xl bg-[#EAE2D6] ${aspect}`}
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
          <p className={`font-nav text-[11px] font-semibold tracking-[0.2em] uppercase ${eyebrowCls}`}>
            {product.categoryName}
          </p>
          <span className={`font-nav text-[11px] font-medium ${subTagCls}`}>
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
              className={`inline-flex items-center gap-1.5 font-nav text-xs font-semibold tracking-[0.16em] uppercase transition-colors duration-300 ${
                dark ? "text-[#F7F4EF] hover:text-[#B8D0BC]" : "text-[#292724] hover:text-[#2F4E37]"
              }`}
            >
              <span>View Details</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <a
              href={whatsappLink(product.name)}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1 font-nav text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-300 ${
                dark ? "text-[#B8D0BC] hover:text-[#F7F4EF]" : "text-[#2F4E37] hover:text-[#233B29]"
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
