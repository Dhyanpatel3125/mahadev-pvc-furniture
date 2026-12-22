import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

// Shared cached procedural botanical, landscape & sky textures (zero external downloads, ultra-fast 60 FPS)
interface NatureTextureBank {
  leafCluster: THREE.CanvasTexture;
  oliveCluster: THREE.CanvasTexture;
  shrubSpray: THREE.CanvasTexture;
  bark: THREE.CanvasTexture;
  cloud: THREE.CanvasTexture;
  skyDome: THREE.CanvasTexture;
  sunGlow: THREE.CanvasTexture;
  mountainFar: THREE.CanvasTexture;
  mountainMid: THREE.CanvasTexture;
  mountainNear: THREE.CanvasTexture;
  grassMap: THREE.CanvasTexture;
  grassBump: THREE.CanvasTexture;
  grassTuft: THREE.CanvasTexture;
}

let cachedBank: NatureTextureBank | null = null;

function makeRand(seedInit: number) {
  let s = seedInit >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function createLeafClusterTexture(
  palette: readonly string[],
  seed: number,
  leafCount: number,
  leafLen: number,
  leafWid: number,
): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const rand = makeRand(seed);

    // Subtle organic woody twigs radiating from center-bottom
    ctx.strokeStyle = "#483524";
    ctx.lineCap = "round";
    for (let b = 0; b < 9; b++) {
      const ang = -Math.PI / 2 + (rand() - 0.5) * 2.1;
      const len = 100 + rand() * 120;
      ctx.lineWidth = 3 + rand() * 3.5;
      ctx.beginPath();
      ctx.moveTo(size / 2 + (rand() - 0.5) * 32, size * 0.62);
      ctx.quadraticCurveTo(
        size / 2 + Math.cos(ang) * len * 0.5,
        size * 0.55 + Math.sin(ang) * len * 0.45,
        size / 2 + Math.cos(ang) * len,
        size * 0.5 + Math.sin(ang) * len,
      );
      ctx.stroke();
    }

    // Layered individual natural leaves (back dark shadows -> bright sunlit outer leaves)
    for (let i = 0; i < leafCount; i++) {
      const rNorm = Math.pow(rand(), 0.62);
      const theta = rand() * Math.PI * 2;
      const lx = size / 2 + Math.cos(theta) * rNorm * (size * 0.42);
      const ly = size * 0.5 + Math.sin(theta) * rNorm * (size * 0.4);
      const rot = theta + (rand() - 0.5) * 1.4;
      const lw = leafLen * (0.72 + rand() * 0.58);
      const lh = leafWid * (0.72 + rand() * 0.52);

      // Sunlit greens on outer/upper canopy, richer shadow greens deeper inside
      const lightBias = Math.min(1, Math.max(0, (1 - ly / size) * 0.6 + rNorm * 0.4));
      const pIdx = Math.min(
        palette.length - 1,
        Math.floor(lightBias * palette.length * 0.85 + rand() * 1.6),
      );
      const fill = palette[pIdx]!;

      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.moveTo(-lw * 0.5, 0);
      ctx.quadraticCurveTo(0, -lh * 0.85, lw * 0.5, 0);
      ctx.quadraticCurveTo(0, lh * 0.85, -lw * 0.5, 0);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();

      // Delicate lighter center vein highlight
      ctx.strokeStyle = "rgba(225, 240, 190, 0.24)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-lw * 0.42, 0);
      ctx.lineTo(lw * 0.4, 0);
      ctx.stroke();
      ctx.restore();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 4;
  return tex;
}

function createBarkTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext("2d");
  if (ctx) {
    const rand = makeRand(9012);
    ctx.fillStyle = "#523f2e";
    ctx.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 190; i++) {
      const x = rand() * 256;
      const y = rand() * 512;
      const w = 2 + rand() * 7;
      const h = 24 + rand() * 90;
      const dark = rand() > 0.38;
      ctx.fillStyle = dark
        ? `rgba(38, 27, 18, ${0.22 + rand() * 0.32})`
        : `rgba(122, 102, 82, ${0.15 + rand() * 0.2})`;
      ctx.fillRect(x, y, w, h);
    }
    // Subtle moss flecks near base
    for (let i = 0; i < 45; i++) {
      ctx.fillStyle = `rgba(74, 96, 56, ${0.12 + rand() * 0.16})`;
      ctx.fillRect(rand() * 256, 360 + rand() * 150, 6 + rand() * 16, 4 + rand() * 14);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createSoftCloudTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, w, h);
    const puffs: readonly [number, number, number, number][] = [
      [150, 145, 92, 0.55],
      [215, 118, 108, 0.72],
      [295, 128, 98, 0.68],
      [365, 150, 80, 0.52],
      [255, 160, 112, 0.62],
      [188, 164, 78, 0.45],
      [325, 162, 78, 0.48],
    ];
    for (const [px, py, r, a] of puffs) {
      const g = ctx.createRadialGradient(px, py - r * 0.12, r * 0.1, px, py, r);
      g.addColorStop(0, `rgba(255, 252, 246, ${a})`);
      g.addColorStop(0.55, `rgba(248, 243, 236, ${a * 0.55})`);
      g.addColorStop(1, "rgba(240, 236, 230, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPanoramicSkyTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (ctx) {
    // Rich sunlit cerulean-blue zenith fading smoothly to warm golden-peach horizon
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#265a96");
    g.addColorStop(0.24, "#4b89c4");
    g.addColorStop(0.42, "#87bce5");
    g.addColorStop(0.5, "#cbe1f0");
    g.addColorStop(0.54, "#f7e7c8");
    g.addColorStop(0.62, "#d8c9b0");
    g.addColorStop(1.0, "#8fa18a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle warm atmospheric sunlight scattering on the upper-right sky horizon
    const warm = ctx.createRadialGradient(w * 0.62, h * 0.45, 20, w * 0.62, h * 0.45, w * 0.42);
    warm.addColorStop(0, "rgba(255, 244, 210, 0.55)");
    warm.addColorStop(0.45, "rgba(255, 224, 170, 0.22)");
    warm.addColorStop(1, "rgba(255, 224, 170, 0)");
    ctx.fillStyle = warm;
    ctx.fillRect(0, 0, w, h);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSunGlowTexture(): THREE.CanvasTexture {
  const s = 256;
  const c = document.createElement("canvas");
  c.width = s;
  c.height = s;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, s, s);
    const g = ctx.createRadialGradient(s / 2, s / 2, 4, s / 2, s / 2, s / 2);
    g.addColorStop(0.0, "rgba(255, 255, 245, 1.0)");
    g.addColorStop(0.14, "rgba(255, 245, 204, 0.92)");
    g.addColorStop(0.32, "rgba(255, 220, 148, 0.48)");
    g.addColorStop(0.65, "rgba(255, 202, 122, 0.14)");
    g.addColorStop(1.0, "rgba(255, 195, 110, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a seamless 360-degree wrap-around realistic mountain range texture
 * with periodic multi-octave ridges, sunlit rock/snow faces, shaded ravines,
 * pine-forested foothill texture, and natural misty atmospheric base blending.
 */
function createMountainLayerTexture({
  seed,
  skyTopAlpha = true,
  peakColor,
  slopeLitColor,
  slopeShadowColor,
  mistColor,
  octaves,
  baseY,
  amp,
  treeLine = false,
  snowCaps = false,
}: {
  seed: number;
  skyTopAlpha?: boolean;
  peakColor: string;
  slopeLitColor: string;
  slopeShadowColor: string;
  mistColor: string;
  octaves: number;
  baseY: number;
  amp: number;
  treeLine?: boolean;
  snowCaps?: boolean;
}): THREE.CanvasTexture {
  const w = 2048;
  const h = 384;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, w, h);
    const rand = makeRand(seed);

    // Strictly periodic ridgeline so left (0) & right (w) edges wrap seamlessly around 360° cylinder
    const harmonicPhases = Array.from({ length: octaves }).map(() => rand() * Math.PI * 2);
    const pts: number[] = [];
    for (let x = 0; x <= w; x += 2) {
      const t = (x / w) * Math.PI * 2;
      let v = 0;
      let norm = 0;
      for (let k = 0; k < octaves; k++) {
        const freq = k === 0 ? 3 : k === 1 ? 6 : k === 2 ? 11 : k === 3 ? 19 : 31 + k * 7;
        const wt = 1 / Math.pow(k + 1, 0.92);
        const wave = 1 - Math.abs(Math.sin(t * freq * 0.5 + harmonicPhases[k]!));
        v += Math.pow(wave, snowCaps ? 1.55 : 1.15) * wt;
        norm += wt;
      }
      const n = v / Math.max(0.001, norm);
      let py = baseY - n * amp;
      if (treeLine) {
        // Subtle fine serrated conifer/canopy treeline silhouette
        py -= Math.abs(Math.sin(t * 95 + harmonicPhases[0]!)) * 9;
        py -= Math.abs(Math.cos(t * 143)) * 5;
      }
      pts.push(Math.max(18, Math.min(h - 24, py)));
    }

    // Clip to mountain body
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let i = 0; i < pts.length; i++) ctx.lineTo(i * 2, pts[i]!);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.clip();

    // Base vertical atmospheric rock/forest gradient
    const baseGrad = ctx.createLinearGradient(0, baseY - amp * 1.1, 0, h);
    baseGrad.addColorStop(0.0, peakColor);
    baseGrad.addColorStop(0.58, slopeShadowColor);
    baseGrad.addColorStop(1.0, mistColor);
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    // Sculpted sunlit & shadowed mountain facets + ridgeline crags
    for (let i = 2; i < pts.length - 2; i += 2) {
      const slope = pts[i + 2]! - pts[i - 2]!;
      const x = i * 2;
      const py = pts[i]!;
      if (slope > 0.28) {
        // Sunlit right-facing rock face
        ctx.fillStyle = slopeLitColor;
        ctx.globalAlpha = Math.min(0.68, 0.14 + slope * 0.12);
        ctx.beginPath();
        ctx.moveTo(x, py);
        ctx.lineTo(x + 26 + (i % 7) * 5, h);
        ctx.lineTo(x - 10, h);
        ctx.closePath();
        ctx.fill();
      } else if (slope < -0.28) {
        // Deep shaded ravine / cool cliff face
        ctx.fillStyle = slopeShadowColor;
        ctx.globalAlpha = Math.min(0.62, 0.18 + Math.abs(slope) * 0.11);
        ctx.beginPath();
        ctx.moveTo(x, py);
        ctx.lineTo(x + 12, h);
        ctx.lineTo(x - 32 - (i % 5) * 6, h);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    // Fine rocky strata / sunlit alpine snow streaks on far peaks
    if (snowCaps) {
      const snowLimit = baseY - amp * 0.56;
      for (let i = 0; i < pts.length; i += 3) {
        const py = pts[i]!;
        if (py < snowLimit) {
          const depth = Math.min(54, (snowLimit - py) * 1.45 + 14);
          const sg = ctx.createLinearGradient(0, py, 0, py + depth);
          sg.addColorStop(0, "rgba(248, 250, 252, 0.78)");
          sg.addColorStop(0.55, "rgba(225, 234, 243, 0.42)");
          sg.addColorStop(1, "rgba(210, 224, 236, 0)");
          ctx.fillStyle = sg;
          ctx.fillRect(i * 2 - 2, py, 7, depth);
        }
      }
    }

    // Subtle pine/foliage textural grain across hills
    for (let i = 0; i < (treeLine ? 2200 : 900); i++) {
      const px = rand() * w;
      const py = baseY - amp + rand() * (amp + 90);
      ctx.fillStyle =
        rand() > 0.48
          ? `rgba(255, 250, 235, ${treeLine ? 0.06 : 0.04})`
          : `rgba(20, 32, 22, ${treeLine ? 0.18 : 0.08})`;
      ctx.fillRect(px, py, 3 + rand() * 8, 2 + rand() * 14);
    }

    // Natural misty horizon base haze blending mountains seamlessly into ground/sky
    const haze = ctx.createLinearGradient(0, h - 105, 0, h);
    haze.addColorStop(0, "rgba(216, 230, 240, 0)");
    haze.addColorStop(1, skyTopAlpha ? mistColor : "rgba(74, 96, 56, 0.85)");
    ctx.fillStyle = haze;
    ctx.fillRect(0, h - 105, w, 105);

    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Generates photorealistic lush manicured lawn grass albedo + bump maps
 * with thousands of individually angled blades, organic sunlight patches,
 * subtle estate mowing stripes, and dry warm straw flecks (zero cartoon flat green!).
 */
function createRealisticGrassTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const s = 512;
  const c = document.createElement("canvas");
  c.width = s;
  c.height = s;
  const ctx = c.getContext("2d");

  const bc = document.createElement("canvas");
  bc.width = s;
  bc.height = s;
  const bctx = bc.getContext("2d");

  if (ctx && bctx) {
    const rand = makeRand(5521);

    // Rich shaded organic turf soil base
    ctx.fillStyle = "#3f532c";
    ctx.fillRect(0, 0, s, s);
    bctx.fillStyle = "#484848";
    bctx.fillRect(0, 0, s, s);

    // Subtle organic lawn mowing stripe contrast
    for (let stripe = 0; stripe < 4; stripe++) {
      if (stripe % 2 === 0) {
        ctx.fillStyle = "rgba(116, 146, 72, 0.14)";
        ctx.fillRect(0, stripe * (s / 4), s, s / 4);
      }
    }

    // Soft organic tonal earth & sunlit meadow patches
    for (let i = 0; i < 90; i++) {
      const px = rand() * s;
      const py = rand() * s;
      const pr = 18 + rand() * 52;
      const g = ctx.createRadialGradient(px, py, 2, px, py, pr);
      const isWarm = rand() > 0.45;
      g.addColorStop(0, isWarm ? "rgba(112, 138, 66, 0.18)" : "rgba(42, 58, 28, 0.18)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
    }

    // 7,500 individually drawn curved grass blades in realistic meadow/olive/straw colors
    const colors = [
      "#2d3e1e",
      "#3a4f26",
      "#48612f",
      "#557138",
      "#648241",
      "#74924c",
      "#8c9854", // occasional sunlit warm dry blade
    ];
    for (let i = 0; i < 7500; i++) {
      const x = rand() * s;
      const y = rand() * s;
      const len = 5 + rand() * 11;
      const lean = (rand() - 0.5) * 6;
      const col = colors[Math.floor(rand() * colors.length)]!;
      ctx.strokeStyle = col;
      ctx.lineWidth = 0.8 + rand() * 1.1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + lean * 0.5, y - len * 0.5, x + lean, y - len);
      ctx.stroke();

      // Matching bump highlight for blade ridges catching low sunlight
      if (i % 2 === 0) {
        const lum = Math.round(95 + rand() * 145);
        bctx.strokeStyle = `rgb(${lum},${lum},${lum})`;
        bctx.lineWidth = 1.0;
        bctx.beginPath();
        bctx.moveTo(x, y);
        bctx.lineTo(x + lean, y - len);
        bctx.stroke();
      }
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(22, 16);
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bc);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(22, 16);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

function createGrassTuftTexture(): THREE.CanvasTexture {
  const s = 128;
  const c = document.createElement("canvas");
  c.width = s;
  c.height = s;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, s, s);
    const rand = makeRand(3141);
    const colors = ["#324720", "#455e2c", "#587638", "#6d8c45", "#869a52"];
    for (let i = 0; i < 26; i++) {
      const bx = 28 + rand() * 72;
      const tipX = bx + (bx - 64) * 0.72 + (rand() - 0.5) * 20;
      const h = 42 + rand() * 68;
      ctx.strokeStyle = colors[i % colors.length]!;
      ctx.lineWidth = 3 + rand() * 2.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(bx, s - 2);
      ctx.quadraticCurveTo((bx + tipX) * 0.5, s - h * 0.6, tipX, s - h);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function getNatureBank(): NatureTextureBank {
  if (!cachedBank) {
    const grass = createRealisticGrassTextures();
    cachedBank = {
      leafCluster: createLeafClusterTexture(
        ["#22351b", "#2d4523", "#3b582c", "#4d6d36", "#5e7f42", "#72944e", "#87a85d"],
        1047,
        240,
        42,
        16,
      ),
      oliveCluster: createLeafClusterTexture(
        ["#3e4c36", "#4d5e43", "#5e7152", "#718463", "#879977", "#99aa89"],
        3319,
        230,
        46,
        11,
      ),
      shrubSpray: createLeafClusterTexture(
        ["#21331a", "#2c4623", "#39592d", "#4b6f39", "#608546", "#749956"],
        7213,
        210,
        36,
        15,
      ),
      bark: createBarkTexture(),
      cloud: createSoftCloudTexture(),
      skyDome: createPanoramicSkyTexture(),
      sunGlow: createSunGlowTexture(),
      mountainFar: createMountainLayerTexture({
        seed: 101,
        peakColor: "#6380a0",
        slopeLitColor: "#dce6f0",
        slopeShadowColor: "#536e8c",
        mistColor: "#c4d8e8",
        octaves: 5,
        baseY: 318,
        amp: 215,
        snowCaps: true,
      }),
      mountainMid: createMountainLayerTexture({
        seed: 307,
        peakColor: "#48635d",
        slopeLitColor: "#9eb398",
        slopeShadowColor: "#39524c",
        mistColor: "#a7beac",
        octaves: 5,
        baseY: 326,
        amp: 158,
      }),
      mountainNear: createMountainLayerTexture({
        seed: 619,
        skyTopAlpha: false,
        peakColor: "#3c5933",
        slopeLitColor: "#7f9c58",
        slopeShadowColor: "#2f4728",
        mistColor: "#4c6838",
        octaves: 4,
        baseY: 332,
        amp: 112,
        treeLine: true,
      }),
      grassMap: grass.map,
      grassBump: grass.bumpMap,
      grassTuft: createGrassTuftTexture(),
    };
  }
  return cachedBank;
}

/**
 * Exposes shared photorealistic manicured lawn grass albedo + bump textures.
 */
export function useRealisticGrassTextures() {
  const bank = useMemo(() => getNatureBank(), []);
  return { map: bank.grassMap, bumpMap: bank.grassBump };
}

/**
 * Low natural grass tuft cluster for softening curb & stepping-stone edges.
 */
export function GrassEdgeTuft({
  position,
  scale = 1,
  seed = 1,
}: {
  position: [number, number, number];
  scale?: number;
  seed?: number;
}) {
  const bank = useMemo(() => getNatureBank(), []);
  return (
    <group position={position} scale={scale}>
      {[0, Math.PI / 3, (2 * Math.PI) / 3].map((a) => (
        <mesh key={a} position={[0, 0.16, 0]} rotation={[0, a + seed, 0]}>
          <planeGeometry args={[0.42, 0.34]} />
          <meshStandardMaterial
            map={bank.grassTuft}
            alphaTest={0.32}
            side={THREE.DoubleSide}
            roughness={0.88}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Realistic Branching 3D Tree with furrowed bark trunk, angled branches,
 * alpha-cutout multi-leaf foliage cards & gentle living wind sway (zero cartoon blobs!).
 */
export function RealisticTree({
  position,
  scale = 1,
  height = 5.4,
  seed = 1,
  castShadow = true,
}: {
  position: [number, number, number];
  scale?: number;
  height?: number;
  seed?: number;
  castShadow?: boolean;
}) {
  const crownRef = useRef<THREE.Group>(null);
  const bank = useMemo(() => getNatureBank(), []);

  const cards = useMemo(() => {
    const rand = makeRand(Math.round(seed * 997 + height * 131));
    const list: Array<{
      pos: [number, number, number];
      rot: [number, number, number];
      size: number;
      tint: string;
    }> = [];
    const baseY = height * 0.56;
    const spreadR = height * 0.34;
    const tints = ["#dce5cf", "#c7d6b4", "#e4ebd9", "#b8cca0", "#d4e0c2"];
    const cardCount = 24;
    for (let i = 0; i < cardCount; i++) {
      const layer = i / cardCount;
      const angle = i * 2.39996 + rand() * 0.4; // golden-angle natural phyllotaxis distribution
      const rad = Math.sqrt(1 - layer * 0.65) * spreadR * (0.45 + rand() * 0.65);
      const cy = baseY + layer * height * 0.34 + (rand() - 0.5) * 0.4;
      list.push({
        pos: [Math.cos(angle) * rad, cy, Math.sin(angle) * rad],
        rot: [(rand() - 0.5) * 0.9, angle + (rand() - 0.5) * 0.8, (rand() - 0.5) * 0.7],
        size: height * (0.34 + (1 - layer) * 0.14 + rand() * 0.08),
        tint: tints[i % tints.length]!,
      });
    }
    return list;
  }, [height, seed]);

  useFrame(({ clock }) => {
    if (!crownRef.current) return;
    const t = clock.getElapsedTime();
    crownRef.current.rotation.z = Math.sin(t * 0.82 + seed) * 0.022;
    crownRef.current.rotation.x = Math.cos(t * 0.64 + seed * 1.4) * 0.016;
  });

  const trunkH = height * 0.58;
  const trunkR = height * 0.036;

  return (
    <group position={position} scale={scale}>
      {/* Tapered realistic bark trunk */}
      <mesh position={[0, trunkH * 0.5, 0]} castShadow={castShadow} receiveShadow>
        <cylinderGeometry args={[trunkR * 0.55, trunkR * 1.15, trunkH, 10]} />
        <meshStandardMaterial map={bank.bark} roughness={0.94} />
      </mesh>
      {/* Root flare */}
      <mesh position={[0, trunkH * 0.08, 0]} castShadow={castShadow}>
        <cylinderGeometry args={[trunkR * 1.05, trunkR * 1.65, trunkH * 0.18, 9]} />
        <meshStandardMaterial map={bank.bark} roughness={0.96} />
      </mesh>

      {/* Natural splayed upper branches + wind-animated leaf-card crown */}
      <group ref={crownRef}>
        {[
          { x: -0.35, z: 0.22, rz: 0.56, rx: 0.28 },
          { x: 0.36, z: -0.18, rz: -0.52, rx: -0.24 },
          { x: 0.12, z: 0.36, rz: -0.22, rx: 0.54 },
          { x: -0.18, z: -0.34, rz: 0.28, rx: -0.48 },
        ].map((br, i) => (
          <mesh
            key={i}
            position={[br.x * (height / 5.4), trunkH * 0.96, br.z * (height / 5.4)]}
            rotation={[br.rx, 0, br.rz]}
            castShadow={castShadow}
          >
            <cylinderGeometry args={[trunkR * 0.22, trunkR * 0.44, height * 0.28, 7]} />
            <meshStandardMaterial map={bank.bark} roughness={0.94} />
          </mesh>
        ))}

        {cards.map((card, i) => (
          <mesh
            key={i}
            position={card.pos}
            rotation={card.rot}
            castShadow={castShadow && i % 3 === 0}
            receiveShadow
          >
            <planeGeometry args={[card.size, card.size]} />
            <meshStandardMaterial
              map={bank.leafCluster}
              color={card.tint}
              alphaTest={0.34}
              side={THREE.DoubleSide}
              roughness={0.82}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/**
 * Realistic potted Mediterranean Olive Tree using branching bark stems and
 * crossed silvery-sage olive foliage cards gently swaying in the breeze.
 */
export function RealisticOlivePlanter({
  position,
  scale = 1,
  travertineTex,
  seed = 1,
}: {
  position: [number, number, number];
  scale?: number;
  travertineTex: THREE.CanvasTexture;
  seed?: number;
}) {
  const crownRef = useRef<THREE.Group>(null);
  const bank = useMemo(() => getNatureBank(), []);

  const potGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.32, 0),
      new THREE.Vector2(0.42, 0.25),
      new THREE.Vector2(0.47, 0.56),
      new THREE.Vector2(0.45, 0.72),
      new THREE.Vector2(0.4, 0.72),
      new THREE.Vector2(0.39, 0.65),
      new THREE.Vector2(0, 0.65),
    ];
    return new THREE.LatheGeometry(pts, 24);
  }, []);

  const oliveCards = useMemo(() => {
    const rand = makeRand(Math.round(seed * 733 + 17));
    return Array.from({ length: 16 }).map((_, i) => {
      const ang = i * 2.39996 + rand() * 0.4;
      const rad = 0.14 + (i / 16) * 0.42;
      return {
        pos: [Math.cos(ang) * rad, 1.72 + rand() * 0.58, Math.sin(ang) * rad] as [
          number,
          number,
          number,
        ],
        rot: [(rand() - 0.5) * 0.8, ang, (rand() - 0.5) * 0.65] as [number, number, number],
        size: 0.72 + rand() * 0.28,
      };
    });
  }, [seed]);

  useFrame(({ clock }) => {
    if (!crownRef.current) return;
    const t = clock.getElapsedTime();
    crownRef.current.rotation.z = Math.sin(t * 0.95 + seed) * 0.024;
  });

  return (
    <group position={position} scale={scale}>
      <mesh geometry={potGeo} castShadow receiveShadow>
        <meshStandardMaterial map={travertineTex} roughness={0.78} />
      </mesh>
      <mesh position={[0, 1.12, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.08, 1.04, 10]} />
        <meshStandardMaterial map={bank.bark} roughness={0.94} />
      </mesh>
      <mesh position={[-0.14, 1.54, 0.06]} rotation={[0.1, 0, 0.44]} castShadow>
        <cylinderGeometry args={[0.024, 0.042, 0.66, 8]} />
        <meshStandardMaterial map={bank.bark} roughness={0.94} />
      </mesh>
      <mesh position={[0.15, 1.56, -0.05]} rotation={[-0.12, 0, -0.4]} castShadow>
        <cylinderGeometry args={[0.024, 0.04, 0.64, 8]} />
        <meshStandardMaterial map={bank.bark} roughness={0.94} />
      </mesh>
      <group ref={crownRef}>
        {oliveCards.map((card, i) => (
          <mesh key={i} position={card.pos} rotation={card.rot}>
            <planeGeometry args={[card.size, card.size]} />
            <meshStandardMaterial
              map={bank.oliveCluster}
              alphaTest={0.32}
              side={THREE.DoubleSide}
              roughness={0.82}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/**
 * Realistic Shrub built from crossed botanical alpha-cutout leaf cards with subtle breeze sway.
 */
export function RealisticShrub({
  position,
  scale = 1,
  tint = "#dce6cf",
  seed = 1,
  castShadow = true,
}: {
  position: [number, number, number];
  scale?: number;
  tint?: string;
  seed?: number;
  castShadow?: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const bank = useMemo(() => getNatureBank(), []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z = Math.sin(clock.getElapsedTime() * 1.15 + seed) * 0.025;
  });

  const angles = [0, Math.PI / 3, (2 * Math.PI) / 3];
  return (
    <group ref={ref} position={position} scale={scale}>
      {angles.map((a, i) => (
        <mesh
          key={i}
          position={[0, 0.42, 0]}
          rotation={[0.08 * (i - 1), a + seed * 0.3, 0]}
          castShadow={castShadow && i === 0}
        >
          <planeGeometry args={[1.05, 0.92]} />
          <meshStandardMaterial
            map={bank.shrubSpray}
            color={tint}
            alphaTest={0.34}
            side={THREE.DoubleSide}
            roughness={0.84}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Realistic Blooming Garden Flower Cluster with crossed leaf base & delicate multi-petal blooms.
 */
export function RealisticFlowerBed({
  position,
  accentColor = "#e7b29e",
  seed = 1,
}: {
  position: [number, number, number];
  accentColor?: string;
  seed?: number;
}) {
  const bank = useMemo(() => getNatureBank(), []);
  const blooms = useMemo(() => {
    const rand = makeRand(Math.round(seed * 419 + 7));
    return Array.from({ length: 7 }).map(() => ({
      x: (rand() - 0.5) * 0.44,
      y: 0.24 + rand() * 0.14,
      z: (rand() - 0.5) * 0.44,
      r: 0.042 + rand() * 0.024,
    }));
  }, [seed]);

  return (
    <group position={position}>
      {[0, Math.PI / 2].map((ry) => (
        <mesh key={ry} position={[0, 0.22, 0]} rotation={[0.12, ry + seed, 0]}>
          <planeGeometry args={[0.68, 0.48]} />
          <meshStandardMaterial
            map={bank.shrubSpray}
            color="#d8e3ca"
            alphaTest={0.34}
            side={THREE.DoubleSide}
            roughness={0.86}
          />
        </mesh>
      ))}
      {blooms.map((b, i) => (
        <mesh key={i} position={[b.x, b.y, b.z]} rotation={[Math.PI / 2 - 0.35, 0, i]}>
          <circleGeometry args={[b.r, 6]} />
          <meshStandardMaterial color={accentColor} roughness={0.7} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

interface BirdFlightSpec {
  baseX: number;
  baseY: number;
  baseZ: number;
  radiusX: number;
  radiusZ: number;
  speed: number;
  phase: number;
  flapSpeed: number;
  scale: number;
}

const BIRD_SPECS: readonly BirdFlightSpec[] = [
  {
    baseX: -2,
    baseY: 16.5,
    baseZ: -26,
    radiusX: 28,
    radiusZ: 12,
    speed: 0.16,
    phase: 0.0,
    flapSpeed: 6.4,
    scale: 1.05,
  },
  {
    baseX: 4,
    baseY: 17.6,
    baseZ: -29,
    radiusX: 26,
    radiusZ: 14,
    speed: 0.16,
    phase: 0.22,
    flapSpeed: 6.8,
    scale: 0.92,
  },
  {
    baseX: -6,
    baseY: 15.8,
    baseZ: -28,
    radiusX: 30,
    radiusZ: 11,
    speed: 0.16,
    phase: 0.38,
    flapSpeed: 6.2,
    scale: 0.88,
  },
  {
    baseX: 8,
    baseY: 19.2,
    baseZ: -36,
    radiusX: 34,
    radiusZ: 15,
    speed: 0.13,
    phase: 1.6,
    flapSpeed: 5.8,
    scale: 0.82,
  },
  {
    baseX: 1,
    baseY: 20.1,
    baseZ: -39,
    radiusX: 32,
    radiusZ: 16,
    speed: 0.13,
    phase: 1.82,
    flapSpeed: 6.0,
    scale: 0.78,
  },
  {
    baseX: -12,
    baseY: 14.2,
    baseZ: -22,
    radiusX: 24,
    radiusZ: 10,
    speed: 0.19,
    phase: 3.1,
    flapSpeed: 7.2,
    scale: 0.96,
  },
  {
    baseX: -9,
    baseY: 15.0,
    baseZ: -25,
    radiusX: 25,
    radiusZ: 10,
    speed: 0.19,
    phase: 3.28,
    flapSpeed: 6.9,
    scale: 0.84,
  },
  {
    baseX: 14,
    baseY: 18.4,
    baseZ: -32,
    radiusX: 29,
    radiusZ: 13,
    speed: 0.145,
    phase: 4.5,
    flapSpeed: 6.1,
    scale: 0.9,
  },
  {
    baseX: 0,
    baseY: 21.8,
    baseZ: -44,
    radiusX: 36,
    radiusZ: 14,
    speed: 0.12,
    phase: 5.2,
    flapSpeed: 5.6,
    scale: 0.74,
  },
  {
    baseX: -5,
    baseY: 13.6,
    baseZ: -19,
    radiusX: 22,
    radiusZ: 9,
    speed: 0.21,
    phase: 2.35,
    flapSpeed: 7.4,
    scale: 0.92,
  },
];

const CLOUD_SPECS: ReadonlyArray<{
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  speed: number;
  opacity: number;
}> = [
  { x: -34, y: 26, z: -64, w: 32, h: 12, speed: 0.45, opacity: 0.9 },
  { x: 4, y: 30, z: -76, w: 40, h: 14, speed: 0.36, opacity: 0.86 },
  { x: 36, y: 25, z: -62, w: 28, h: 11, speed: 0.5, opacity: 0.88 },
  { x: -16, y: 33, z: -88, w: 46, h: 16, speed: 0.28, opacity: 0.78 },
  { x: 24, y: 32, z: -84, w: 36, h: 13, speed: 0.32, opacity: 0.82 },
];

function AnimatedBird({ spec }: { spec: BirdFlightSpec }) {
  const rootRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Group>(null);
  const rightWingRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const ang = t * spec.speed + spec.phase;
    const nx = spec.baseX + Math.cos(ang) * spec.radiusX;
    const nz = spec.baseZ + Math.sin(ang) * spec.radiusZ;
    const ny = spec.baseY + Math.sin(ang * 2.0 + spec.phase) * 1.1;

    // Velocity tangent so each bird faces smoothly along its gliding path
    const vx = -Math.sin(ang) * spec.radiusX;
    const vz = Math.cos(ang) * spec.radiusZ;
    const heading = Math.atan2(vx, vz);

    if (rootRef.current) {
      rootRef.current.position.set(nx, ny, nz);
      rootRef.current.rotation.set(0.05 * Math.cos(ang * 2), heading, -0.18 * Math.cos(ang));
    }

    // Natural intermittent flap + soaring glide rhythm
    const glideGate = Math.max(0.18, Math.sin(t * 0.75 + spec.phase) * 0.55 + 0.55);
    const flap = Math.sin(t * spec.flapSpeed + spec.phase * 3) * 0.58 * glideGate;
    if (leftWingRef.current) leftWingRef.current.rotation.z = flap;
    if (rightWingRef.current) rightWingRef.current.rotation.z = -flap;
  });

  return (
    <group ref={rootRef} scale={spec.scale}>
      {/* Sleek bird torso */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.09, 0.56, 6]} />
        <meshBasicMaterial color="#2a2826" />
      </mesh>
      {/* Left swept articulated wing */}
      <group ref={leftWingRef} position={[0.04, 0.02, 0.02]}>
        <mesh position={[0.38, 0, -0.06]} rotation={[-0.08, -0.22, 0]}>
          <boxGeometry args={[0.76, 0.022, 0.22]} />
          <meshBasicMaterial color="#2a2826" />
        </mesh>
        <mesh position={[0.84, 0.02, -0.18]} rotation={[-0.06, -0.46, 0.1]}>
          <boxGeometry args={[0.42, 0.016, 0.13]} />
          <meshBasicMaterial color="#3a3734" />
        </mesh>
      </group>
      {/* Right swept articulated wing */}
      <group ref={rightWingRef} position={[-0.04, 0.02, 0.02]}>
        <mesh position={[-0.38, 0, -0.06]} rotation={[-0.08, 0.22, 0]}>
          <boxGeometry args={[0.76, 0.022, 0.22]} />
          <meshBasicMaterial color="#2a2826" />
        </mesh>
        <mesh position={[-0.84, 0.02, -0.18]} rotation={[-0.06, 0.46, -0.1]}>
          <boxGeometry args={[0.42, 0.016, 0.13]} />
          <meshBasicMaterial color="#3a3734" />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Complete Natural Landscape Sky Environment:
 * - Vivid cerulean-to-gold panoramic sky dome (never washed-out grey)
 * - Radiant glowing golden sun & soft atmospheric halo
 * - 3 layered misty distant mountain ranges & foothills
 * - Bright sunlit drifting clouds & 10 articulated soaring birds
 */
export function RealisticSkyEnvironment() {
  const bank = useMemo(() => getNatureBank(), []);
  const cloudRefs = useRef<Array<THREE.Mesh | null>>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    CLOUD_SPECS.forEach((spec, idx) => {
      const m = cloudRefs.current[idx];
      if (!m) return;
      const span = 128;
      const x = ((spec.x + t * spec.speed + span / 2) % span) - span / 2;
      m.position.x = x;
    });
  });

  return (
    <group name="realistic-sky-sun-mountains-birds">
      {/* Panoramic Vivid Blue-to-Gold Sky Dome */}
      <mesh>
        <sphereGeometry args={[128, 36, 22]} />
        <meshBasicMaterial
          map={bank.skyDome}
          side={THREE.BackSide}
          depthWrite={false}
          toneMapped={false}
          fog={false}
        />
      </mesh>

      {/* Radiant Golden Sun Disc & Soft Atmospheric Halo */}
      <mesh position={[28, 22, -78]}>
        <planeGeometry args={[28, 28]} />
        <meshBasicMaterial
          map={bank.sunGlow}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
          fog={false}
        />
      </mesh>

      {/* 3 Seamless 360° Wrap-Around Atmospheric Mountain Ranges (zero cutoff edges anywhere!) */}
      <mesh position={[0, 11.5, 0]}>
        <cylinderGeometry args={[112, 112, 34, 96, 1, true]} />
        <meshBasicMaterial
          map={bank.mountainFar}
          side={THREE.BackSide}
          transparent
          alphaTest={0.04}
          depthWrite={false}
          toneMapped={false}
          fog={false}
        />
      </mesh>
      <mesh position={[0, 6.8, 0]}>
        <cylinderGeometry args={[94, 94, 24, 96, 1, true]} />
        <meshBasicMaterial
          map={bank.mountainMid}
          side={THREE.BackSide}
          transparent
          alphaTest={0.04}
          depthWrite={false}
          toneMapped={false}
          fog={false}
        />
      </mesh>
      <mesh position={[0, 3.2, 0]}>
        <cylinderGeometry args={[76, 76, 14, 96, 1, true]} />
        <meshBasicMaterial
          map={bank.mountainNear}
          side={THREE.BackSide}
          transparent
          alphaTest={0.04}
          depthWrite={false}
          toneMapped={false}
          fog={false}
        />
      </mesh>

      {/* Drifting Sunlit Clouds */}
      {CLOUD_SPECS.map((c, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            cloudRefs.current[idx] = el;
          }}
          position={[c.x, c.y, c.z]}
        >
          <planeGeometry args={[c.w, c.h]} />
          <meshBasicMaterial
            map={bank.cloud}
            transparent
            opacity={c.opacity}
            depthWrite={false}
            toneMapped={false}
            fog={false}
          />
        </mesh>
      ))}
      {BIRD_SPECS.map((spec, idx) => (
        <AnimatedBird key={idx} spec={spec} />
      ))}
    </group>
  );
}
