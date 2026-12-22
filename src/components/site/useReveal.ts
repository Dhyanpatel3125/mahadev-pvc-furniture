import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Scroll animations: [data-reveal] fades up, [data-clip] unmasks, [data-parallax] drifts (desktop only).
export function useScrollAnimations(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!scope.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 38,
          opacity: 0,
          duration: 0.95,
          force3D: true,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 89%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(14% 0% 14% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.15,
            ease: "power3.inOut",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
        const img = el.querySelector("img");
        if (img && !el.hasAttribute("data-zoom"))
          gsap.fromTo(
            img,
            { scale: 1.14 },
            {
              scale: 1,
              duration: 1.25,
              force3D: true,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
      });
      // Zoom in as an image enters, zoom back out as it leaves.
      gsap.utils.toArray<HTMLElement>("[data-zoom]").forEach((frame) => {
        const img = frame.querySelector("img");
        if (!img) return;
        // One reversible timeline, measured from the unscaled frame.
        gsap
          .timeline({
            scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.65 },
          })
          .fromTo(img, { scale: 1.14, force3D: true }, { scale: 1, duration: 1, ease: "none" })
          .to(img, { scale: 1.1, duration: 1, ease: "none" });
      });
      if (desktop) {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -7, force3D: true },
            {
              yPercent: 7,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, scrub: 0.75 },
            },
          );
        });
      }
    }, scope);
    return () => ctx.revert();
  }, [scope]);
}
