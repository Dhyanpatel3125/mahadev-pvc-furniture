import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const REVEAL_SELECTOR = [
  "[data-reveal]",
  "[data-flow-left]",
  "[data-flow-right]",
  "[data-flow-wave]",
  "[data-stagger-item]",
  "[data-col-reveal]",
  "[data-cinema-text]",
].join(", ");

/**
 * Luxury cinematic post-3D scroll choreography (GSAP + ScrollTrigger):
 * - Strictly scoped away from the original 3D entrance (.homepage-hero / .tour-*)
 * - 3D stacked section scrolling ([data-cinema-stack]): previous chapter scales 1 -> 0.94
 *   with subtle <=2.6deg perspective tilt & shadow, fully reversible on scroll up
 * - Two-panel center-opening curtain transitions ([data-cinema-curtain])
 * - Horizontal scroll-linked gallery motion ([data-cinema-hrow="left|right"])
 * - Staggered column parallax depth ([data-cinema-depth-col])
 * - Directional side-screen reveals with subtle perspective ([data-flow-left|right])
 * - Image clip/curtain wipes, small-to-full reveals, sheen sweep & reversible [data-zoom]
 * - Line-by-line mask typography reveals ([data-cinema-text]) without touching text nodes
 * - Magnetic hover micro-interactions ([data-magnetic]) on desktop CTAs
 * - Respects prefers-reduced-motion & simplifies gracefully on mobile
 */
export function useScrollAnimations(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = scope.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const slideDist = desktop ? 64 : 28;
    const tiltDeg = desktop ? 2.6 : 0;

    const pendingNodes = new Set<HTMLElement>(gsap.utils.toArray<HTMLElement>(REVEAL_SELECTOR, el));

    const revealNodes = (nodes: Element[], delay = 0) => {
      if (nodes.length === 0) return;
      for (const n of nodes) {
        if (n instanceof HTMLElement) pendingNodes.delete(n);
      }
      gsap.to(nodes, {
        x: 0,
        y: 0,
        rotateY: 0,
        scale: 1,
        opacity: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.92,
        delay,
        stagger: { each: 0.06, from: "start" },
        force3D: true,
        clearProps: "transform,clipPath",
        ease: "expo.out",
      });
    };

    const magneticCleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      // =========================================================================
      // 01. SIGNATURE 3D STACKED SECTION SCROLLING (scale 1 -> 0.94, reversible)
      // =========================================================================
      const stackChapters = gsap.utils.toArray<HTMLElement>("[data-cinema-stack]");
      stackChapters.forEach((chapter, idx) => {
        const inner = chapter.querySelector<HTMLElement>(".cinema-chapter-inner");
        const nextChapter = stackChapters[idx + 1];
        if (!inner) return;

        // Gentle arrival lift on the incoming chapter (never traps opacity at 0)
        if (idx > 0) {
          gsap.fromTo(
            inner,
            { y: desktop ? 38 : 20 },
            {
              y: 0,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: chapter,
                start: "top bottom",
                end: "top 38%",
                scrub: 0.9,
              },
            },
          );
        }

        // Previous chapter scales gently 1 -> 0.94 with subtle perspective tilt as next slides up
        if (nextChapter) {
          gsap.fromTo(
            inner,
            {
              scale: 1,
              rotateX: 0,
              opacity: 1,
              transformPerspective: 1400,
              transformOrigin: "center bottom",
            },
            {
              scale: desktop ? 0.94 : 0.972,
              rotateX: tiltDeg,
              opacity: desktop ? 0.88 : 0.94,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: nextChapter,
                start: "top bottom",
                end: "top 18%",
                scrub: 1.0,
              },
            },
          );
        }
      });

      // =========================================================================
      // 02. TWO-PANEL CENTER-OPENING CURTAIN TRANSITIONS (brand-coloured panels)
      // =========================================================================
      gsap.utils.toArray<HTMLElement>("[data-cinema-curtain]").forEach((chapter) => {
        const leftPanel = chapter.querySelector<HTMLElement>("[data-curtain-panel-left]");
        const rightPanel = chapter.querySelector<HTMLElement>("[data-curtain-panel-right]");
        const layer = chapter.querySelector<HTMLElement>(".cinema-curtain-layer");
        if (!leftPanel || !rightPanel || !layer) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: chapter,
            start: "top 86%",
            once: true,
            fastScrollEnd: true,
          },
          onComplete: () => {
            layer.style.display = "none";
          },
        });

        tl.to(
          leftPanel,
          {
            xPercent: -104,
            duration: 1.08,
            ease: "power3.inOut",
            force3D: true,
          },
          0,
        ).to(
          rightPanel,
          {
            xPercent: 104,
            duration: 1.08,
            ease: "power3.inOut",
            force3D: true,
          },
          0,
        );
      });

      // =========================================================================
      // 03. HORIZONTAL SCROLL-LINKED GALLERY MOTION (desktop)
      // =========================================================================
      if (desktop) {
        gsap.utils.toArray<HTMLElement>("[data-cinema-hrow]").forEach((row) => {
          const dir = row.getAttribute("data-cinema-hrow") === "right" ? 1 : -1;
          gsap.fromTo(
            row,
            { x: dir * -32, force3D: true },
            {
              x: dir * 24,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.05,
              },
            },
          );
        });

        // Subtle lookbook column depth parallax on 3-column Featured / Collection grids
        gsap.utils.toArray<HTMLElement>("[data-cinema-depth-col]").forEach((col, i) => {
          const offset = i % 3 === 1 ? -28 : 14;
          gsap.fromTo(
            col,
            { y: -offset * 0.45, force3D: true },
            {
              y: offset,
              ease: "none",
              scrollTrigger: {
                trigger: col.parentElement ?? col,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.0,
              },
            },
          );
        });
      }

      // =========================================================================
      // 04. LINE-BY-LINE MASK TYPOGRAPHY REVEAL (preserves text nodes & fonts)
      // =========================================================================
      gsap.utils.toArray<HTMLElement>("[data-cinema-text]").forEach((block) => {
        const lines = Array.from(block.children).filter(
          (child): child is HTMLElement =>
            child instanceof HTMLElement && !child.hasAttribute("data-line-grow-left"),
        );
        if (lines.length === 0) {
          pendingNodes.delete(block);
          return;
        }
        gsap.fromTo(
          lines,
          {
            y: 26,
            opacity: 0,
            clipPath: "inset(0% 0% 100% 0%)",
            force3D: true,
          },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.95,
            stagger: 0.06,
            ease: "expo.out",
            clearProps: "transform,clipPath",
            onStart: () => {
              pendingNodes.delete(block);
            },
            scrollTrigger: {
              trigger: block,
              start: "top 90%",
              once: true,
              fastScrollEnd: true,
            },
          },
        );
      });

      // =========================================================================
      // 05. STANDARD VERTICAL REVEAL
      // =========================================================================
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((node) => {
        gsap.fromTo(
          node,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            force3D: true,
            clearProps: "transform",
            ease: "expo.out",
            onStart: () => {
              pendingNodes.delete(node);
            },
            scrollTrigger: {
              trigger: node,
              start: "top 92%",
              once: true,
              fastScrollEnd: true,
            },
          },
        );
      });

      // =========================================================================
      // 06. SPLIT-SCREEN SIDE REVEALS WITH SUBTLE PERSPECTIVE (<= 3deg)
      // =========================================================================
      gsap.utils.toArray<HTMLElement>("[data-flow-left]").forEach((node) => {
        gsap.fromTo(
          node,
          {
            x: -slideDist,
            rotateY: desktop ? 2.8 : 0,
            opacity: 0,
            transformPerspective: 1400,
          },
          {
            x: 0,
            rotateY: 0,
            opacity: 1,
            duration: 1.0,
            force3D: true,
            clearProps: "transform",
            ease: "expo.out",
            onStart: () => {
              pendingNodes.delete(node);
            },
            scrollTrigger: {
              trigger: node,
              start: "top 92%",
              once: true,
              fastScrollEnd: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-flow-right]").forEach((node) => {
        gsap.fromTo(
          node,
          {
            x: slideDist,
            rotateY: desktop ? -2.8 : 0,
            opacity: 0,
            transformPerspective: 1400,
          },
          {
            x: 0,
            rotateY: 0,
            opacity: 1,
            duration: 1.0,
            force3D: true,
            clearProps: "transform",
            ease: "expo.out",
            onStart: () => {
              pendingNodes.delete(node);
            },
            scrollTrigger: {
              trigger: node,
              start: "top 92%",
              once: true,
              fastScrollEnd: true,
            },
          },
        );
      });

      // =========================================================================
      // 07. STAGGERED WAVE CARDS, PILLARS & PRODUCT CARDS
      // =========================================================================
      const waveItems = gsap.utils.toArray<HTMLElement>("[data-flow-wave]");
      if (waveItems.length > 0) {
        gsap.set(waveItems, {
          x: desktop ? -28 : -12,
          y: 28,
          scale: 0.96,
          opacity: 0,
          force3D: true,
        });
        ScrollTrigger.batch(waveItems, {
          start: "top 92%",
          once: true,
          interval: 0.06,
          batchMax: 6,
          onEnter: (batch) => revealNodes(batch),
        });
      }

      const staggerItems = gsap.utils.toArray<HTMLElement>(
        "[data-stagger-item], [data-col-reveal]",
      );
      if (staggerItems.length > 0) {
        gsap.set(staggerItems, {
          x: desktop ? 22 : 0,
          y: 28,
          scale: 0.965,
          opacity: 0,
          force3D: true,
        });
        ScrollTrigger.batch(staggerItems, {
          start: "top 92%",
          once: true,
          interval: 0.06,
          batchMax: 6,
          onEnter: (batch) => revealNodes(batch),
        });
      }

      // =========================================================================
      // 08. EXPANDING ARCHITECTURAL CHAMPAGNE-GOLD RULES
      // =========================================================================
      gsap.utils.toArray<HTMLElement>("[data-line-grow]").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0, transformOrigin: "center center" },
          {
            scaleX: 1,
            duration: 1.05,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: line,
              start: "top 92%",
              once: true,
              fastScrollEnd: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-line-grow-left]").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.95,
            ease: "expo.out",
            scrollTrigger: {
              trigger: line,
              start: "top 92%",
              once: true,
              fastScrollEnd: true,
            },
          },
        );
      });

      // =========================================================================
      // 09. IMAGE EXPANSION, DIRECTIONAL CURTAINS & SHEEN SWEEP
      // =========================================================================
      const setupCurtain = (selector: string, dir: "left" | "right") => {
        gsap.utils.toArray<HTMLElement>(selector).forEach((node) => {
          const fromClip = dir === "left" ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)";
          const fromX = dir === "left" ? -30 : 30;
          gsap.fromTo(
            node,
            { clipPath: fromClip, x: fromX, scale: 0.94, opacity: 0.45 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              x: 0,
              scale: 1,
              opacity: 1,
              duration: 1.15,
              ease: "power3.inOut",
              clearProps: "clipPath,transform",
              onStart: () => {
                node.classList.add("is-flow-lit");
              },
              scrollTrigger: {
                trigger: node,
                start: "top 90%",
                once: true,
                fastScrollEnd: true,
              },
            },
          );
          const img = node.querySelector("img");
          if (img && !node.hasAttribute("data-zoom")) {
            gsap.fromTo(
              img,
              { scale: 1.14 },
              {
                scale: 1,
                duration: 1.2,
                force3D: true,
                clearProps: "transform",
                ease: "expo.out",
                scrollTrigger: {
                  trigger: node,
                  start: "top 90%",
                  once: true,
                  fastScrollEnd: true,
                },
              },
            );
          }
        });
      };

      setupCurtain("[data-curtain-left]", "left");
      setupCurtain("[data-curtain-right]", "right");

      // Small-frame to full-frame clip reveal (existing [data-clip])
      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((node) => {
        gsap.fromTo(
          node,
          { clipPath: "inset(10% 6% 10% 6%)", scale: 0.95 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 1.1,
            ease: "power3.inOut",
            clearProps: "clipPath,transform",
            scrollTrigger: {
              trigger: node,
              start: "top 92%",
              once: true,
              fastScrollEnd: true,
            },
          },
        );
        const img = node.querySelector("img");
        if (img && !node.hasAttribute("data-zoom")) {
          gsap.fromTo(
            img,
            { scale: 1.12 },
            {
              scale: 1,
              duration: 1.2,
              force3D: true,
              clearProps: "transform",
              ease: "expo.out",
              scrollTrigger: {
                trigger: node,
                start: "top 92%",
                once: true,
                fastScrollEnd: true,
              },
            },
          );
        }
      });

      // Reversible scroll-linked photo zoom (one timeline, measured from unscaled frame)
      gsap.utils.toArray<HTMLElement>("[data-zoom]").forEach((frame) => {
        const img = frame.querySelector("img");
        if (!img) return;
        gsap
          .timeline({
            scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.8 },
          })
          .fromTo(img, { scale: 1.12, force3D: true }, { scale: 1, duration: 1, ease: "none" })
          .to(img, { scale: 1.08, duration: 1, ease: "none" });
      });

      // Depth-based desktop vertical parallax drift
      if (desktop) {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((node) => {
          gsap.fromTo(
            node,
            { yPercent: -6, force3D: true },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: node.parentElement, scrub: 0.85 },
            },
          );
        });
      }

      // =========================================================================
      // 10. SUBTLE MAGNETIC HOVER MICRO-INTERACTIONS (desktop fine-pointer only)
      // =========================================================================
      if (desktop && finePointer) {
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((btn) => {
          const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
          const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

          const onMove = (e: PointerEvent) => {
            const rect = btn.getBoundingClientRect();
            const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
            const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
            xTo(Math.max(-6, Math.min(6, dx * 6)));
            yTo(Math.max(-5, Math.min(5, dy * 5)));
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          btn.addEventListener("pointermove", onMove);
          btn.addEventListener("pointerleave", onLeave);
          magneticCleanups.push(() => {
            btn.removeEventListener("pointermove", onMove);
            btn.removeEventListener("pointerleave", onLeave);
          });
        });
      }
    }, el);

    // Lightweight RAF-throttled safety sweep so nothing stays invisible after fast scrolls
    // or hash jumps, automatically detaching once all nodes have revealed.
    let rafId: number | null = null;
    const sweepVisible = (thresholdRatio: number) => {
      if (pendingNodes.size === 0) return;
      const vh = window.innerHeight || 900;
      const ready: HTMLElement[] = [];
      for (const node of pendingNodes) {
        const rect = node.getBoundingClientRect();
        if (rect.top < vh * thresholdRatio) {
          ready.push(node);
        }
      }
      if (ready.length > 0) {
        const extraChildren: Element[] = [];
        for (const node of ready) {
          if (node.hasAttribute("data-cinema-text")) {
            extraChildren.push(...Array.from(node.children));
          }
        }
        revealNodes([...ready, ...extraChildren]);
      }
      if (pendingNodes.size === 0) {
        window.removeEventListener("scroll", onScrollSafety);
      }
    };

    const onScrollSafety = () => {
      if (rafId !== null || pendingNodes.size === 0) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        sweepVisible(0.96);
      });
    };

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
      sweepVisible(0.96);
    }, 420);

    window.addEventListener("scroll", onScrollSafety, { passive: true });

    return () => {
      window.clearTimeout(refreshId);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollSafety);
      for (const clean of magneticCleanups) clean();
      ctx.revert();
    };
  }, [scope]);
}
