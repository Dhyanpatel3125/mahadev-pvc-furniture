import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * GSAP ScrollTrigger orchestration scoped to editorial pages.
 * Safely guards optional hero targets and respects prefers-reduced-motion.
 */
export function useCollectionsMotion(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const rootEl = scope.current;
    if (!rootEl) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      const ctx = gsap.context(() => {
        if (rootEl.querySelector("[data-col-hero-img]")) {
          gsap.fromTo(
            "[data-col-hero-img]",
            { scale: 1.12 },
            { scale: 1.0, duration: 2.6, ease: "power2.out" },
          );
        }

        if (rootEl.querySelector("[data-col-hero-text] > *")) {
          gsap.from("[data-col-hero-text] > *", {
            y: 36,
            opacity: 0,
            duration: 1.1,
            stagger: 0.14,
            ease: "power3.out",
            delay: 0.2,
          });
        }

        if (desktop && rootEl.querySelector("[data-col-hero-parallax]")) {
          gsap.to("[data-col-hero-parallax]", {
            yPercent: 14,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-col-hero]",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        gsap.utils.toArray<HTMLElement>("[data-col-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 44,
            opacity: 0,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-col-clip]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(14% 0% 14% 0%)", opacity: 0.7 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 1.35,
              ease: "power3.inOut",
              scrollTrigger: { trigger: el, start: "top 86%", once: true },
            },
          );
          const img = el.querySelector("img");
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.14 },
              {
                scale: 1,
                duration: 1.5,
                ease: "power3.out",
                scrollTrigger: { trigger: el, start: "top 86%", once: true },
              },
            );
          }
        });

        if (desktop) {
          gsap.utils.toArray<HTMLElement>("[data-col-parallax]").forEach((el) => {
            gsap.fromTo(
              el,
              { yPercent: -7 },
              {
                yPercent: 7,
                ease: "none",
                scrollTrigger: {
                  trigger: el.parentElement ?? el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });
        }

        gsap.utils.toArray<HTMLElement>("[data-col-num]").forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
          if (desktop) {
            gsap.to(el, {
              yPercent: -14,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest("section") ?? el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          }
        });
      }, rootEl);

      return () => ctx.revert();
    });

    return () => media.revert();
  }, [scope]);
}
