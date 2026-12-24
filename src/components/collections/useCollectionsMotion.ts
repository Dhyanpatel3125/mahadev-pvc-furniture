import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Silky 60 FPS GSAP ScrollTrigger orchestration for editorial sub-pages
 * (/about, /gallery, /collections, /collections/$category).
 * Tuned for both phones (touch, ignoreMobileResize, lighter transforms) and laptops.
 */
export function useCollectionsMotion(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const rootEl = scope.current;
    if (!rootEl) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      const slideY = desktop ? 36 : 22;
      const revealDur = desktop ? 0.92 : 0.72;
      const pendingNodes = new Set<HTMLElement>(
        gsap.utils.toArray<HTMLElement>("[data-col-reveal], [data-col-num]", rootEl),
      );

      const revealBatch = (nodes: Element[]) => {
        if (nodes.length === 0) return;
        for (const n of nodes) {
          if (n instanceof HTMLElement) pendingNodes.delete(n);
        }
        gsap.to(nodes, {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: revealDur,
          stagger: { each: 0.065, from: "start" },
          ease: "expo.out",
          force3D: true,
          clearProps: "transform",
        });
      };

      const ctx = gsap.context(() => {
        if (rootEl.querySelector("[data-col-hero-img]")) {
          gsap.fromTo(
            "[data-col-hero-img]",
            { scale: 1.09, force3D: true },
            {
              scale: 1.0,
              duration: desktop ? 2.2 : 1.4,
              ease: "power2.out",
              clearProps: "transform",
            },
          );
        }

        if (rootEl.querySelector("[data-col-hero-text] > *")) {
          gsap.fromTo(
            "[data-col-hero-text] > *",
            { y: desktop ? 18 : 10, force3D: true },
            {
              y: 0,
              duration: desktop ? 0.72 : 0.5,
              stagger: 0.06,
              ease: "expo.out",
              clearProps: "transform",
            },
          );
        }

        if (desktop && rootEl.querySelector("[data-col-hero-parallax]")) {
          gsap.to("[data-col-hero-parallax]", {
            yPercent: 12,
            force3D: true,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-col-hero]",
              start: "top top",
              end: "bottom top",
              scrub: 0.75,
            },
          });
        }

        // Batched wave reveal for smooth GPU card cascades (never hide above-the-fold LCP content)
        const vh = window.innerHeight || 900;
        const allRevealItems = gsap.utils.toArray<HTMLElement>("[data-col-reveal]");
        const belowFoldItems: HTMLElement[] = [];
        for (const node of allRevealItems) {
          if (node.getBoundingClientRect().top < vh * 0.95) {
            pendingNodes.delete(node);
          } else {
            belowFoldItems.push(node);
          }
        }
        if (belowFoldItems.length > 0) {
          gsap.set(belowFoldItems, { y: slideY, scale: 0.972, opacity: 0, force3D: true });
          ScrollTrigger.batch(belowFoldItems, {
            start: "top 92%",
            once: true,
            interval: 0.06,
            batchMax: 6,
            onEnter: revealBatch,
          });
        }

        // Smooth architectural clip-path unmasking (clears clipPath after settle)
        gsap.utils.toArray<HTMLElement>("[data-col-clip]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(10% 0% 10% 0%)", opacity: 0.75 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: desktop ? 1.1 : 0.8,
              ease: "power3.inOut",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                once: true,
                fastScrollEnd: true,
              },
            },
          );
          const img = el.querySelector("img");
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.1, force3D: true },
              {
                scale: 1,
                duration: desktop ? 1.2 : 0.9,
                ease: "expo.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: el,
                  start: "top 90%",
                  once: true,
                  fastScrollEnd: true,
                },
              },
            );
          }
        });

        // Desktop-only continuous parallax (keeps mobile touch scrolling buttery)
        if (desktop) {
          gsap.utils.toArray<HTMLElement>("[data-col-parallax]").forEach((el) => {
            gsap.fromTo(
              el,
              { yPercent: -6, force3D: true },
              {
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger: el.parentElement ?? el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              },
            );
          });
        }

        gsap.utils.toArray<HTMLElement>("[data-col-num]").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 24, opacity: 0, force3D: true },
            {
              y: 0,
              opacity: 1,
              duration: revealDur,
              ease: "expo.out",
              clearProps: "transform",
              onStart: () => {
                pendingNodes.delete(el);
              },
              scrollTrigger: {
                trigger: el,
                start: "top 92%",
                once: true,
                fastScrollEnd: true,
              },
            },
          );
          if (desktop) {
            gsap.to(el, {
              yPercent: -12,
              force3D: true,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest("section") ?? el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            });
          }
        });
      }, rootEl);

      // Lightweight RAF safety sweep so no cards ever stall invisible on fast flicks
      let rafId: number | null = null;
      const sweepVisible = () => {
        if (pendingNodes.size === 0) return;
        const vh = window.innerHeight || 900;
        const ready: HTMLElement[] = [];
        for (const node of pendingNodes) {
          if (node.getBoundingClientRect().top < vh * 0.96) {
            ready.push(node);
          }
        }
        if (ready.length > 0) revealBatch(ready);
        if (pendingNodes.size === 0) {
          window.removeEventListener("scroll", onScrollSafety);
        }
      };
      const onScrollSafety = () => {
        if (rafId !== null || pendingNodes.size === 0) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          sweepVisible();
        });
      };

      const onOrientation = () => {
        window.setTimeout(() => ScrollTrigger.refresh(), 180);
      };
      const refreshId = window.setTimeout(() => {
        ScrollTrigger.refresh();
        sweepVisible();
      }, 360);

      window.addEventListener("scroll", onScrollSafety, { passive: true });
      window.addEventListener("orientationchange", onOrientation);

      return () => {
        window.clearTimeout(refreshId);
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        window.removeEventListener("scroll", onScrollSafety);
        window.removeEventListener("orientationchange", onOrientation);
        ctx.revert();
      };
    });

    return () => media.revert();
  }, [scope]);
}
