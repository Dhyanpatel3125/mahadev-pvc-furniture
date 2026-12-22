import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { loadSharedMahadevLogo } from "./sharedLogo";

export interface ExteriorWallDesignProps {
  travertineTex: THREE.CanvasTexture;
  teakLouverTex: THREE.CanvasTexture;
  doorWoodTex: THREE.CanvasTexture;
  castShadow?: boolean;
}

const ARCH_COLORS = {
  bronze: "#2b241d",
  darkBronze: "#1e1a16",
  brass: "#c9a461",
  warmLed: "#ffe4b5",
  ledEmissive: "#ffbe63",
  walnut: "#5c3b26",
  teak: "#8b5c3b",
  travertineLight: "#e4d8c5",
  glassTint: "#3e464b",
  foliage: "#536540",
  foliageDark: "#3f4f30",
} as const;

/**
 * Soft linear light-wash CanvasTexture for realistic architectural up/down wall sconces.
 */
function createSconceWashTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, w, h);
    // Upper light fan
    const up = ctx.createRadialGradient(w / 2, h / 2 - 12, 4, w / 2, h / 2 - 74, 118);
    up.addColorStop(0, "rgba(255, 224, 160, 0.85)");
    up.addColorStop(0.32, "rgba(255, 204, 128, 0.34)");
    up.addColorStop(1, "rgba(255, 196, 118, 0)");
    ctx.fillStyle = up;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 10, h / 2 - 12);
    ctx.lineTo(0, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w / 2 + 10, h / 2 - 12);
    ctx.closePath();
    ctx.fill();

    // Lower light fan
    const dn = ctx.createRadialGradient(w / 2, h / 2 + 12, 4, w / 2, h / 2 + 74, 118);
    dn.addColorStop(0, "rgba(255, 224, 160, 0.85)");
    dn.addColorStop(0.32, "rgba(255, 204, 128, 0.34)");
    dn.addColorStop(1, "rgba(255, 196, 118, 0)");
    ctx.fillStyle = dn;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 10, h / 2 + 12);
    ctx.lineTo(0, h);
    ctx.lineTo(w, h);
    ctx.lineTo(w / 2 + 10, h / 2 + 12);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Large-format honed Roman travertine stone facade texture with realistic
 * natural pores, subtle warm mineral veining, recessed ashlar shadow-gap joints,
 * and soft roof-soffit ambient occlusion.
 */
function createTravertineFacadeTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Base warm honed limestone / travertine gradient
    const base = ctx.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0, "#cbc0ad");
    base.addColorStop(0.14, "#dfd4c1");
    base.addColorStop(0.55, "#e6dcc9");
    base.addColorStop(0.88, "#dbd0bc");
    base.addColorStop(1, "#c8bca8");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // Subtle organic horizontal travertine bedding veins
    let seed = 4219;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < 140; i++) {
      const y = rand() * h;
      const thick = 0.6 + rand() * 3.2;
      const alpha = 0.03 + rand() * 0.075;
      ctx.fillStyle =
        rand() > 0.45 ? `rgba(148, 128, 102, ${alpha})` : `rgba(255, 249, 238, ${alpha})`;
      ctx.fillRect(0, y, w, thick);
    }

    // Fine natural travertine pores & flecks
    for (let i = 0; i < 1800; i++) {
      const px = rand() * w;
      const py = rand() * h;
      const pw = 2 + rand() * 14;
      const ph = 0.7 + rand() * 1.6;
      const a = 0.035 + rand() * 0.065;
      ctx.fillStyle = `rgba(122, 104, 82, ${a})`;
      ctx.fillRect(px, py, pw, ph);
    }

    // Slight tonal variation across individual stone slabs (5 cols x 3 rows)
    const cols = 5;
    const rows = 3;
    const cw = w / cols;
    const ch = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const shift = (rand() - 0.5) * 0.055;
        ctx.fillStyle =
          shift > 0 ? `rgba(255, 250, 240, ${shift})` : `rgba(92, 76, 56, ${Math.abs(shift)})`;
        ctx.fillRect(c * cw, r * ch, cw, ch);
      }
    }

    // Crisp recessed ashlar shadow-gap joints (vertical & horizontal)
    ctx.strokeStyle = "rgba(74, 60, 44, 0.34)";
    ctx.lineWidth = 2.5;
    for (let c = 1; c < cols; c++) {
      const x = Math.round(c * cw);
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255, 250, 240, 0.32)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 2, 0);
      ctx.lineTo(x + 2, h);
      ctx.stroke();
      ctx.strokeStyle = "rgba(74, 60, 44, 0.34)";
      ctx.lineWidth = 2.5;
    }
    for (let r = 1; r < rows; r++) {
      const y = Math.round(r * ch);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255, 250, 240, 0.35)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, y + 2);
      ctx.lineTo(w, y + 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(74, 60, 44, 0.34)";
      ctx.lineWidth = 2.5;
    }

    // Top roof-soffit ambient occlusion shadow band
    const topAo = ctx.createLinearGradient(0, 0, 0, 92);
    topAo.addColorStop(0, "rgba(42, 30, 18, 0.34)");
    topAo.addColorStop(1, "rgba(42, 30, 18, 0)");
    ctx.fillStyle = topAo;
    ctx.fillRect(0, 0, w, 92);

    // Subtle bottom balcony-edge ambient occlusion
    const botAo = ctx.createLinearGradient(0, h - 56, 0, h);
    botAo.addColorStop(0, "rgba(42, 30, 18, 0)");
    botAo.addColorStop(1, "rgba(42, 30, 18, 0.22)");
    ctx.fillStyle = botAo;
    ctx.fillRect(0, h - 56, w, 56);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Warm translucent backlit alabaster / honey onyx stone diffuser texture.
 */
function createBacklitOnyxTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 680;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Rich golden-ivory glowing base
    const radial = ctx.createRadialGradient(w * 0.5, h * 0.48, 40, w * 0.5, h * 0.5, w * 0.62);
    radial.addColorStop(0, "#fff4d9");
    radial.addColorStop(0.55, "#f3d8a8");
    radial.addColorStop(1, "#cfa263");
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, w, h);

    // Diagonal flowing translucent onyx mineral veins
    let seed = 8841;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < 48; i++) {
      const yStart = rand() * h * 1.2 - h * 0.1;
      const alpha = 0.06 + rand() * 0.16;
      ctx.strokeStyle =
        rand() > 0.35 ? `rgba(176, 118, 48, ${alpha})` : `rgba(255, 248, 224, ${alpha + 0.08})`;
      ctx.lineWidth = 4 + rand() * 26;
      ctx.beginPath();
      ctx.moveTo(-20, yStart);
      for (let x = 0; x <= w + 40; x += 64) {
        const wave = Math.sin(x * 0.008 + i * 0.7) * 38 + Math.cos(x * 0.017 - i) * 16;
        ctx.lineTo(x, yStart + wave - x * 0.18);
      }
      ctx.stroke();
    }

    // Fine crystalline gold hairline veins
    for (let i = 0; i < 24; i++) {
      const y0 = rand() * h;
      ctx.strokeStyle = `rgba(148, 92, 32, ${0.14 + rand() * 0.2})`;
      ctx.lineWidth = 1.2 + rand() * 1.8;
      ctx.beginPath();
      ctx.moveTo(0, y0);
      for (let x = 0; x <= w; x += 48) {
        ctx.lineTo(x, y0 + Math.sin(x * 0.014 + i * 1.3) * 28 - x * 0.1);
      }
      ctx.stroke();
    }

    // Recessed perimeter cove shadow inside the frame
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.28, w * 0.5, h * 0.5, w * 0.58);
    vig.addColorStop(0, "rgba(0, 0, 0, 0)");
    vig.addColorStop(1, "rgba(72, 42, 16, 0.38)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * High-resolution laser-cut CNC Jali screen texture (with transparent openings)
 * featuring an interlocking modern architectural diamond-star & ogee arch motif
 * finished in brushed espresso-walnut bronze with subtle bevel edge highlights.
 */
function createCncJaliScreenTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 680;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, w, h);

    const drawPatternStroke = (color: string, widthScale: number, offsetX = 0, offsetY = 0) => {
      ctx.save();
      ctx.translate(offsetX, offsetY);
      ctx.strokeStyle = color;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // 3-panel triptych architectural proportions matching the walnut mullions
      const panels = 3;
      const pw = w / panels;

      for (let p = 0; p < panels; p++) {
        const px0 = p * pw;
        const innerPad = 14;
        const ix = px0 + innerPad;
        const iy = innerPad;
        const iw = pw - innerPad * 2;
        const ih = h - innerPad * 2;

        ctx.save();
        ctx.beginPath();
        ctx.rect(ix, iy, iw, ih);
        ctx.clip();

        // Diagonal diamond trellis grid
        const step = 84;
        ctx.lineWidth = 10 * widthScale;
        for (let d = -ih; d <= iw + ih; d += step) {
          ctx.beginPath();
          ctx.moveTo(ix + d, iy);
          ctx.lineTo(ix + d - ih, iy + ih);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(ix + d, iy);
          ctx.lineTo(ix + d + ih, iy + ih);
          ctx.stroke();
        }

        // Interlocking geometric octagonal medallions & inner stars at every tile center
        ctx.lineWidth = 8.5 * widthScale;
        for (let cy = iy + step * 0.5; cy < iy + ih + step; cy += step) {
          for (let cx = ix + step * 0.5; cx < ix + iw + step; cx += step) {
            const rOuter = step * 0.34;
            ctx.beginPath();
            for (let k = 0; k < 8; k++) {
              const ang = (k * Math.PI) / 4 + Math.PI / 8;
              const vx = cx + Math.cos(ang) * rOuter;
              const vy = cy + Math.sin(ang) * rOuter;
              if (k === 0) ctx.moveTo(vx, vy);
              else ctx.lineTo(vx, vy);
            }
            ctx.closePath();
            ctx.stroke();

            // Subtle brass/bronze accent petal diamond inside medallion
            ctx.lineWidth = 5.5 * widthScale;
            const rInner = step * 0.16;
            ctx.beginPath();
            ctx.moveTo(cx, cy - rInner);
            ctx.lineTo(cx + rInner, cy);
            ctx.lineTo(cx, cy + rInner);
            ctx.lineTo(cx - rInner, cy);
            ctx.closePath();
            ctx.stroke();
            ctx.lineWidth = 8.5 * widthScale;
          }
        }

        // Crisp double inner border framing each triptych bay
        ctx.lineWidth = 16 * widthScale;
        ctx.strokeRect(ix + 8, iy + 8, iw - 16, ih - 16);
        ctx.lineWidth = 5 * widthScale;
        ctx.strokeRect(ix + 24, iy + 24, iw - 48, ih - 48);

        // Elegant subtle pointed Mughal-modern arch crown inside top of each bay
        ctx.lineWidth = 12 * widthScale;
        ctx.beginPath();
        ctx.moveTo(ix + 16, iy + 185);
        ctx.quadraticCurveTo(ix + 16, iy + 34, ix + iw * 0.5, iy + 22);
        ctx.quadraticCurveTo(ix + iw - 16, iy + 34, ix + iw - 16, iy + 185);
        ctx.stroke();

        ctx.restore();
      }

      // Solid outer panel perimeter & triptych vertical dividers
      ctx.fillStyle = color;
      const border = 22;
      ctx.fillRect(0, 0, w, border);
      ctx.fillRect(0, h - border, w, border);
      ctx.fillRect(0, 0, border, h);
      ctx.fillRect(w - border, 0, border, h);
      for (let p = 1; p < panels; p++) {
        ctx.fillRect(Math.round(p * pw - 10), 0, 20, h);
      }

      ctx.restore();
    };

    // Subtle dark recessed bevel shadow offset slightly down-right
    drawPatternStroke("#1d120b", 1.12, 2, 2);
    // Warm brushed champagne-bronze chamfer highlight edge up-left
    drawPatternStroke("#9e7a48", 0.96, -1.5, -1.5);
    // Main precision CNC-cut dark walnut/architectural bronze body
    drawPatternStroke("#3f2617", 0.9, 0, 0);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Architectural brushed-brass up/down exterior wall sconce with soft procedural light wash.
 */
function ArchitecturalSconce({
  position,
  rotationY = 0,
  washTex,
}: {
  position: [number, number, number];
  rotationY?: number;
  washTex?: THREE.CanvasTexture | undefined;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Mounting backplate */}
      <mesh position={[0, 0, 0.025]}>
        <boxGeometry args={[0.1, 0.34, 0.04]} />
        <meshStandardMaterial color={ARCH_COLORS.darkBronze} metalness={0.78} roughness={0.3} />
      </mesh>
      {/* Brushed brass cylindrical fixture body */}
      <mesh position={[0, 0, 0.08]}>
        <cylinderGeometry args={[0.048, 0.048, 0.32, 14]} />
        <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.88} roughness={0.22} />
      </mesh>
      {/* Top & bottom warm LED lenses */}
      {[-0.165, 0.165].map((ly) => (
        <mesh key={ly} position={[0, ly, 0.08]}>
          <cylinderGeometry args={[0.042, 0.042, 0.015, 14]} />
          <meshStandardMaterial
            color="#fff6e3"
            emissive={ARCH_COLORS.ledEmissive}
            emissiveIntensity={2.0}
          />
        </mesh>
      ))}
      {/* Realistic soft wall-wash gradient glow */}
      {washTex ? (
        <mesh position={[0, 0, 0.012]}>
          <planeGeometry args={[0.92, 1.82]} />
          <meshBasicMaterial
            map={washTex}
            transparent
            opacity={0.72}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ) : (
        <>
          <mesh position={[0, 0.42, 0.012]}>
            <coneGeometry args={[0.24, 0.56, 12, 1, true]} />
            <meshBasicMaterial color="#ffd896" transparent opacity={0.14} depthWrite={false} />
          </mesh>
          <mesh position={[0, -0.42, 0.012]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.24, 0.56, 12, 1, true]} />
            <meshBasicMaterial color="#ffd896" transparent opacity={0.14} depthWrite={false} />
          </mesh>
        </>
      )}
    </group>
  );
}

/**
 * Framed architectural sliding glass window with deep dark-bronze frame,
 * sill, recessed warm interior glow, curtain edge, and slim transom mullions.
 */
function FramedVillaWindow({
  position,
  width = 3.5,
  height = 3.35,
  travertineTex,
  castShadow = true,
}: {
  position: [number, number, number];
  width?: number;
  height?: number;
  travertineTex: THREE.CanvasTexture;
  castShadow?: boolean;
}) {
  const frameDepth = 0.16;
  const frameThick = 0.09;

  return (
    <group position={position}>
      {/* Warm sunlit interior backdrop */}
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[width - 0.16, height - 0.16]} />
        <meshPhysicalMaterial
          color="#5c4d3e"
          emissive="#ffcf8c"
          emissiveIntensity={0.32}
          roughness={0.08}
          metalness={0.18}
          clearcoat={0.92}
        />
      </mesh>

      {/* Soft cream sheer curtain accents on inside edges */}
      {[-width / 2 + 0.34, width / 2 - 0.34].map((cx) => (
        <mesh key={cx} position={[cx, 0, -0.01]}>
          <planeGeometry args={[0.48, height - 0.18]} />
          <meshStandardMaterial color="#d8cbb8" roughness={0.92} transparent opacity={0.42} />
        </mesh>
      ))}

      {/* Subtle glass reflection sheen */}
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={[width - 0.14, height - 0.14]} />
        <meshPhysicalMaterial
          color="#8d9aa3"
          transparent
          opacity={0.18}
          roughness={0.04}
          metalness={0.25}
          clearcoat={1}
        />
      </mesh>

      {/* Deep Dark-Bronze Outer Perimeter Frame */}
      <mesh position={[0, height / 2, 0.04]} castShadow={castShadow}>
        <boxGeometry args={[width + frameThick, frameThick, frameDepth]} />
        <meshStandardMaterial color={ARCH_COLORS.darkBronze} metalness={0.68} roughness={0.3} />
      </mesh>
      <mesh position={[0, -height / 2, 0.04]} castShadow={castShadow}>
        <boxGeometry args={[width + frameThick, frameThick, frameDepth]} />
        <meshStandardMaterial color={ARCH_COLORS.darkBronze} metalness={0.68} roughness={0.3} />
      </mesh>
      {[-width / 2, width / 2].map((mx) => (
        <mesh key={mx} position={[mx, 0, 0.04]} castShadow={castShadow}>
          <boxGeometry args={[frameThick, height + frameThick, frameDepth]} />
          <meshStandardMaterial color={ARCH_COLORS.darkBronze} metalness={0.68} roughness={0.3} />
        </mesh>
      ))}

      {/* Inner sliding vertical & transom mullions */}
      {[-width / 6, width / 6].map((vx) => (
        <mesh key={vx} position={[vx, 0, 0.035]}>
          <boxGeometry args={[0.048, height, 0.08]} />
          <meshStandardMaterial color={ARCH_COLORS.bronze} metalness={0.72} roughness={0.28} />
        </mesh>
      ))}
      <mesh position={[0, height * 0.24, 0.035]}>
        <boxGeometry args={[width, 0.042, 0.075]} />
        <meshStandardMaterial color={ARCH_COLORS.bronze} metalness={0.72} roughness={0.28} />
      </mesh>

      {/* Travertine projecting outer sill */}
      <mesh position={[0, -height / 2 - 0.06, 0.09]} castShadow={castShadow} receiveShadow>
        <boxGeometry args={[width + 0.34, 0.07, 0.24]} />
        <meshStandardMaterial
          map={travertineTex}
          color={ARCH_COLORS.travertineLight}
          roughness={0.7}
        />
      </mesh>
    </group>
  );
}

/**
 * Real 3D protruding vertical teak timber louver slat array catching natural sunlight & shadow.
 */
function TeakLouverArray({
  position,
  width,
  height,
  slatCount,
  depth = 0.09,
  teakLouverTex,
  castShadow = true,
}: {
  position: [number, number, number];
  width: number;
  height: number;
  slatCount: number;
  depth?: number;
  teakLouverTex: THREE.CanvasTexture;
  castShadow?: boolean;
}) {
  const slatXs = useMemo(() => {
    const out: number[] = [];
    for (let i = 0; i < slatCount; i++) {
      const t = slatCount === 1 ? 0.5 : i / (slatCount - 1);
      out.push(-width / 2 + t * width);
    }
    return out;
  }, [width, slatCount]);

  return (
    <group position={position}>
      {slatXs.map((sx, idx) => (
        <mesh key={idx} position={[sx, 0, depth / 2]} castShadow={castShadow} receiveShadow>
          <boxGeometry args={[0.055, height, depth]} />
          <meshStandardMaterial
            map={teakLouverTex}
            color={idx % 2 === 0 ? "#a97752" : "#8e5f3d"}
            roughness={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Realistic Luxury Backlit Alabaster Onyx & Laser-Cut CNC Jali Triptych Panel.
 * Uses layered physical depth: glowing veined onyx stone backplate recessed behind
 * a high-resolution cutout architectural bronze/walnut jali lattice screen,
 * framed in stepped dark walnut, champagne-brass inlay bezel, and concealed cove LEDs.
 */
function BacklitCncWallPanel({
  position,
  width = 3.9,
  height = 2.6,
  onyxTex,
  jaliTex,
  castShadow = true,
}: {
  position: [number, number, number];
  width?: number;
  height?: number;
  onyxTex: THREE.CanvasTexture;
  jaliTex: THREE.CanvasTexture;
  castShadow?: boolean;
}) {
  const innerW = width - 0.24;
  const innerH = height - 0.24;

  return (
    <group position={position}>
      {/* Recessed dark inner shadow cavity behind the frame */}
      <mesh position={[0, 0, 0.012]}>
        <boxGeometry args={[width + 0.08, height + 0.08, 0.02]} />
        <meshStandardMaterial color={ARCH_COLORS.darkBronze} roughness={0.62} metalness={0.3} />
      </mesh>

      {/* Layer 1: Warm-veined backlit natural alabaster onyx stone diffuser */}
      <mesh position={[0, 0, 0.028]}>
        <planeGeometry args={[innerW, innerH]} />
        <meshStandardMaterial
          map={onyxTex}
          emissiveMap={onyxTex}
          emissive="#ffcf82"
          emissiveIntensity={0.92}
          roughness={0.28}
          metalness={0.04}
        />
      </mesh>

      {/* Layer 2: Precision laser-cut CNC Jali screen with true depth offset & cutouts */}
      <mesh position={[0, 0, 0.072]} castShadow={castShadow}>
        <planeGeometry args={[innerW, innerH]} />
        <meshStandardMaterial
          map={jaliTex}
          transparent
          alphaTest={0.35}
          side={THREE.DoubleSide}
          roughness={0.42}
          metalness={0.42}
        />
      </mesh>

      {/* Two slender 3D sculptural bronze triptych divider mullions */}
      {[-innerW / 6, innerW / 6].map((vx) => (
        <mesh key={vx} position={[vx, 0, 0.088]} castShadow={castShadow}>
          <boxGeometry args={[0.046, innerH + 0.02, 0.055]} />
          <meshStandardMaterial color={ARCH_COLORS.walnut} roughness={0.42} />
        </mesh>
      ))}
      {[-innerW / 6, innerW / 6].map((vx) => (
        <mesh key={`brass-${vx}`} position={[vx, 0, 0.118]}>
          <boxGeometry args={[0.014, innerH + 0.01, 0.012]} />
          <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.92} roughness={0.18} />
        </mesh>
      ))}

      {/* Stepped outer architectural dark-walnut portal surround */}
      <mesh position={[0, height / 2 - 0.06, 0.08]} castShadow={castShadow} receiveShadow>
        <boxGeometry args={[width + 0.06, 0.13, 0.16]} />
        <meshStandardMaterial color={ARCH_COLORS.walnut} roughness={0.44} />
      </mesh>
      <mesh position={[0, -height / 2 + 0.06, 0.08]} castShadow={castShadow} receiveShadow>
        <boxGeometry args={[width + 0.06, 0.13, 0.16]} />
        <meshStandardMaterial color={ARCH_COLORS.walnut} roughness={0.44} />
      </mesh>
      {[-width / 2 + 0.06, width / 2 - 0.06].map((fx) => (
        <mesh key={fx} position={[fx, 0, 0.08]} castShadow={castShadow} receiveShadow>
          <boxGeometry args={[0.13, height + 0.04, 0.16]} />
          <meshStandardMaterial color={ARCH_COLORS.walnut} roughness={0.44} />
        </mesh>
      ))}

      {/* Recessed brushed champagne-brass inner bezel around all 4 edges */}
      {[-height / 2 + 0.135, height / 2 - 0.135].map((by) => (
        <mesh key={by} position={[0, by, 0.138]}>
          <boxGeometry args={[innerW + 0.04, 0.022, 0.025]} />
          <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.92} roughness={0.18} />
        </mesh>
      ))}
      {[-width / 2 + 0.135, width / 2 - 0.135].map((bx) => (
        <mesh key={bx} position={[bx, 0, 0.138]}>
          <boxGeometry args={[0.022, innerH + 0.04, 0.025]} />
          <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.92} roughness={0.18} />
        </mesh>
      ))}

      {/* Concealed top & bottom warm linear cove LED strips illuminating the jali */}
      <mesh position={[0, innerH / 2 - 0.015, 0.055]}>
        <boxGeometry args={[innerW - 0.04, 0.022, 0.025]} />
        <meshStandardMaterial
          color={ARCH_COLORS.warmLed}
          emissive={ARCH_COLORS.ledEmissive}
          emissiveIntensity={1.65}
        />
      </mesh>
      <mesh position={[0, -innerH / 2 + 0.015, 0.055]}>
        <boxGeometry args={[innerW - 0.04, 0.022, 0.025]} />
        <meshStandardMaterial
          color={ARCH_COLORS.warmLed}
          emissive={ARCH_COLORS.ledEmissive}
          emissiveIntensity={1.25}
        />
      </mesh>
    </group>
  );
}

/**
 * Slim linear travertine balcony planter box with layered evergreen foliage.
 */
function BalconyPlanterBox({
  position,
  width = 2.6,
  travertineTex,
  castShadow = true,
}: {
  position: [number, number, number];
  width?: number;
  travertineTex: THREE.CanvasTexture;
  castShadow?: boolean;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.22, 0]} castShadow={castShadow} receiveShadow>
        <boxGeometry args={[width, 0.44, 0.56]} />
        <meshStandardMaterial map={travertineTex} color="#ddd0bc" roughness={0.74} />
      </mesh>
      <mesh position={[0, 0.44, 0]}>
        <boxGeometry args={[width + 0.04, 0.035, 0.6]} />
        <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.82} roughness={0.28} />
      </mesh>
      {[-width * 0.34, 0, width * 0.34].map((fx, i) => (
        <mesh key={fx} position={[fx, 0.58 + (i % 2) * 0.06, 0]} castShadow={castShadow}>
          <dodecahedronGeometry args={[0.26 + (i === 1 ? 0.05 : 0), 1]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? ARCH_COLORS.foliage : ARCH_COLORS.foliageDark}
            roughness={0.88}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Ultra-HD brushed-gold-on-espresso architectural header signboard texture
 * mounted directly above the main wooden double entrance doors.
 */
function createEntranceHeaderSignTexture(logoImg?: HTMLImageElement | null): THREE.CanvasTexture {
  const w = 2560;
  const h = 320;
  const scale = 0.6;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.scale(scale, scale);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // Deep luxury espresso-walnut brushed metal fascia backdrop
    const bg = ctx.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0, "#19100a");
    bg.addColorStop(0.5, "#261810");
    bg.addColorStop(1, "#19100a");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle warm spotlight sheen across center
    const sheen = ctx.createRadialGradient(w * 0.52, h * 0.5, 40, w * 0.52, h * 0.5, w * 0.45);
    sheen.addColorStop(0, "rgba(232, 198, 122, 0.16)");
    sheen.addColorStop(1, "rgba(25, 16, 10, 0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    // Crisp double champagne-brass hairline border
    ctx.strokeStyle = "#dfb968";
    ctx.lineWidth = 7;
    ctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "rgba(244, 216, 150, 0.55)";
    ctx.strokeRect(32, 32, w - 64, h - 64);

    // Left circular Mahadev 4K Logo Crest
    ctx.beginPath();
    ctx.arc(210, h / 2, 106, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(244, 216, 150, 0.5)";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.arc(210, h / 2, 96, 0, Math.PI * 2);
    ctx.fillStyle = "#fbf7f0";
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#dfb968";
    ctx.stroke();
    ctx.clip();
    if (logoImg) {
      ctx.drawImage(logoImg, 118, h / 2 - 92, 184, 184);
    } else {
      ctx.fillStyle = "#4b2e1b";
      ctx.font = "bold 92px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("M", 210, h / 2 + 4);
    }
    ctx.restore();

    // Right-side mirrored ornamental diamond badge
    ctx.strokeStyle = "#dfb968";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w - 220, h / 2 - 58);
    ctx.lineTo(w - 162, h / 2);
    ctx.lineTo(w - 220, h / 2 + 58);
    ctx.lineTo(w - 278, h / 2);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = "#f4d896";
    ctx.font = "700 32px Georgia, 'Times New Roman', serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("EST.", w - 220, h / 2 - 14);
    ctx.font = "700 24px system-ui, -apple-system, sans-serif";
    ctx.fillText("VADODARA", w - 220, h / 2 + 18);

    // Ultra-sharp HD Main Wordmark & Tagline
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fbf5ea";
    ctx.font = "700 108px Georgia, 'Times New Roman', serif";
    ctx.fillText("MAHADEV P.V.C. FURNITURE", w / 2 - 6, 126);

    // Crisp divider flanking crimson diamond
    ctx.strokeStyle = "#dfb968";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(430, 198);
    ctx.lineTo(w / 2 - 36, 198);
    ctx.moveTo(w / 2 + 24, 198);
    ctx.lineTo(w - 440, 198);
    ctx.stroke();
    ctx.fillStyle = "#c44529";
    ctx.beginPath();
    ctx.moveTo(w / 2 - 6, 184);
    ctx.lineTo(w / 2 + 8, 198);
    ctx.lineTo(w / 2 - 6, 212);
    ctx.lineTo(w / 2 - 20, 198);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#f4d896";
    ctx.font = "700 36px system-ui, -apple-system, sans-serif";
    ctx.fillText(
      "KITCHEN POINT  \u2022  ALUMINIUM  \u2022  WOODEN & FABRICATION WORKS",
      w / 2 - 6,
      248,
    );
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Ultra-HD outer balcony portico fascia signboard texture visible from the street/driveway.
 */
function createFasciaSignTexture(): THREE.CanvasTexture {
  const w = 2560;
  const h = 192;
  const scale = 0.6;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.scale(scale, scale);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.fillStyle = "#1b110b";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#dfb968";
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, w - 24, h - 24);

    // Subtle flanking golden accent rules & diamonds
    ctx.strokeStyle = "#f4d896";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(110, h / 2);
    ctx.lineTo(360, h / 2);
    ctx.moveTo(w - 360, h / 2);
    ctx.lineTo(w - 110, h / 2);
    ctx.stroke();

    for (const dx of [392, w - 392]) {
      ctx.fillStyle = "#c44529";
      ctx.beginPath();
      ctx.moveTo(dx, h / 2 - 14);
      ctx.lineTo(dx + 14, h / 2);
      ctx.lineTo(dx, h / 2 + 14);
      ctx.lineTo(dx - 14, h / 2);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = "#fbf5ea";
    ctx.font = "700 100px Georgia, 'Times New Roman', serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("MAHADEV P.V.C. FURNITURE", w / 2, h / 2 + 4);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Ultra-HD circular door crest medallion texture embedding the real Mahadev 4K logo.
 */
function createDoorCrestTexture(logoImg?: HTMLImageElement | null): THREE.CanvasTexture {
  const s = 1024;
  const scale = 0.5;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(s * scale);
  canvas.height = Math.round(s * scale);
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.scale(scale, scale);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.clearRect(0, 0, s, s);

    // Rich dark espresso circular medallion ring backing
    ctx.beginPath();
    ctx.arc(s / 2, s / 2, 508, 0, Math.PI * 2);
    ctx.fillStyle = "#1b110b";
    ctx.fill();

    // Double champagne-gold circular trim ring
    ctx.beginPath();
    ctx.arc(s / 2, s / 2, 472, 0, Math.PI * 2);
    ctx.strokeStyle = "#e2b963";
    ctx.lineWidth = 20;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(s / 2, s / 2, 438, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(244, 216, 150, 0.55)";
    ctx.lineWidth = 6;
    ctx.stroke();

    // Centered crisp ivory round medallion field with real Mahadev logo
    ctx.save();
    ctx.beginPath();
    ctx.arc(s / 2, s / 2, 424, 0, Math.PI * 2);
    ctx.fillStyle = "#fbf7f0";
    ctx.fill();
    ctx.clip();
    if (logoImg) {
      ctx.drawImage(logoImg, s / 2 - 388, s / 2 - 388, 776, 776);
    } else {
      ctx.fillStyle = "#4b2e1b";
      ctx.font = "bold 340px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("M", s / 2, s / 2 + 12);
    }
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Ultra-HD architectural brushed-gold-on-walnut main door nameplate texture.
 */
function createDoorNameplateTexture(): THREE.CanvasTexture {
  const w = 1280;
  const h = 640;
  const scale = 0.6;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.scale(scale, scale);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.fillStyle = "#1c120b";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#dfb968";
    ctx.lineWidth = 12;
    ctx.strokeRect(24, 24, w - 48, h - 48);
    ctx.strokeStyle = "rgba(244, 216, 150, 0.5)";
    ctx.lineWidth = 4;
    ctx.strokeRect(46, 46, w - 92, h - 92);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#f4d896";
    ctx.font = "700 42px system-ui, -apple-system, sans-serif";
    ctx.fillText("OFFICIAL SHOWROOM", w / 2, 134);

    ctx.fillStyle = "#fbf5ea";
    ctx.font = "700 132px Georgia, 'Times New Roman', serif";
    ctx.fillText("MAHADEV", w / 2, 286);

    ctx.fillStyle = "#f4d896";
    ctx.font = "700 76px Georgia, 'Times New Roman', serif";
    ctx.fillText("P.V.C. FURNITURE", w / 2, 398);

    ctx.strokeStyle = "#dfb968";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(210, 474);
    ctx.lineTo(w / 2 - 28, 474);
    ctx.moveTo(w / 2 + 28, 474);
    ctx.lineTo(w - 210, 474);
    ctx.stroke();
    ctx.fillStyle = "#c44529";
    ctx.beginPath();
    ctx.moveTo(w / 2, 456);
    ctx.lineTo(w / 2 + 18, 474);
    ctx.lineTo(w / 2, 492);
    ctx.lineTo(w / 2 - 18, 474);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#e6d8bd";
    ctx.font = "700 34px system-ui, -apple-system, sans-serif";
    ctx.fillText("MANJALPUR, VADODARA", w / 2, 536);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Monumental Illuminated Architectural Header Signboard mounted directly
 * above the main wooden double entrance doors & glass sidelights.
 */
export function EntranceHeaderSign({ castShadow = true }: { castShadow?: boolean }) {
  const signTex = useMemo(() => createEntranceHeaderSignTexture(), []);

  useEffect(() => {
    let active = true;
    void loadSharedMahadevLogo().then((img) => {
      if (!active || !img) return;
      const updated = createEntranceHeaderSignTexture(img);
      const src = updated.image as HTMLCanvasElement;
      const dst = signTex.image as HTMLCanvasElement;
      const ctx = dst.getContext("2d");
      if (ctx) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, dst.width, dst.height);
        ctx.drawImage(src, 0, 0, dst.width, dst.height);
        ctx.restore();
        signTex.needsUpdate = true;
      }
      updated.dispose();
    });
    return () => {
      active = false;
      signTex.dispose();
    };
  }, [signTex]);

  return (
    <group position={[0, 4.24, 0.14]} name="main-door-header-sign">
      {/* Dark-bronze recessed fascia backing slab bridging both portico columns */}
      <mesh castShadow={castShadow}>
        <boxGeometry args={[5.24, 0.52, 0.16]} />
        <meshStandardMaterial color={ARCH_COLORS.darkBronze} roughness={0.44} metalness={0.38} />
      </mesh>
      {/* Pure razor-sharp HD front signboard face (zero glare/fog washout) */}
      <mesh position={[0, 0, 0.088]}>
        <planeGeometry args={[5.06, 0.44]} />
        <meshBasicMaterial map={signTex} toneMapped={false} fog={false} />
      </mesh>
      {/* Gleaming brushed champagne-brass top & bottom frame bezels */}
      {[-0.25, 0.25].map((by) => (
        <mesh key={by} position={[0, by, 0.095]}>
          <boxGeometry args={[5.24, 0.028, 0.04]} />
          <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.92} roughness={0.18} />
        </mesh>
      ))}
      {/* Concealed warm linear LED wash bar along bottom edge highlighting doors */}
      <mesh position={[0, -0.268, 0.08]}>
        <boxGeometry args={[4.92, 0.018, 0.028]} />
        <meshStandardMaterial
          color={ARCH_COLORS.warmLed}
          emissive={ARCH_COLORS.ledEmissive}
          emissiveIntensity={1.65}
        />
      </mesh>
    </group>
  );
}

/**
 * Refined brushed-brass perimeter inlays & ultra-HD logo/nameplate plaques
 * mounted directly onto the left & right wooden entrance door leaves
 * (rotating smoothly with each door).
 */
export function MainDoorLeafAccents({ side }: { side: "left" | "right" }) {
  const cx = side === "left" ? 0.81 : -0.81;
  const crestTex = useMemo(() => (side === "left" ? createDoorCrestTexture() : null), [side]);
  const plateTex = useMemo(() => (side === "right" ? createDoorNameplateTexture() : null), [side]);

  useEffect(() => {
    if (!crestTex) return;
    let active = true;
    void loadSharedMahadevLogo().then((img) => {
      if (!active || !img) return;
      const updated = createDoorCrestTexture(img);
      const src = updated.image as HTMLCanvasElement;
      const dst = crestTex.image as HTMLCanvasElement;
      const ctx = dst.getContext("2d");
      if (ctx) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, dst.width, dst.height);
        ctx.drawImage(src, 0, 0, dst.width, dst.height);
        ctx.restore();
        crestTex.needsUpdate = true;
      }
      updated.dispose();
    });
    return () => {
      active = false;
      crestTex.dispose();
    };
  }, [crestTex]);

  useEffect(() => {
    return () => {
      plateTex?.dispose();
    };
  }, [plateTex]);

  return (
    <group position={[cx, 0, 0.068]}>
      {/* Recessed champagne-brass architectural perimeter inlay molding (clears tall gold handle) */}
      {[-0.56, 0.56].map((rx) => (
        <mesh key={rx} position={[rx, 0, 0]}>
          <boxGeometry args={[0.018, 3.62, 0.014]} />
          <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.92} roughness={0.18} />
        </mesh>
      ))}
      {[-1.8, 1.8].map((ry) => (
        <mesh key={ry} position={[0, ry, 0]}>
          <boxGeometry args={[1.14, 0.018, 0.014]} />
          <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.92} roughness={0.18} />
        </mesh>
      ))}
      {/* Subtle lower horizontal brass kick-rail band */}
      <mesh position={[0, -1.32, 0]}>
        <boxGeometry args={[1.12, 0.016, 0.012]} />
        <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.9} roughness={0.22} />
      </mesh>

      {side === "left" && crestTex && (
        <group position={[0, 1.02, 0.01]}>
          {/* Dark walnut circular medallion backing bezel */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.31, 0.31, 0.022, 48]} />
            <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.014]}>
            <circleGeometry args={[0.29, 48]} />
            <meshBasicMaterial map={crestTex} toneMapped={false} fog={false} />
          </mesh>
        </group>
      )}

      {side === "right" && plateTex && (
        <group position={[0, 1.02, 0.01]}>
          <mesh>
            <boxGeometry args={[0.92, 0.48, 0.022]} />
            <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.014]}>
            <planeGeometry args={[0.88, 0.44]} />
            <meshBasicMaterial map={plateTex} toneMapped={false} fog={false} />
          </mesh>
        </group>
      )}
    </group>
  );
}

/**
 * Complete High-Craft Exterior Architectural Wall System for the Luxury Villa:
 * - Fixes upper floor window z-clipping behind solid walls
 * - Adds backlit CNC jali panel, real 3D teak louver slats, brass inlays & wall sconces
 * - Adds recessed bronze-framed sliding windows, cove LED strips & balcony planter boxes
 * - Upgrades portico fascia directly above the entrance doors
 */
export function ExteriorWallDesign({
  travertineTex,
  teakLouverTex,
  doorWoodTex,
  castShadow = true,
}: ExteriorWallDesignProps) {
  const glassSpigots = [-11.2, -8.4, -5.6, -2.8, 0, 2.8, 5.6, 8.4, 11.2];

  const { travertineFacadeTex, onyxTex, jaliTex, washTex, fasciaTex } = useMemo(
    () => ({
      travertineFacadeTex: createTravertineFacadeTexture(),
      onyxTex: createBacklitOnyxTexture(),
      jaliTex: createCncJaliScreenTexture(),
      washTex: createSconceWashTexture(),
      fasciaTex: createFasciaSignTexture(),
    }),
    [],
  );

  useEffect(() => {
    return () => {
      travertineFacadeTex.dispose();
      onyxTex.dispose();
      jaliTex.dispose();
      washTex.dispose();
      fasciaTex.dispose();
    };
  }, [travertineFacadeTex, onyxTex, jaliTex, washTex, fasciaTex]);

  return (
    <group name="exterior-wall-architecture">
      {/* ================= GROUND FLOOR PORTICO COLUMNS (x = ±3.32) ================= */}
      {[-3.32, 3.32].map((px) => {
        const innerDir = px < 0 ? 1 : -1;
        return (
          <group key={px}>
            {/* Recessed champagne-brass vertical accent inlay channels */}
            <mesh position={[px - innerDir * 0.44, 2.34, 0.935]}>
              <boxGeometry args={[0.032, 4.55, 0.025]} />
              <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[px + innerDir * 0.44, 2.34, 0.935]}>
              <boxGeometry args={[0.032, 4.55, 0.025]} />
              <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.9} roughness={0.2} />
            </mesh>
            {/* Horizontal brass band collars at base & crown */}
            {[0.28, 4.38].map((by) => (
              <mesh key={by} position={[px, by, 0.932]}>
                <boxGeometry args={[1.38, 0.04, 0.03]} />
                <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.88} roughness={0.22} />
              </mesh>
            ))}
            {/* Up/down brushed-brass architectural wall sconce */}
            <ArchitecturalSconce position={[px, 2.65, 0.93]} />
          </group>
        );
      })}

      {/* ================= GROUND FLOOR FLANKING WALLS (x = ±6.8) ================= */}
      {[-6.8, 6.8].map((wx) => (
        <group key={wx}>
          {/* Realistic bronze-framed sliding glass window with warm backlit interior */}
          <FramedVillaWindow
            position={[wx, 2.32, 0.31]}
            width={3.55}
            height={3.42}
            travertineTex={travertineTex}
            castShadow={castShadow}
          />
          {/* Flanking brass vertical feature trim ribs & horizontal travertine groove inlays */}
          {[-2.18, 2.18].map((rx) => (
            <mesh key={rx} position={[wx + rx, 2.32, 0.315]}>
              <boxGeometry args={[0.038, 4.2, 0.04]} />
              <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.88} roughness={0.22} />
            </mesh>
          ))}
          {[1.18, 2.32, 3.46].map((gy) => (
            <mesh key={gy} position={[wx + Math.sign(wx) * 2.65, gy, 0.31]}>
              <boxGeometry args={[0.85, 0.025, 0.025]} />
              <meshStandardMaterial color="#b9aa94" roughness={0.72} />
            </mesh>
          ))}
          {/* Warm architectural wall sconces flanking each ground floor window */}
          <ArchitecturalSconce position={[wx - 2.55, 2.7, 0.31]} />
          <ArchitecturalSconce position={[wx + 2.55, 2.7, 0.31]} />
        </group>
      ))}

      {/* ================= GROUND FLOOR OUTER TEAK LOUVER WINGS (x = ±11.6, front z = +1.2) ================= */}
      {[-11.6, 11.6].map((tx) => (
        <group key={tx}>
          <TeakLouverArray
            position={[tx, 2.35, 1.2]}
            width={3.45}
            height={4.42}
            slatCount={18}
            depth={0.11}
            teakLouverTex={teakLouverTex}
            castShadow={castShadow}
          />
          {/* Twin brushed-brass horizontal shadow-gap bands */}
          {[0.45, 4.26].map((by) => (
            <mesh key={by} position={[tx, by, 1.26]}>
              <boxGeometry args={[3.78, 0.045, 0.08]} />
              <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.9} roughness={0.2} />
            </mesh>
          ))}
          {/* Center architectural sconce */}
          <ArchitecturalSconce position={[tx, 2.65, 1.29]} />
        </group>
      ))}

      {/* ================= BALCONY FASCIA, SOFFIT LEDS & GLASS SPIGOTS ================= */}
      {/* Refined walnut-bronze entrance fascia slab with crisp ultra-HD exterior brand plate */}
      <mesh position={[0, 4.72, 3.22]} castShadow={castShadow}>
        <boxGeometry args={[6.4, 0.36, 0.06]} />
        <meshStandardMaterial map={doorWoodTex} color="#6b452c" roughness={0.42} metalness={0.15} />
      </mesh>
      <mesh position={[0, 4.72, 3.262]}>
        <planeGeometry args={[6.18, 0.28]} />
        <meshBasicMaterial map={fasciaTex} toneMapped={false} fog={false} />
      </mesh>
      {[4.56, 4.88].map((by) => (
        <mesh key={by} position={[0, by, 3.268]}>
          <boxGeometry args={[6.42, 0.032, 0.028]} />
          <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.92} roughness={0.18} />
        </mesh>
      ))}

      {/* Warm concealed LED cove strip lighting under balcony slab & roof eaves */}
      <mesh position={[0, 4.48, 2.96]}>
        <boxGeometry args={[24.6, 0.025, 0.05]} />
        <meshStandardMaterial
          color={ARCH_COLORS.warmLed}
          emissive={ARCH_COLORS.ledEmissive}
          emissiveIntensity={1.45}
        />
      </mesh>
      <mesh position={[0.4, 8.45, 2.86]}>
        <boxGeometry args={[22.8, 0.028, 0.05]} />
        <meshStandardMaterial
          color={ARCH_COLORS.warmLed}
          emissive={ARCH_COLORS.ledEmissive}
          emissiveIntensity={1.45}
        />
      </mesh>

      {/* Architectural bronze glass railing spigots along balcony edge */}
      {glassSpigots.map((sx) => (
        <mesh key={sx} position={[sx, 5.02, 3.05]} castShadow={castShadow}>
          <boxGeometry args={[0.075, 0.24, 0.1]} />
          <meshStandardMaterial color={ARCH_COLORS.darkBronze} metalness={0.78} roughness={0.28} />
        </mesh>
      ))}

      {/* Linear Travertine Balcony Planter Boxes */}
      <BalconyPlanterBox
        position={[-9.5, 4.93, 2.45]}
        width={2.6}
        travertineTex={travertineTex}
        castShadow={castShadow}
      />
      <BalconyPlanterBox
        position={[9.5, 4.93, 2.45]}
        width={2.6}
        travertineTex={travertineTex}
        castShadow={castShadow}
      />

      {/* ================= UPPER FLOOR LEFT TRAVERTINE FEATURE WALL (x = -5.2, front z = 0.0) ================= */}
      {/* Full-width honed Roman travertine ashlar stone facade cladding */}
      <mesh position={[-5.2, 6.7, 0.008]} receiveShadow>
        <planeGeometry args={[9.38, 3.54]} />
        <meshStandardMaterial map={travertineFacadeTex} roughness={0.74} metalness={0.02} />
      </mesh>

      {/* Subtle architectural dark-bronze base & soffit shadow-gap trim bands */}
      <mesh position={[-5.2, 4.98, 0.03]}>
        <boxGeometry args={[9.38, 0.1, 0.06]} />
        <meshStandardMaterial color={ARCH_COLORS.darkBronze} roughness={0.42} metalness={0.45} />
      </mesh>
      <mesh position={[-5.2, 8.38, 0.03]}>
        <boxGeometry args={[9.38, 0.08, 0.06]} />
        <meshStandardMaterial color={ARCH_COLORS.darkBronze} roughness={0.42} metalness={0.45} />
      </mesh>
      {/* Brushed champagne-brass vertical accent inlay seams framing the central bay */}
      {[-7.28, -3.12].map((ix) => (
        <mesh key={ix} position={[ix, 6.7, 0.022]}>
          <boxGeometry args={[0.028, 3.34, 0.024]} />
          <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.9} roughness={0.2} />
        </mesh>
      ))}

      {/* Symmetrical 3D fluted teak louver wing pilasters tying into upper-right facade */}
      {[-9.12, -1.28].map((wx) => (
        <group key={wx}>
          <TeakLouverArray
            position={[wx, 6.7, 0.02]}
            width={1.26}
            height={3.32}
            slatCount={9}
            depth={0.11}
            teakLouverTex={teakLouverTex}
            castShadow={castShadow}
          />
          <mesh position={[wx, 5.04, 0.07]}>
            <boxGeometry args={[1.38, 0.04, 0.12]} />
            <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[wx, 8.34, 0.07]}>
            <boxGeometry args={[1.38, 0.04, 0.12]} />
            <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Signature Backlit Onyx & Laser-Cut CNC Jali Triptych Panel */}
      <BacklitCncWallPanel
        position={[-5.2, 6.84, 0.02]}
        width={3.92}
        height={2.58}
        onyxTex={onyxTex}
        jaliTex={jaliTex}
        castShadow={castShadow}
      />

      {/* Flanking vertical brushed-brass sconces with soft wall-wash gradient */}
      <ArchitecturalSconce position={[-7.84, 6.94, 0.022]} washTex={washTex} />
      <ArchitecturalSconce position={[-2.56, 6.94, 0.022]} washTex={washTex} />

      {/* ================= UPPER FLOOR RIGHT 3D TEAK LOUVER WALL (x = +5.8, front z = 0.0) ================= */}
      <TeakLouverArray
        position={[5.8, 6.74, 0.01]}
        width={8.5}
        height={3.45}
        slatCount={36}
        depth={0.12}
        teakLouverTex={teakLouverTex}
        castShadow={castShadow}
      />
      {/* Architectural horizontal brass trim bands across upper teak wing */}
      {[5.14, 8.28].map((by) => (
        <mesh key={by} position={[5.8, by, 0.085]}>
          <boxGeometry args={[8.9, 0.045, 0.08]} />
          <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
      {/* Recessed horizontal clerestory accent window inset cleanly inside right wing */}
      <FramedVillaWindow
        position={[5.8, 6.72, 0.14]}
        width={3.6}
        height={1.85}
        travertineTex={travertineTex}
        castShadow={castShadow}
      />
      {/* Flanking warm architectural brass sconces on upper teak wing */}
      <ArchitecturalSconce position={[2.85, 6.72, 0.14]} />
      <ArchitecturalSconce position={[8.75, 6.72, 0.14]} />

      {/* ================= UPPER FLOOR CENTRAL PANORAMIC GLAZED BAY (x = -0.5..+1.3, z = +0.05) ================= */}
      <FramedVillaWindow
        position={[0.4, 6.74, 0.05]}
        width={1.72}
        height={3.38}
        travertineTex={travertineTex}
        castShadow={castShadow}
      />
    </group>
  );
}
