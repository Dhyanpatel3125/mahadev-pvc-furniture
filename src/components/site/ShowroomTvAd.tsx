import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { loadSharedMahadevLogo } from "./sharedLogo";

interface TvSlide {
  kind: "brand" | "photo" | "cta";
  src?: string;
  tag: string;
  title: string;
  subtitle: string;
  panX: number;
  panY: number;
  accent: string;
}

const TV_SLIDES: readonly TvSlide[] = [
  {
    kind: "brand",
    tag: "OFFICIAL COMMERCIAL",
    title: "MAHADEV P.V.C. FURNITURE",
    subtitle: "Kitchen Point & Aluminium Furniture \u2022 Vadodara",
    panX: 0,
    panY: 0,
    accent: "#f0cc78",
  },
  {
    kind: "photo",
    src: "/images/service-pvc-kitchen-editorial.webp",
    tag: "01 \u2022 MODULAR KITCHENS",
    title: "PVC Modular Kitchen",
    subtitle: "100% Waterproof & Termite-Proof \u2022 KAKA PVC Profile",
    panX: -18,
    panY: -8,
    accent: "#f0cc78",
  },
  {
    kind: "photo",
    src: "/images/service-editorial-cnc.webp",
    tag: "02 \u2022 ARCHITECTURAL ART",
    title: "CNC Jali Partitions",
    subtitle: "Precision-Carved Backlit Panels & Dividers",
    panX: 16,
    panY: -6,
    accent: "#f0cc78",
  },
  {
    kind: "photo",
    src: "/images/service-editorial-aluminium-door.webp",
    tag: "03 \u2022 MODERN OPENINGS",
    title: "Aluminium Doors & Windows",
    subtitle: "Sleek, Rust-Free & Weather-Resistant Craft",
    panX: -14,
    panY: 8,
    accent: "#f0cc78",
  },
  {
    kind: "photo",
    src: "/images/service-editorial-pvc.webp",
    tag: "04 \u2022 CUSTOM INTERIORS",
    title: "PVC Furniture Solutions",
    subtitle: "Wardrobes, TV Units & Made-to-Measure Storage",
    panX: 18,
    panY: 6,
    accent: "#f0cc78",
  },
  {
    kind: "photo",
    src: "/images/service-wooden-kitchen-premium.webp",
    tag: "05 \u2022 BESPOKE WORKMANSHIP",
    title: "Wooden & Fabrication Works",
    subtitle: "Warm Walnut Finishes & Turnkey Interior Fit-Outs",
    panX: -12,
    panY: -6,
    accent: "#f0cc78",
  },
  {
    kind: "cta",
    tag: "VISIT OUR SHOWROOM",
    title: "Shivlal Gurjar \u2022 +91 99987 52458",
    subtitle: "Manjalpur, Vadodara \u2022 Gujarat, India",
    panX: 0,
    panY: 0,
    accent: "#f0cc78",
  },
];

const SLIDE_DURATION = 3.8; // seconds per slide
const TRANSITION_DURATION = 0.65; // smooth crossfade / shutter flash
const CANVAS_W = 1024;
const CANVAS_H = 560;

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  scale: number,
  panX: number,
  panY: number,
) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;
  const baseRatio = Math.max(CANVAS_W / iw, CANVAS_H / ih) * scale;
  const dw = iw * baseRatio;
  const dh = ih * baseRatio;
  const dx = (CANVAS_W - dw) / 2 + panX;
  const dy = (CANVAS_H - dh) / 2 + panY;
  ctx.drawImage(img, dx, dy, dw, dh);
}

function renderBrandSlide(
  ctx: CanvasRenderingContext2D,
  slide: TvSlide,
  localT: number,
  elapsed: number,
  logoImg: HTMLImageElement | null,
) {
  const isCta = slide.kind === "cta";
  // Rich deep velvet backdrop (espresso walnut for intro, royal emerald for outro)
  const bg = ctx.createRadialGradient(
    CANVAS_W * 0.5,
    CANVAS_H * 0.44,
    30,
    CANVAS_W * 0.5,
    CANVAS_H * 0.5,
    CANVAS_W * 0.62,
  );
  if (isCta) {
    bg.addColorStop(0, "#1c402d");
    bg.addColorStop(0.55, "#10281c");
    bg.addColorStop(1, "#08160e");
  } else {
    bg.addColorStop(0, "#3a2416");
    bg.addColorStop(0.55, "#1c110a");
    bg.addColorStop(1, "#0d0704");
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Subtle breathing golden rim glow
  const pulse = 0.72 + Math.sin(elapsed * 3.1) * 0.22;
  ctx.strokeStyle = `rgba(232, 194, 114, ${0.42 * pulse})`;
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, CANVAS_W - 48, CANVAS_H - 48);
  ctx.strokeStyle = "rgba(244, 218, 154, 0.25)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(36, 36, CANVAS_W - 72, CANVAS_H - 72);

  // Animated gold shimmer sweep across background
  const sweepX = ((elapsed * 190) % (CANVAS_W + 420)) - 210;
  const sweep = ctx.createLinearGradient(sweepX - 110, 0, sweepX + 110, CANVAS_H);
  sweep.addColorStop(0, "rgba(255, 232, 170, 0)");
  sweep.addColorStop(0.5, "rgba(255, 232, 170, 0.08)");
  sweep.addColorStop(1, "rgba(255, 232, 170, 0)");
  ctx.fillStyle = sweep;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Subtle circular logo crest pulsing smoothly at center-top
  const logoScale = 0.95 + Math.sin(Math.min(1, localT) * Math.PI * 0.5) * 0.06;
  const cy = 196;
  ctx.save();
  ctx.translate(CANVAS_W / 2, cy);
  ctx.scale(logoScale, logoScale);
  ctx.beginPath();
  ctx.arc(0, 0, 96, 0, Math.PI * 2);
  ctx.fillStyle = "#fbf7f0";
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#e2b963";
  ctx.stroke();
  ctx.clip();
  if (logoImg) {
    ctx.drawImage(logoImg, -88, -88, 176, 176);
  } else {
    ctx.fillStyle = "#4b2e1b";
    ctx.font = "bold 78px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("M", 0, 4);
  }
  ctx.restore();

  // Tag eyebrow pill
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#f4d896";
  ctx.font = "700 20px system-ui, -apple-system, sans-serif";
  ctx.fillText(slide.tag, CANVAS_W / 2, 332);

  // Bold main headline
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.65)";
  ctx.shadowBlur = 12;
  ctx.fillStyle = "#fff9ee";
  ctx.font = isCta
    ? "700 44px Georgia, 'Times New Roman', serif"
    : "700 50px Georgia, 'Times New Roman', serif";
  ctx.fillText(slide.title, CANVAS_W / 2, 392);
  ctx.restore();

  // Crimson diamond accent divider
  ctx.strokeStyle = "#e2b963";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(CANVAS_W / 2 - 220, 434);
  ctx.lineTo(CANVAS_W / 2 - 24, 434);
  ctx.moveTo(CANVAS_W / 2 + 24, 434);
  ctx.lineTo(CANVAS_W / 2 + 220, 434);
  ctx.stroke();
  ctx.fillStyle = "#d24b2d";
  ctx.beginPath();
  ctx.moveTo(CANVAS_W / 2, 422);
  ctx.lineTo(CANVAS_W / 2 + 12, 434);
  ctx.lineTo(CANVAS_W / 2, 446);
  ctx.lineTo(CANVAS_W / 2 - 12, 434);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#ead9b8";
  ctx.font = "600 23px system-ui, -apple-system, sans-serif";
  ctx.fillText(slide.subtitle, CANVAS_W / 2, 476);
}

function renderPhotoSlide(
  ctx: CanvasRenderingContext2D,
  slide: TvSlide,
  localT: number,
  img: HTMLImageElement | undefined,
  logoImg: HTMLImageElement | null,
) {
  ctx.fillStyle = "#16110c";
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Smooth Ken Burns zoom + gentle pan
  const scale = 1.03 + localT * 0.085;
  const px = slide.panX * (localT - 0.5) * 2;
  const py = slide.panY * (localT - 0.5) * 2;
  if (img && img.complete && img.naturalWidth > 0) {
    drawCoverImage(ctx, img, scale, px, py);
  }

  // Cinema bottom-left lower-third contrast gradient (keeps photo vibrant at top/center!)
  const scrim = ctx.createLinearGradient(0, CANVAS_H * 0.42, 0, CANVAS_H);
  scrim.addColorStop(0, "rgba(18, 12, 8, 0)");
  scrim.addColorStop(0.65, "rgba(18, 12, 8, 0.62)");
  scrim.addColorStop(1, "rgba(18, 12, 8, 0.88)");
  ctx.fillStyle = scrim;
  ctx.fillRect(0, CANVAS_H * 0.42, CANVAS_W, CANVAS_H * 0.58);

  // Subtle gold left-edge lower-third vertical bar
  const slideIn = Math.min(1, localT * 4.5);
  const eased = 1 - Math.pow(1 - slideIn, 3);
  const offsetX = (1 - eased) * -28;
  ctx.save();
  ctx.globalAlpha = eased;
  ctx.translate(offsetX, 0);

  ctx.fillStyle = "#e8c46e";
  ctx.fillRect(46, 398, 6, 102);

  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#f4d896";
  ctx.font = "700 18px system-ui, -apple-system, sans-serif";
  ctx.fillText(slide.tag, 68, 416);

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.7)";
  ctx.shadowBlur = 10;
  ctx.fillStyle = "#fffaf0";
  ctx.font = "700 44px Georgia, 'Times New Roman', serif";
  ctx.fillText(slide.title, 68, 456);
  ctx.restore();

  ctx.fillStyle = "#ede0c7";
  ctx.font = "600 20px system-ui, -apple-system, sans-serif";
  ctx.fillText(slide.subtitle, 68, 492);
  ctx.restore();

  // Top-right corner brand mini watermark
  ctx.save();
  ctx.beginPath();
  ctx.arc(CANVAS_W - 58, 54, 30, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(251, 247, 240, 0.92)";
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "#e2b963";
  ctx.stroke();
  ctx.clip();
  if (logoImg) {
    ctx.drawImage(logoImg, CANVAS_W - 86, 26, 56, 56);
  }
  ctx.restore();
}

/**
 * Animated OLED TV Showroom Commercial Reel for Mahadev P.V.C. Furniture.
 * Cycles seamlessly through brand intro, 5 real showroom photography slides
 * with Ken Burns motion & blinking highlights, and a closing showroom contact card.
 */
export function ShowroomTvAd({
  position = [5.68, 1.68, -12.5],
  rotation = [0, -Math.PI / 2, 0],
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const logoRef = useRef<HTMLImageElement | null>(null);
  const photosRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const elapsedRef = useRef(0);
  const lastDrawRef = useRef(-1);

  const tvTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = CANVAS_W;
    canvas.height = CANVAS_H;
    canvasRef.current = canvas;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      renderBrandSlide(ctx, TV_SLIDES[0]!, 0.5, 0.5, null);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = 4;
    return tex;
  }, []);

  useEffect(() => {
    let active = true;
    const photos = photosRef.current;

    void loadSharedMahadevLogo().then((img) => {
      if (active && img) logoRef.current = img;
    });

    const loadedImages: HTMLImageElement[] = [];
    for (const slide of TV_SLIDES) {
      if (slide.kind !== "photo" || !slide.src) continue;
      const src = slide.src;
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (!active) return;
        photos.set(src, img);
      };
      img.src = src;
      loadedImages.push(img);
    }

    return () => {
      active = false;
      loadedImages.forEach((im) => {
        im.onload = null;
      });
      photos.clear();
      tvTexture.dispose();
    };
  }, [tvTexture]);

  useFrame(({ camera }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.08);
    elapsedRef.current += delta;
    const elapsed = elapsedRef.current;

    // Skip expensive CanvasTexture redraws when camera is far from the living-room TV
    const dz = camera.position.z - -12.5;
    const dx = camera.position.x - 5.68;
    if (dx * dx + dz * dz > 28 * 28) return;

    // Update OLED commercial canvas smoothly at ~18 fps for crisp motion with low CPU cost
    if (elapsed - lastDrawRef.current < 0.055) return;
    lastDrawRef.current = elapsed;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const totalLoop = TV_SLIDES.length * SLIDE_DURATION;
    const loopTime = elapsed % totalLoop;
    const slideIdx = Math.floor(loopTime / SLIDE_DURATION);
    const localTime = loopTime - slideIdx * SLIDE_DURATION;
    const localT = localTime / SLIDE_DURATION;
    const slide = TV_SLIDES[slideIdx]!;

    // Render active slide
    if (slide.kind === "photo") {
      renderPhotoSlide(ctx, slide, localT, photosRef.current.get(slide.src ?? ""), logoRef.current);
    } else {
      renderBrandSlide(ctx, slide, localT, elapsed, logoRef.current);
    }

    // Smooth crossfade / subtle camera-flash blink during slide changeover
    if (localTime < TRANSITION_DURATION) {
      const f = 1 - localTime / TRANSITION_DURATION;
      const prevSlide = TV_SLIDES[(slideIdx - 1 + TV_SLIDES.length) % TV_SLIDES.length]!;
      ctx.save();
      ctx.globalAlpha = f * 0.85;
      if (prevSlide.kind === "photo") {
        renderPhotoSlide(
          ctx,
          prevSlide,
          1,
          photosRef.current.get(prevSlide.src ?? ""),
          logoRef.current,
        );
      } else {
        renderBrandSlide(ctx, prevSlide, 1, elapsed, logoRef.current);
      }
      ctx.restore();

      // Delicate warm golden blink pulse right at the cut edge
      if (f > 0.72) {
        ctx.fillStyle = `rgba(255, 240, 200, ${(f - 0.72) * 0.55})`;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      }
    }

    // Top-left blinking live showroom broadcast pill
    const blinkOn = Math.sin(elapsed * 5.2) > -0.15;
    ctx.fillStyle = "rgba(18, 12, 8, 0.72)";
    ctx.fillRect(34, 34, 152, 34);
    ctx.strokeStyle = "rgba(232, 196, 110, 0.65)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(34, 34, 152, 34);
    if (blinkOn) {
      ctx.beginPath();
      ctx.arc(54, 51, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = "#e04431";
      ctx.fill();
    }
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fff8eb";
    ctx.font = "700 13px system-ui, -apple-system, sans-serif";
    ctx.fillText("SHOWROOM TV", 68, 51.5);

    // Bottom thin champagne-gold commercial reel progress bar
    const overallPct = loopTime / totalLoop;
    ctx.fillStyle = "rgba(255, 248, 232, 0.22)";
    ctx.fillRect(0, CANVAS_H - 6, CANVAS_W, 6);
    ctx.fillStyle = "#f0cc78";
    ctx.fillRect(0, CANVAS_H - 6, CANVAS_W * overallPct, 6);

    tvTexture.needsUpdate = true;
  });

  return (
    <group position={position} rotation={rotation} name="mahadev-oled-tv-ad">
      {/* Ultra-thin brushed charcoal OLED bezel */}
      <mesh>
        <boxGeometry args={[2.38, 1.34, 0.04]} />
        <meshStandardMaterial color="#181715" roughness={0.18} metalness={0.72} />
      </mesh>
      {/* Subtle warm bias backlight halo behind TV on walnut louver slats */}
      <mesh position={[0, 0, -0.022]}>
        <planeGeometry args={[2.68, 1.62]} />
        <meshBasicMaterial color="#ffd796" transparent opacity={0.18} depthWrite={false} />
      </mesh>
      {/* Live glowing commercial screen (1:1 crisp HD colors, zero glare or fog washout) */}
      <mesh position={[0, 0, 0.025]}>
        <planeGeometry args={[2.3, 1.26]} />
        <meshBasicMaterial map={tvTexture} toneMapped={false} fog={false} />
      </mesh>
    </group>
  );
}
