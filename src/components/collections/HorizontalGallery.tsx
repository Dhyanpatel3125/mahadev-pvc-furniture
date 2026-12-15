import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import type { ProductItem } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

interface HorizontalGalleryProps {
  products: ProductItem[];
  dark?: boolean;
}

/**
 * Responsive horizontal scrolling furniture gallery with snap navigation
 * and keyboard/mouse scroll buttons.
 */
export function HorizontalGallery({ products, dark = false }: HorizontalGalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const slideBy = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const btnCls = dark
    ? "border-[#F6F3ED]/30 text-[#F6F3ED] hover:bg-[#F6F3ED] hover:text-[#25221E]"
    : "border-[#25221E]/25 text-[#25221E] hover:bg-[#25221E] hover:text-[#F6F3ED]";

  return (
    <div className="relative mt-12 min-w-0 max-w-full overflow-hidden">
      <div className="mb-5 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => slideBy(-1)}
          aria-label="Scroll gallery left"
          className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${btnCls}`}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => slideBy(1)}
          aria-label="Scroll gallery right"
          className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${btnCls}`}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:thin]"
      >
        {products.map((product) => (
          <div
            key={product.slug}
            className="w-[84vw] shrink-0 snap-start sm:w-[62vw] md:w-[44vw] lg:w-[36vw] xl:w-[31rem]"
          >
            <ProductCard product={product} dark={dark} aspect="aspect-[4/3]" />
          </div>
        ))}
      </div>
    </div>
  );
}
