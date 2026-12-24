import { ContactShadows, Environment, Lightformer, Sparkles } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { EntranceHeaderSign, ExteriorWallDesign, MainDoorLeafAccents } from "./ExteriorWallDesign";
import {
  BrassFloorLamp,
  CinematicCoffeeTableTray,
  DesignerStaircase,
  InteriorHallDecor,
  SuitePortalWallDesign,
  UpperSuiteFeatureWall,
} from "./InteriorHallAndStairs";
import { LuxuryGarden } from "./LuxuryGarden";
import {
  GrassEdgeTuft,
  RealisticOlivePlanter,
  RealisticShrub,
  RealisticSkyEnvironment,
  RealisticTree,
  useRealisticGrassTextures,
} from "./RealisticNature";
import { ShowroomTvAd } from "./ShowroomTvAd";
import { SuzukiHksTrb04Car } from "./SuzukiHksTrb04Car";
import { GLTFModel, LUXURY_PALETTE } from "./ShowroomFurniture";
import { HERO_HOTSPOTS, type HotspotData } from "./tourData";
import {
  detectInitialQuality,
  downgradeQualityTier,
  QUALITY_PRESETS,
  type QualityPreset,
  type QualityTier,
} from "./webglQuality";

export type { HotspotData } from "./tourData";
export { HERO_HOTSPOTS } from "./tourData";

export interface Showroom3DSceneProps {
  scrollProgressRef: RefObject<number>;
  mouseRef: RefObject<{ x: number; y: number }>;
  activeScene: number;
  activeHotspot: HotspotData | null;
  onHoverHotspot?: ((spot: HotspotData | null) => void) | undefined;
  onSelectHotspot: (spot: HotspotData | null) => void;
  onReady?: () => void;
  onContextLost?: () => void;
  onContextRestored?: () => void;
  onLoadProgress?: (progress: number) => void;
}

interface CameraKeyframe {
  t: number;
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
}

/**
 * Complete 10-Scene Continuous Architectural Camera Journey [0..1] (Steps 1, 2 & 3):
 * 01. Main Road & House (0.00 - 0.14)
 * 02. Approach House & Double Door Focus (0.14 - 0.22)
 * 03. Open Main Door & Enter Foyer (0.22 - 0.29)
 * 04. Living Room: Cream Sofa, Coffee Table, Chairs, TV Unit & Windows (0.29 - 0.44)
 * 05. Turn 90° Right -> Open Kitchen Door -> Explore Kitchen & Island (0.44 - 0.56)
 * 06. Exit Kitchen & Return to Same Living Room (0.56 - 0.63)
 * 07. Approach Oak & Glass Staircase -> Climb to Upper Floor (0.63 - 0.74)
 * 08. Approach Walnut Suite Door -> Open Door Inward (0.74 - 0.82)
 * 09. Enter Upper Interior Lounge -> Pan Wardrobes, Vanity & Custom Cabinetry (0.82 - 0.94)
 * 10. Wide-Angle Final Experience Showcase (0.94 - 1.00)
 */
const WALKTHROUGH_KEYFRAMES: readonly CameraKeyframe[] = [
  // Scene 1: Main Road & Wide-Angle Luxury House
  { t: 0.0, pos: [0, 3.05, 29.5], look: [0, 3.45, 0], fov: 55 },
  { t: 0.09, pos: [0.85, 2.55, 22.4], look: [0, 3.05, 0], fov: 53 },
  { t: 0.14, pos: [1.05, 2.22, 16.0], look: [0, 2.7, 0.2], fov: 50 },

  // Scene 2: Approach House & Wooden Double Door Focus
  { t: 0.18, pos: [0.45, 1.9, 8.6], look: [0, 2.22, 0.1], fov: 46 },
  { t: 0.22, pos: [0, 1.78, 2.85], look: [0, 1.94, 0.08], fov: 42 },

  // Scene 3: Both Entrance Doors Open Inward -> Enter Residence
  { t: 0.255, pos: [0, 1.75, 1.9], look: [0, 1.78, -2.5], fov: 44 },
  { t: 0.295, pos: [0, 1.73, -1.6], look: [0, 1.56, -8.5], fov: 47 },

  // Scene 4: Enter Living Room -> Approach Cream Sofa -> Pan Furniture, Windows & TV Unit
  { t: 0.335, pos: [-0.75, 1.72, -5.1], look: [-1.15, 1.32, -10.2], fov: 47 },
  { t: 0.38, pos: [-0.95, 1.75, -7.2], look: [-0.25, 1.36, -10.6], fov: 48 },
  { t: 0.415, pos: [0.85, 1.75, -9.8], look: [4.2, 1.48, -12.2], fov: 48 },
  { t: 0.445, pos: [1.4, 1.74, -8.2], look: [3.8, 1.62, -9.0], fov: 46 },

  // Scene 5: Turn 90° Right -> Open Kitchen Door -> Explore Kitchen & Island
  { t: 0.465, pos: [3.4, 1.74, -8.2], look: [5.8, 1.62, -8.2], fov: 45 },
  { t: 0.495, pos: [4.6, 1.74, -8.2], look: [8.8, 1.54, -8.3], fov: 45 },
  { t: 0.53, pos: [7.6, 1.74, -8.2], look: [12.4, 1.44, -8.5], fov: 47 },
  { t: 0.56, pos: [8.85, 1.76, -10.3], look: [13.4, 1.5, -7.8], fov: 48 },

  // Scene 6: Exit Kitchen Through Same Door -> Close Door -> Return to Living Room
  { t: 0.585, pos: [8.2, 1.74, -6.9], look: [6.2, 1.64, -5.0], fov: 46 },
  { t: 0.605, pos: [6.4, 1.74, -8.2], look: [2.4, 1.62, -8.3], fov: 46 },
  { t: 0.625, pos: [3.2, 1.74, -8.2], look: [0.2, 1.68, -12.0], fov: 47 },
  { t: 0.645, pos: [0.75, 1.74, -10.8], look: [0, 2.05, -16.8], fov: 47 },

  // Scene 7: Approach Oak & Glass Staircase -> Climb Up to Upper Floor Landing
  { t: 0.675, pos: [0, 1.78, -14.8], look: [0, 2.85, -19.8], fov: 46 },
  { t: 0.715, pos: [0, 3.68, -19.2], look: [0, 4.95, -24.0], fov: 46 },
  { t: 0.745, pos: [0, 5.56, -24.6], look: [0, 5.48, -28.0], fov: 45 },

  // Scene 8: Approach Suite Door -> Door Slowly Opens Inward
  { t: 0.775, pos: [0, 5.58, -26.2], look: [0, 5.48, -28.6], fov: 43 },
  { t: 0.81, pos: [0, 5.58, -26.9], look: [0, 5.42, -32.2], fov: 44 },

  // Scene 9: Enter Upper Interior Lounge -> Pan Custom Furniture, Vanity & Wardrobes
  { t: 0.84, pos: [0, 5.56, -29.6], look: [0, 5.26, -35.8], fov: 46 },
  { t: 0.875, pos: [-1.15, 5.54, -31.8], look: [-0.2, 5.2, -35.8], fov: 47 },
  { t: 0.915, pos: [1.35, 5.56, -31.8], look: [-0.1, 5.22, -35.8], fov: 48 },

  // Scene 10: Wide-Angle Final Experience Showcase
  { t: 0.96, pos: [0.85, 5.6, -30.8], look: [0, 5.24, -35.8], fov: 51 },
  { t: 1.0, pos: [0.65, 5.64, -30.2], look: [0, 5.24, -35.8], fov: 53 },
];

function evaluateWalkthroughCamera(
  p: number,
  outPos: THREE.Vector3,
  outLook: THREE.Vector3,
): number {
  const keys = WALKTHROUGH_KEYFRAMES;
  const clamped = THREE.MathUtils.clamp(p, 0, 1);

  let idx = 0;
  for (let i = 0; i < keys.length - 1; i++) {
    if (clamped >= keys[i]!.t && clamped <= keys[i + 1]!.t) {
      idx = i;
      break;
    }
  }
  if (clamped >= keys[keys.length - 1]!.t) {
    idx = keys.length - 2;
  }

  const k0 = keys[Math.max(0, idx - 1)]!;
  const k1 = keys[idx]!;
  const k2 = keys[idx + 1]!;
  const k3 = keys[Math.min(keys.length - 1, idx + 2)]!;

  const span = Math.max(0.0001, k2.t - k1.t);
  const rawU = THREE.MathUtils.clamp((clamped - k1.t) / span, 0, 1);
  const u = THREE.MathUtils.lerp(rawU, rawU * rawU * (3 - 2 * rawU), 0.35);

  const catmull = (v0: number, v1: number, v2: number, v3: number) => {
    const t2 = u * u;
    const t3 = t2 * u;
    return (
      0.5 *
      (2 * v1 +
        (-v0 + v2) * u +
        (2 * v0 - 5 * v1 + 4 * v2 - v3) * t2 +
        (-v0 + 3 * v1 - 3 * v2 + v3) * t3)
    );
  };

  outPos.set(
    catmull(k0.pos[0], k1.pos[0], k2.pos[0], k3.pos[0]),
    catmull(k0.pos[1], k1.pos[1], k2.pos[1], k3.pos[1]),
    catmull(k0.pos[2], k1.pos[2], k2.pos[2], k3.pos[2]),
  );
  outLook.set(
    catmull(k0.look[0], k1.look[0], k2.look[0], k3.look[0]),
    catmull(k0.look[1], k1.look[1], k2.look[1], k3.look[1]),
    catmull(k0.look[2], k1.look[2], k2.look[2], k3.look[2]),
  );

  return THREE.MathUtils.lerp(k1.fov, k2.fov, u);
}

function createArchitecturalTexture(
  kind:
    | "doorWood"
    | "teakLouver"
    | "travertine"
    | "oak"
    | "plaster"
    | "marble"
    | "carpet"
    | "asphalt"
    | "lawn",
  size: 256 | 512 = 512,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    if (size !== 512) {
      ctx.scale(size / 512, size / 512);
    }
    if (kind === "doorWood") {
      ctx.fillStyle = "#8a5a38";
      ctx.fillRect(0, 0, 512, 512);
      const planks = 6;
      const pw = 512 / planks;
      for (let p = 0; p < planks; p++) {
        const shift = ((p * 7) % 5) * 4 - 8;
        ctx.fillStyle = `rgb(${144 + shift}, ${95 + Math.round(shift * 0.7)}, ${60 + Math.round(shift * 0.45)})`;
        ctx.fillRect(p * pw + 1, 0, pw - 2, 512);
        for (let g = 0; g < 36; g++) {
          const x = p * pw + 2 + ((g * 19 + p * 7) % (pw - 4));
          const a = 0.05 + ((g * 13) % 8) * 0.015;
          ctx.fillStyle = g % 2 === 0 ? `rgba(52,28,14,${a})` : `rgba(195,140,94,${a})`;
          ctx.fillRect(x, 0, 1 + (g % 2), 512);
        }
        ctx.fillStyle = "rgba(42, 22, 10, 0.36)";
        ctx.fillRect(p * pw, 0, 2, 512);
      }
    } else if (kind === "teakLouver") {
      ctx.fillStyle = "#85583a";
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 64; i++) {
        const x = i * 8;
        ctx.fillStyle = i % 2 === 0 ? "#9c6a47" : "#6c452c";
        ctx.fillRect(x, 0, 5, 512);
      }
    } else if (kind === "oak") {
      ctx.fillStyle = "#d1b38f";
      ctx.fillRect(0, 0, 512, 512);
      const planks = 8;
      const pw = 512 / planks;
      for (let i = 0; i < planks; i++) {
        const shade = (i % 3) * 8 - 8;
        ctx.fillStyle = `rgb(${209 + shade}, ${179 + shade}, ${143 + shade})`;
        ctx.fillRect(i * pw + 1, 0, pw - 2, 512);
        ctx.fillStyle = "rgba(92, 62, 38, 0.14)";
        ctx.fillRect(i * pw, 0, 2, 512);
      }
    } else if (kind === "travertine") {
      ctx.fillStyle = "#dfd0ba";
      ctx.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 512; y += 5) {
        const alpha = ((y * 17) % 9) * 0.014;
        ctx.fillStyle = y % 2 === 0 ? `rgba(155,134,108,${alpha})` : `rgba(248,240,226,${alpha})`;
        ctx.fillRect(0, y, 512, 3);
      }
      ctx.strokeStyle = "rgba(130, 110, 86, 0.2)";
      ctx.lineWidth = 2;
      for (let row = 0; row < 4; row++) {
        ctx.beginPath();
        ctx.moveTo(0, row * 128);
        ctx.lineTo(512, row * 128);
        ctx.stroke();
      }
    } else if (kind === "marble") {
      ctx.fillStyle = "#efe7db";
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = "rgba(158, 140, 118, 0.28)";
      ctx.lineWidth = 2.2;
      for (let v = 0; v < 14; v++) {
        ctx.beginPath();
        ctx.moveTo(0, v * 38);
        ctx.bezierCurveTo(170, v * 38 + 26, 340, v * 38 - 22, 512, v * 38 + 14);
        ctx.stroke();
      }
    } else if (kind === "carpet") {
      ctx.fillStyle = "#e6dac6";
      ctx.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 512; y += 3) {
        ctx.fillStyle = y % 6 === 0 ? "rgba(182,162,135,0.28)" : "rgba(252,248,240,0.28)";
        ctx.fillRect(0, y, 512, 2);
      }
      ctx.strokeStyle = "rgba(150, 126, 98, 0.25)";
      ctx.lineWidth = 6;
      ctx.strokeRect(18, 18, 476, 476);
    } else if (kind === "asphalt") {
      ctx.fillStyle = "#31302e";
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 1800; i++) {
        const x = (i * 137) % 512;
        const y = (i * 89) % 512;
        ctx.fillStyle = i % 2 === 0 ? "rgba(85,82,78,0.28)" : "rgba(22,21,20,0.35)";
        ctx.fillRect(x, y, 2, 2);
      }
    } else if (kind === "lawn") {
      ctx.fillStyle = "#4b5e38";
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 1200; i++) {
        const x = (i * 97) % 512;
        const y = (i * 61) % 512;
        ctx.fillStyle = i % 2 === 0 ? "rgba(95,120,68,0.25)" : "rgba(52,68,38,0.25)";
        ctx.fillRect(x, y, 4, 4);
      }
    } else {
      ctx.fillStyle = "#f1e9dc";
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 500; i++) {
        const x = (i * 97) % 512;
        const y = (i * 53) % 512;
        ctx.fillStyle = i % 2 === 0 ? "rgba(255,250,242,0.16)" : "rgba(180,166,148,0.08)";
        ctx.fillRect(x, y, 18, 10);
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  if (kind === "asphalt" || kind === "lawn") {
    tex.repeat.set(8, 8);
  } else if (kind === "oak") {
    tex.repeat.set(3, 5);
  }
  return tex;
}

function useLoadedTexture(url: string, enabled: boolean, anisotropy: number) {
  const texRef = useRef<THREE.Texture | null>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(
      url,
      (loaded) => {
        if (!active) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.anisotropy = anisotropy;
        texRef.current = loaded;
        if (materialRef.current) {
          materialRef.current.map = loaded;
          materialRef.current.needsUpdate = true;
        }
      },
      undefined,
      () => {},
    );
    return () => {
      active = false;
      texRef.current?.dispose();
    };
  }, [url, enabled, anisotropy]);

  return materialRef;
}

let cachedPinTextures: { idle: THREE.CanvasTexture; active: THREE.CanvasTexture } | null = null;

function buildPinMedallionTexture(isActive: boolean): THREE.CanvasTexture {
  const s = 256;
  const c = document.createElement("canvas");
  c.width = s;
  c.height = s;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, s, s);
    const cx = s / 2;
    const cy = s / 2;

    // Soft subtle architectural contact halo behind medallion
    const halo = ctx.createRadialGradient(cx, cy, 48, cx, cy, 122);
    halo.addColorStop(0, isActive ? "rgba(201,164,108,0.45)" : "rgba(43,28,20,0.32)");
    halo.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, 122, 0, Math.PI * 2);
    ctx.fill();

    // Main circular badge: Royal Ivory/Gold on hover/active, deep Espresso Walnut at rest
    ctx.beginPath();
    ctx.arc(cx, cy, 86, 0, Math.PI * 2);
    ctx.fillStyle = isActive ? "#F5EFE9" : "rgba(43, 28, 20, 0.88)";
    ctx.fill();

    // Crisp champagne-gold outer metallic ring
    ctx.beginPath();
    ctx.arc(cx, cy, 86, 0, Math.PI * 2);
    ctx.strokeStyle = isActive ? "#A94B25" : "#C9A46C";
    ctx.lineWidth = isActive ? 9 : 7;
    ctx.stroke();

    // Delicate inner hairline ring
    ctx.beginPath();
    ctx.arc(cx, cy, 70, 0, Math.PI * 2);
    ctx.strokeStyle = isActive ? "rgba(201,164,108,0.65)" : "rgba(201,164,108,0.38)";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Crisp luxury architectural "+" crosshair icon
    ctx.strokeStyle = isActive ? "#2B1C14" : "#F5EFE9";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx - 28, cy);
    ctx.lineTo(cx + 28, cy);
    ctx.moveTo(cx, cy - 28);
    ctx.lineTo(cx, cy + 28);
    ctx.stroke();

    // Tiny soft saffron center accent dot matching brand crest
    ctx.beginPath();
    ctx.arc(cx, cy, isActive ? 6 : 4.5, 0, Math.PI * 2);
    ctx.fillStyle = isActive ? "#A94B25" : "#C9A46C";
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

function getHotspotPinTextures() {
  if (!cachedPinTextures) {
    cachedPinTextures = {
      idle: buildPinMedallionTexture(false),
      active: buildPinMedallionTexture(true),
    };
  }
  return cachedPinTextures;
}

/**
 * Sleek Luxury Architectural 3D Hotspot Button matching the Mahadev Royal Ivory,
 * Espresso Walnut, Champagne Gold & Soft Saffron brand palette.
 */
function HotspotPin({
  position,
  spot,
  visible,
  active,
  onHover,
  onSelect,
}: {
  position: [number, number, number];
  spot: HotspotData;
  visible: boolean;
  active: boolean;
  onHover?: ((spot: HotspotData | null) => void) | undefined;
  onSelect: (spot: HotspotData) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const badgeRef = useRef<THREE.Mesh>(null);
  const rippleRef = useRef<THREE.Mesh>(null);
  const alphaRef = useRef(0);
  const worldPos = useMemo(() => new THREE.Vector3(), []);
  const [hovered, setHovered] = useState(false);

  const pinTextures = useMemo(() => getHotspotPinTextures(), []);
  const isHighlighted = active || hovered;

  useEffect(() => {
    if (!visible) return;
    document.body.style.cursor = hovered ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered, visible]);

  useFrame(({ clock, camera }, rawDelta) => {
    if (!visible || !groupRef.current) return;
    const dt = Math.min(rawDelta, 0.05);

    // Stay hidden on wide views and smoothly reveal ONLY when zooming closer into the 3D model
    groupRef.current.getWorldPosition(worldPos);
    const dist = camera.position.distanceTo(worldPos);
    const targetAlpha = isHighlighted ? 1 : 1 - THREE.MathUtils.smoothstep(dist, 4.4, 6.8);
    alphaRef.current = THREE.MathUtils.lerp(alphaRef.current, targetAlpha, 1 - Math.exp(-9 * dt));
    const alpha = alphaRef.current;

    const showMesh = alpha > 0.03;
    groupRef.current.visible = showMesh;
    if (!showMesh) return;

    // Smoothly billboard toward camera so the medallion stays razor-crisp from every angle
    groupRef.current.quaternion.copy(camera.quaternion);

    // Delicate expanding gold pulse ripple
    if (rippleRef.current) {
      const cycle = (clock.getElapsedTime() * 0.72) % 1;
      const eased = 1 - Math.pow(1 - cycle, 2);
      const scale = isHighlighted ? 1.32 : 0.92 + eased * 0.62;
      rippleRef.current.scale.setScalar(scale);
      const mat = rippleRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (isHighlighted ? 0.85 : (1 - eased) * 0.55) * alpha;
    }

    // Smooth zoom-in + hover/active scale spring
    if (badgeRef.current) {
      const baseScale = 0.78 + alpha * 0.22;
      const targetScale = isHighlighted ? 1.2 : baseScale;
      const next = THREE.MathUtils.lerp(
        badgeRef.current.scale.x,
        targetScale,
        1 - Math.exp(-12 * dt),
      );
      badgeRef.current.scale.setScalar(next);
      const bMat = badgeRef.current.material as THREE.MeshBasicMaterial;
      bMat.opacity = alpha;
    }
  });

  if (!visible) return null;
  return (
    <group ref={groupRef} position={position} visible={false}>
      {/* Generous invisible hit area active ONLY once zoomed in & revealed */}
      <mesh
        onClick={(e) => {
          if (alphaRef.current < 0.2) return;
          e.stopPropagation();
          onSelect(spot);
        }}
        onPointerOver={(e) => {
          if (alphaRef.current < 0.2) return;
          e.stopPropagation();
          setHovered(true);
          onHover?.(spot);
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover?.(null);
        }}
      >
        <circleGeometry args={[0.145, 24]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* Delicate animated champagne-gold ripple hairline */}
      <mesh ref={rippleRef} position={[0, 0, -0.004]}>
        <ringGeometry args={[0.098, 0.107, 40]} />
        <meshBasicMaterial
          color={isHighlighted ? "#A94B25" : "#C9A46C"}
          transparent
          opacity={0}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Crisp theme-matched architectural "+" medallion */}
      <mesh ref={badgeRef}>
        <planeGeometry args={[0.205, 0.205]} />
        <meshBasicMaterial
          map={isHighlighted ? pinTextures.active : pinTextures.idle}
          transparent
          opacity={0}
          alphaTest={0.02}
          toneMapped={false}
          fog={false}
        />
      </mesh>
    </group>
  );
}

/**
 * Mediterranean Potted Olive Tree matching tour-exterior.webp entrance planters.
 */
function OlivePlanterTree({
  position,
  scale = 1,
  travertineTex,
}: {
  position: [number, number, number];
  scale?: number;
  travertineTex: THREE.CanvasTexture;
}) {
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

  useEffect(() => () => potGeo.dispose(), [potGeo]);

  return (
    <group position={position} scale={scale}>
      <mesh geometry={potGeo} castShadow receiveShadow>
        <meshStandardMaterial map={travertineTex} roughness={0.78} />
      </mesh>
      <mesh position={[0, 1.05, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.08, 0.95, 10]} />
        <meshStandardMaterial color="#5b4634" roughness={0.9} />
      </mesh>
      <mesh position={[-0.14, 1.48, 0.06]} rotation={[0.1, 0, 0.42]} castShadow>
        <cylinderGeometry args={[0.025, 0.042, 0.65, 8]} />
        <meshStandardMaterial color="#5b4634" roughness={0.9} />
      </mesh>
      <mesh position={[0.14, 1.5, -0.05]} rotation={[-0.12, 0, -0.4]} castShadow>
        <cylinderGeometry args={[0.025, 0.042, 0.65, 8]} />
        <meshStandardMaterial color="#5b4634" roughness={0.9} />
      </mesh>
      {[
        [0, 2.05, 0, 0.68, "#586845"],
        [-0.36, 1.86, 0.16, 0.5, "#647450"],
        [0.36, 1.88, -0.12, 0.52, "#4f5f3d"],
        [0.12, 2.28, 0.18, 0.46, "#697954"],
        [-0.16, 1.72, -0.26, 0.45, "#546341"],
        [0, 0.85, 0, 0.42, "#51613d"],
      ].map(([cx, cy, cz, r, col], idx) => (
        <mesh key={idx} position={[cx as number, cy as number, cz as number]} castShadow>
          <dodecahedronGeometry args={[r as number, 1]} />
          <meshStandardMaterial color={col as string} roughness={0.88} />
        </mesh>
      ))}
    </group>
  );
}

interface SharedBollardAssets {
  postGeo: THREE.CylinderGeometry;
  lensGeo: THREE.CylinderGeometry;
  capGeo: THREE.CylinderGeometry;
  postMat: THREE.MeshStandardMaterial;
  lensMat: THREE.MeshStandardMaterial;
  capMat: THREE.MeshStandardMaterial;
}

function DrivewayBollard({
  position,
  assets,
  castShadow,
}: {
  position: [number, number, number];
  assets: SharedBollardAssets;
  castShadow: boolean;
}) {
  return (
    <group position={position}>
      <mesh
        position={[0, 0.36, 0]}
        geometry={assets.postGeo}
        material={assets.postMat}
        castShadow={castShadow}
      />
      <mesh position={[0, 0.62, 0]} geometry={assets.lensGeo} material={assets.lensMat} />
      <mesh position={[0, 0.72, 0]} geometry={assets.capGeo} material={assets.capMat} />
    </group>
  );
}

function ArchitecturalTree({
  position,
  height = 4.6,
  radius = 0.65,
}: {
  position: [number, number, number];
  height?: number;
  radius?: number;
}) {
  return (
    <group position={position}>
      <mesh position={[0, height * 0.18, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.16, height * 0.36, 10]} />
        <meshStandardMaterial color="#4e3b2c" roughness={0.92} />
      </mesh>
      <mesh position={[0, height * 0.62, 0]} castShadow>
        <coneGeometry args={[radius, height * 0.74, 12]} />
        <meshStandardMaterial color="#3c4c2f" roughness={0.88} />
      </mesh>
    </group>
  );
}

/**
 * Full-height Black Steel-Framed Courtyard Window with Cream Sheer Curtains.
 */
function CourtyardWindowWithCurtains({
  position,
  rotationY = 0,
  width = 3.8,
  height = 3.6,
  plasterTex,
}: {
  position: [number, number, number];
  rotationY?: number;
  width?: number;
  height?: number;
  plasterTex: THREE.CanvasTexture;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[width - 0.14, height - 0.14]} />
        <meshStandardMaterial
          color="#fff7e8"
          emissive="#ffebc8"
          emissiveIntensity={0.9}
          roughness={0.18}
        />
      </mesh>
      {/* Black Steel Mullions matching col-sofa-minimalist.jpg & col-interior-foyer.jpg */}
      {[-width / 2, -width / 6, width / 6, width / 2].map((mx) => (
        <mesh key={mx} position={[mx, 0, 0.05]} castShadow>
          <boxGeometry args={[0.05, height, 0.08]} />
          <meshStandardMaterial color="#1f1e1c" metalness={0.65} roughness={0.32} />
        </mesh>
      ))}
      {[-height / 2, -height * 0.15, height * 0.2, height / 2].map((my) => (
        <mesh key={my} position={[0, my, 0.05]}>
          <boxGeometry args={[width, 0.045, 0.08]} />
          <meshStandardMaterial color="#1f1e1c" metalness={0.65} roughness={0.32} />
        </mesh>
      ))}
      {/* Flanking Cream Linen Floor-to-Ceiling Drapery */}
      {[-width / 2 + 0.24, width / 2 - 0.24].map((cx) => (
        <mesh key={cx} position={[cx, -0.08, 0.14]} castShadow>
          <boxGeometry args={[0.42, height + 0.35, 0.12]} />
          <meshStandardMaterial map={plasterTex} color="#f3ebdf" roughness={0.92} />
        </mesh>
      ))}
    </group>
  );
}

function BrassIslandPendant({ position }: { position: [number, number, number] }) {
  const shadeGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.025, 0.22),
      new THREE.Vector2(0.09, 0.19),
      new THREE.Vector2(0.18, 0.11),
      new THREE.Vector2(0.24, 0.01),
      new THREE.Vector2(0.22, 0),
    ];
    return new THREE.LatheGeometry(pts, 32);
  }, []);

  useEffect(() => () => shadeGeo.dispose(), [shadeGeo]);

  return (
    <group position={position}>
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 1.35, 10]} />
        <meshStandardMaterial color="#22201d" metalness={0.75} roughness={0.28} />
      </mesh>
      <mesh geometry={shadeGeo} castShadow>
        <meshStandardMaterial
          color={LUXURY_PALETTE.champagneGold}
          metalness={0.88}
          roughness={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 0.01, 0]}>
        <sphereGeometry args={[0.085, 20, 16]} />
        <meshStandardMaterial color="#fff8ea" emissive="#ffd89c" emissiveIntensity={1.15} />
      </mesh>
    </group>
  );
}

function ShowroomWorld({
  scrollProgressRef,
  mouseRef,
  activeScene,
  activeHotspot,
  onHoverHotspot,
  onSelectHotspot,
  onReady,
  initialTier,
  initialTexSize,
  isMobile,
}: Showroom3DSceneProps & {
  initialTier: QualityTier;
  initialTexSize: 256 | 512;
  isMobile: boolean;
}) {
  const { camera, gl, size } = useThree();
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const kitchenDoorRef = useRef<THREE.Group>(null);
  const suiteDoorRef = useRef<THREE.Group>(null);
  const readyFired = useRef(false);

  const [qualityTier, setQualityTier] = useState<QualityTier>(initialTier);
  const preset: QualityPreset = QUALITY_PRESETS[qualityTier];

  // Progressive room loading: entrance renders immediately, interior rooms stream in stages
  const [livingLoaded, setLivingLoaded] = useState(!isMobile);
  const [kitchenLoaded, setKitchenLoaded] = useState(false);
  const [upperSuiteLoaded, setUpperSuiteLoaded] = useState(false);
  const grassTextures = useRealisticGrassTextures();

  // Rolling FPS monitor for dynamic quality adaptation without interrupting camera
  const fpsMonitor = useRef({
    frames: 0,
    elapsed: 0,
    lowWindows: 0,
    warmupElapsed: 0,
    tier: initialTier,
  });

  const camState = useRef({
    px: 0,
    py: 3.05,
    pz: isMobile ? 40.5 : 29.5,
    lx: 0,
    ly: 3.45,
    lz: 0,
    fov: isMobile ? 75 : 55,
  });

  useEffect(() => {
    gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.maxDpr));
  }, [gl, preset.maxDpr]);

  useEffect(() => {
    const tLiving = window.setTimeout(() => setLivingLoaded(true), isMobile ? 160 : 0);
    const tKitchen = window.setTimeout(() => setKitchenLoaded(true), isMobile ? 1400 : 650);
    const tUpperSuite = window.setTimeout(() => setUpperSuiteLoaded(true), isMobile ? 2800 : 1400);
    return () => {
      window.clearTimeout(tLiving);
      window.clearTimeout(tKitchen);
      window.clearTimeout(tUpperSuite);
    };
  }, [isMobile]);

  const textures = useMemo(
    () => ({
      doorWood: createArchitecturalTexture("doorWood", initialTexSize),
      teakLouver: createArchitecturalTexture("teakLouver", initialTexSize),
      travertine: createArchitecturalTexture("travertine", initialTexSize),
      oak: createArchitecturalTexture("oak", initialTexSize),
      plaster: createArchitecturalTexture("plaster", initialTexSize),
      marble: createArchitecturalTexture("marble", initialTexSize),
      carpet: createArchitecturalTexture("carpet", initialTexSize),
      asphalt: createArchitecturalTexture("asphalt", initialTexSize),
      lawn: createArchitecturalTexture("lawn", initialTexSize),
    }),
    [initialTexSize],
  );

  // Shared geometries & materials for repeated architectural elements (disposed on unmount)
  const sharedAssets = useMemo(() => {
    const bollard: SharedBollardAssets = {
      postGeo: new THREE.CylinderGeometry(0.055, 0.065, 0.72, 12),
      lensGeo: new THREE.CylinderGeometry(0.052, 0.052, 0.11, 12),
      capGeo: new THREE.CylinderGeometry(0.06, 0.06, 0.04, 12),
      postMat: new THREE.MeshStandardMaterial({
        color: "#2c2824",
        roughness: 0.45,
        metalness: 0.5,
      }),
      lensMat: new THREE.MeshStandardMaterial({
        color: "#fff3da",
        emissive: "#ffc978",
        emissiveIntensity: 1.6,
      }),
      capMat: new THREE.MeshStandardMaterial({
        color: LUXURY_PALETTE.champagneGold,
        metalness: 0.85,
        roughness: 0.25,
      }),
    };
    const stairStepGeo = new THREE.BoxGeometry(4.4, 0.26, 0.62);
    const stairLedGeo = new THREE.BoxGeometry(4.25, 0.015, 0.018);
    const stairLedMat = new THREE.MeshStandardMaterial({
      color: "#ffe0a6",
      emissive: "#ffc870",
      emissiveIntensity: 0.65,
    });
    return { bollard, stairStepGeo, stairLedGeo, stairLedMat };
  }, []);

  useEffect(() => {
    return () => {
      sharedAssets.bollard.postGeo.dispose();
      sharedAssets.bollard.lensGeo.dispose();
      sharedAssets.bollard.capGeo.dispose();
      sharedAssets.bollard.postMat.dispose();
      sharedAssets.bollard.lensMat.dispose();
      sharedAssets.bollard.capMat.dispose();
      sharedAssets.stairStepGeo.dispose();
      sharedAssets.stairLedGeo.dispose();
      sharedAssets.stairLedMat.dispose();
    };
  }, [sharedAssets]);

  // Progressive architectural backdrop textures
  const kitchenWallMat = useLoadedTexture(
    "/images/col-kitchen.webp",
    kitchenLoaded,
    preset.anisotropy,
  );
  const diningWallMat = useLoadedTexture("/images/dining.webp", kitchenLoaded, preset.anisotropy);
  const suiteArtMat = useLoadedTexture(
    "/images/col-interior-foyer.webp",
    upperSuiteLoaded,
    preset.anisotropy,
  );

  const scratchPos = useMemo(() => new THREE.Vector3(), []);
  const scratchLook = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    return () => {
      Object.values(textures).forEach((t) => t.dispose());
    };
  }, [textures]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const isFirstFrame = !readyFired.current;
    const p = THREE.MathUtils.clamp(scrollProgressRef.current ?? 0, 0, 1);

    // Unlock downstream room assets immediately if the user scrubs ahead quickly
    if (p >= 0.04 && !livingLoaded) setLivingLoaded(true);
    if (p >= 0.22 && !kitchenLoaded) setKitchenLoaded(true);
    if (p >= 0.48 && !upperSuiteLoaded) setUpperSuiteLoaded(true);

    // Measure FPS after 3s warmup and step down quality tier if sustained < 26 FPS
    const fm = fpsMonitor.current;
    if (fm.tier !== "performance" && delta > 0 && delta < 0.25) {
      if (fm.warmupElapsed < 3) {
        fm.warmupElapsed += delta;
      } else {
        fm.frames += 1;
        fm.elapsed += delta;
        if (fm.frames >= 45) {
          const avgFps = fm.frames / Math.max(0.001, fm.elapsed);
          fm.frames = 0;
          fm.elapsed = 0;
          if (avgFps < 26) {
            fm.lowWindows += 1;
            if (fm.lowWindows >= 2) {
              fm.lowWindows = 0;
              const nextTier = downgradeQualityTier(fm.tier);
              if (nextTier !== fm.tier) {
                fm.tier = nextTier;
                setQualityTier(nextTier);
              }
            }
          } else {
            fm.lowWindows = 0;
          }
        }
      }
    }

    const doorDamp = 1 - Math.exp(-8.5 * delta);
    // Scene 3 (p = 0.21 -> 0.275): Both wooden main entrance panels open inward smoothly
    const mainDoorRatio = THREE.MathUtils.smoothstep(p, 0.21, 0.275);
    const mainDoorAngle = mainDoorRatio * 1.56;
    if (leftDoorRef.current && rightDoorRef.current) {
      leftDoorRef.current.rotation.y = THREE.MathUtils.lerp(
        leftDoorRef.current.rotation.y,
        mainDoorAngle,
        doorDamp,
      );
      rightDoorRef.current.rotation.y = THREE.MathUtils.lerp(
        rightDoorRef.current.rotation.y,
        -mainDoorAngle,
        doorDamp,
      );
    }

    // Scene 5 & 6: Kitchen door opens before entering (0.445..0.485) and closes after exiting back to Living Room (0.60..0.63)
    const kitchenOpen = THREE.MathUtils.smoothstep(p, 0.445, 0.485);
    const kitchenClose = THREE.MathUtils.smoothstep(p, 0.6, 0.632);
    const kitchenDoorAngle = (kitchenOpen - kitchenClose) * 1.56;
    if (kitchenDoorRef.current) {
      kitchenDoorRef.current.rotation.y = THREE.MathUtils.lerp(
        kitchenDoorRef.current.rotation.y,
        kitchenDoorAngle,
        doorDamp,
      );
    }

    // Scene 8: Suite door slowly opens inward (0.76..0.812) before entering Upper Interior Lounge
    const suiteDoorRatio = THREE.MathUtils.smoothstep(p, 0.76, 0.812);
    const suiteDoorAngle = suiteDoorRatio * 1.56;
    if (suiteDoorRef.current) {
      suiteDoorRef.current.rotation.y = THREE.MathUtils.lerp(
        suiteDoorRef.current.rotation.y,
        suiteDoorAngle,
        doorDamp,
      );
    }

    const baseFov = evaluateWalkthroughCamera(p, scratchPos, scratchLook);
    const aspect = size.width / Math.max(1, size.height);

    // Pull exterior camera back on narrow portrait phones so the full house facade & trees frame cleanly
    if (aspect < 0.75 && p < 0.22) {
      const exteriorFactor = 1 - THREE.MathUtils.smoothstep(p, 0.08, 0.22);
      const pullback = (aspect < 0.58 ? 11 : 6) * exteriorFactor;
      scratchPos.z += pullback;
    }

    // Subtle natural walking cadence during Scene 7 Staircase Ascent (p = 0.675..0.735)
    if (p > 0.675 && p < 0.735) {
      const stairPhase = (p - 0.675) / 0.06;
      scratchPos.y += Math.sin(stairPhase * Math.PI * 10) * 0.024;
    }

    const mx = mouseRef.current?.x ?? 0;
    const my = mouseRef.current?.y ?? 0;
    const damp = isFirstFrame ? 1 : 1 - Math.exp(-7.2 * delta);

    camState.current.px = THREE.MathUtils.lerp(camState.current.px, scratchPos.x + mx * 0.14, damp);
    camState.current.py = THREE.MathUtils.lerp(camState.current.py, scratchPos.y + my * 0.08, damp);
    camState.current.pz = THREE.MathUtils.lerp(camState.current.pz, scratchPos.z, damp);
    camState.current.lx = THREE.MathUtils.lerp(
      camState.current.lx,
      scratchLook.x + mx * 0.28,
      damp,
    );
    camState.current.ly = THREE.MathUtils.lerp(
      camState.current.ly,
      scratchLook.y + my * 0.12,
      damp,
    );
    camState.current.lz = THREE.MathUtils.lerp(camState.current.lz, scratchLook.z, damp);

    camera.position.set(camState.current.px, camState.current.py, camState.current.pz);
    camera.lookAt(camState.current.lx, camState.current.ly, camState.current.lz);

    if (camera instanceof THREE.PerspectiveCamera) {
      const responsiveOffset = aspect < 0.6 ? 20 : aspect < 0.75 ? 14 : aspect < 1.1 ? 6 : 0;
      const targetFov = baseFov + responsiveOffset;
      if (isFirstFrame || Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, damp);
        camera.updateProjectionMatrix();
      }
    }

    if (isFirstFrame) {
      readyFired.current = true;
      onReady?.();
    }
  });

  const showLivingHotspots = activeScene === 3 || activeScene === 5;
  const showKitchenHotspots = activeScene === 4;
  const showUpperSuiteHotspots = activeScene === 8 || activeScene === 9;

  return (
    <>
      <color attach="background" args={["#8cbce3"]} />
      <fog attach="fog" args={["#cfe2f0", 72, 165]} />

      {/* Natural Vivid Sky Dome, Golden Sun, Layered Mountains, Drifting Clouds & Flying Birds */}
      <RealisticSkyEnvironment />
      <Suspense fallback={null}>
        <Environment resolution={preset.envResolution} frames={1}>
          <Lightformer intensity={2.15} position={[12, 8, 10]} scale={[16, 6, 1]} color="#fff5e0" />
          <Lightformer
            intensity={1.55}
            position={[-10, 5, -8]}
            scale={[12, 5, 1]}
            color="#ffebcf"
          />
          <Lightformer intensity={1.4} position={[12, 5, -8]} scale={[12, 5, 1]} color="#f8ebd5" />
        </Environment>
      </Suspense>

      {/* Sunlit Interior & Exterior Architectural Illumination */}
      <ambientLight intensity={0.92} color="#fff8ec" />
      <hemisphereLight args={["#fff2da", "#968068", 1.05]} />
      <directionalLight
        position={[18, 16, 18]}
        intensity={2.55}
        color="#ffdfb3"
        castShadow={preset.shadows}
        shadow-mapSize={[preset.shadowMapSize, preset.shadowMapSize]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={18}
        shadow-camera-bottom={-10}
        shadow-camera-near={1}
        shadow-camera-far={65}
      />
      {/* Room Warm Ceiling & Window Bounce Lights */}
      <pointLight position={[0, 4.1, 1.2]} intensity={14} distance={12} color="#ffdba8" />
      <pointLight position={[-0.4, 3.8, -9.8]} intensity={22} distance={20} color="#ffe7c7" />
      <pointLight position={[11.2, 3.8, -8.5]} intensity={23} distance={18} color="#ffe3bc" />
      <pointLight position={[0, 5.4, -19.8]} intensity={18} distance={18} color="#ffdeb2" />
      <pointLight position={[0, 7.2, -33.8]} intensity={24} distance={22} color="#ffe2b8" />

      {preset.sparklesCount > 0 && (
        <Sparkles
          count={preset.sparklesCount}
          scale={[20, 6, 36]}
          position={[2, 3.0, -4]}
          size={1.6}
          speed={0.2}
          color="#f7dfb3"
          opacity={0.35}
        />
      )}

      {/* ================= STEP 1 PRESERVED EXTERIOR: MAIN ROAD, DRIVEWAY, LANDSCAPING & BALCONY ================= */}
      <mesh position={[0, -0.35, 8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[220, 200]} />
        <meshStandardMaterial
          map={grassTextures.map}
          bumpMap={grassTextures.bumpMap}
          bumpScale={0.09}
          roughness={0.95}
          metalness={0}
        />
      </mesh>
      {/* Subtle low grass tufts softening driveway & parking pad borders */}
      {[-5.2, -5.05, 5.05, 5.2].map((gx, gi) =>
        [7.0, 10.5, 14.0, 17.5].map((gz, zIdx) => (
          <GrassEdgeTuft
            key={`${gx}-${gz}`}
            position={[gx, -0.35, gz]}
            scale={0.88 + ((gi + zIdx) % 3) * 0.16}
            seed={gi * 3.1 + zIdx * 1.7}
          />
        )),
      )}
      <mesh position={[0, -0.32, 24.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 8.8]} />
        <meshStandardMaterial map={textures.asphalt} roughness={0.86} />
      </mesh>
      {[20.0, 29.0].map((cz) => (
        <mesh key={cz} position={[0, -0.25, cz]} receiveShadow>
          <boxGeometry args={[120, 0.14, 0.34]} />
          <meshStandardMaterial map={textures.travertine} roughness={0.78} />
        </mesh>
      ))}
      {Array.from({ length: 15 }).map((_, i) => (
        <mesh key={i} position={[-42 + i * 6, -0.31, 24.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.6, 0.18]} />
          <meshStandardMaterial color="#d9cebd" roughness={0.85} />
        </mesh>
      ))}
      <mesh position={[0, -0.3, 12.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[9.2, 15.8]} />
        <meshStandardMaterial map={textures.travertine} color="#d6c6af" roughness={0.72} />
      </mesh>
      {[-4.75, 4.75].map((bx) => (
        <group key={bx}>
          <mesh position={[bx, -0.24, 12.4]} receiveShadow>
            <boxGeometry args={[0.35, 0.14, 15.8]} />
            <meshStandardMaterial map={textures.travertine} color="#c5b49b" roughness={0.76} />
          </mesh>
          {[7.2, 12.5, 17.8].map((bz) => (
            <DrivewayBollard
              key={bz}
              position={[bx + (bx > 0 ? 0.35 : -0.35), -0.33, bz]}
              assets={sharedAssets.bollard}
              castShadow={preset.shadows}
            />
          ))}
        </group>
      ))}
      {[-10.1, -8.8, -7.5, -6.2, -5.0, 5.0, 6.2, 7.5, 8.8, 10.1].map((hx, idx) => (
        <RealisticShrub
          key={hx}
          position={[hx, -0.34, 5.2]}
          scale={1.08 + (idx % 2) * 0.14}
          seed={idx + 1.5}
          tint={idx % 2 === 0 ? "#dce6cf" : "#c5d4b4"}
          castShadow={preset.shadows}
        />
      ))}
      <RealisticTree
        position={[-11.8, -0.34, 8.5]}
        height={6.6}
        seed={1.4}
        castShadow={preset.shadows}
      />
      <RealisticTree
        position={[11.8, -0.34, 9.2]}
        height={7.2}
        seed={3.8}
        castShadow={preset.shadows}
      />
      <RealisticTree
        position={[-15.5, -0.34, 2.0]}
        height={7.8}
        seed={6.1}
        castShadow={preset.shadows}
      />
      <RealisticTree
        position={[15.5, -0.34, 2.5]}
        height={7.5}
        seed={8.4}
        castShadow={preset.shadows}
      />
      {/* Relocated tree placed cleanly in the open right-side garden lawn (clears villa window) */}
      <RealisticTree
        position={[15.8, -0.34, 15.2]}
        height={5.4}
        seed={7.3}
        castShadow={preset.shadows}
      />

      {/* Aesthetic Luxury Garden & Children's Play Lawn on the Left Side of the Home */}
      <LuxuryGarden
        position={[-10.4, -0.34, 12.6]}
        castShadow={preset.shadows}
        travertineTex={textures.travertine}
      />

      {/* Travertine Car Parking Pad & Parked Mercedes-AMG GT Roadster to the Right of the Home */}
      <mesh position={[8.2, -0.26, 12.6]} receiveShadow>
        <boxGeometry args={[5.3, 0.1, 6.9]} />
        <meshStandardMaterial map={textures.travertine} color="#c5b49b" roughness={0.78} />
      </mesh>
      <mesh position={[8.2, -0.205, 12.6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[5.0, 6.6]} />
        <meshStandardMaterial map={textures.travertine} color="#d6c6af" roughness={0.72} />
      </mesh>
      <Suspense fallback={null}>
        <SuzukiHksTrb04Car
          position={[8.2, -0.205, 12.6]}
          rotationY={-0.68}
          scale={1.04}
          castShadow={preset.shadows}
        />
      </Suspense>

      {/* House Exterior Facade, Cantilevered Upper Glass Balcony & Olive Planters */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, -0.24, 3.85]} receiveShadow castShadow>
          <boxGeometry args={[12.8, 0.18, 1.9]} />
          <meshStandardMaterial map={textures.travertine} roughness={0.72} />
        </mesh>
        <mesh position={[0, -0.1, 2.7]} receiveShadow castShadow>
          <boxGeometry args={[11.8, 0.18, 1.8]} />
          <meshStandardMaterial map={textures.travertine} roughness={0.72} />
        </mesh>
        <mesh position={[0, 0.0, 1.4]} receiveShadow castShadow>
          <boxGeometry args={[10.8, 0.14, 2.6]} />
          <meshStandardMaterial map={textures.travertine} roughness={0.7} />
        </mesh>
        {[
          { y: -0.16, z: 4.78, w: 12.2 },
          { y: -0.02, z: 3.58, w: 11.4 },
        ].map((led, idx) => (
          <mesh key={idx} position={[0, led.y, led.z]}>
            <boxGeometry args={[led.w, 0.025, 0.03]} />
            <meshStandardMaterial color="#ffe0a6" emissive="#ffc46b" emissiveIntensity={1.1} />
          </mesh>
        ))}

        <RealisticOlivePlanter
          position={[-3.65, 0.06, 2.15]}
          scale={1.08}
          travertineTex={textures.travertine}
          seed={1.2}
        />
        <RealisticOlivePlanter
          position={[3.65, 0.06, 2.15]}
          scale={1.08}
          travertineTex={textures.travertine}
          seed={4.6}
        />

        <mesh position={[-3.32, 2.32, 0.35]} castShadow receiveShadow>
          <boxGeometry args={[1.38, 4.75, 1.15]} />
          <meshStandardMaterial map={textures.travertine} roughness={0.7} />
        </mesh>
        <mesh position={[3.32, 2.32, 0.35]} castShadow receiveShadow>
          <boxGeometry args={[1.38, 4.75, 1.15]} />
          <meshStandardMaterial map={textures.travertine} roughness={0.7} />
        </mesh>
        <mesh position={[-6.8, 2.35, -0.1]} castShadow receiveShadow>
          <boxGeometry args={[6.2, 4.7, 0.8]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.82} />
        </mesh>
        <mesh position={[6.8, 2.35, -0.1]} castShadow receiveShadow>
          <boxGeometry args={[6.2, 4.7, 0.8]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.82} />
        </mesh>
        <mesh position={[-11.6, 2.35, -0.6]} castShadow receiveShadow>
          <boxGeometry args={[3.8, 4.7, 3.6]} />
          <meshStandardMaterial map={textures.teakLouver} roughness={0.55} />
        </mesh>
        <mesh position={[11.6, 2.35, -0.6]} castShadow receiveShadow>
          <boxGeometry args={[3.8, 4.7, 3.6]} />
          <meshStandardMaterial map={textures.teakLouver} roughness={0.55} />
        </mesh>

        {/* Replaced flat overlapping window stripes & dark fascia with realistic ExteriorWallDesign */}
        <ExteriorWallDesign
          travertineTex={textures.travertine}
          teakLouverTex={textures.teakLouver}
          doorWoodTex={textures.doorWood}
          castShadow={preset.shadows}
        />

        {/* Upper Floor Slab & Cantilevered Glass Balcony */}
        <mesh position={[0, 4.72, 0.6]} castShadow receiveShadow>
          <boxGeometry args={[26.4, 0.42, 5.2]} />
          <meshStandardMaterial map={textures.travertine} roughness={0.68} />
        </mesh>
        <mesh position={[0, 4.49, 0.6]}>
          <boxGeometry args={[25.8, 0.05, 4.8]} />
          <meshStandardMaterial map={textures.doorWood} roughness={0.5} />
        </mesh>

        <mesh position={[-5.2, 6.75, -1.8]} castShadow receiveShadow>
          <boxGeometry args={[9.4, 3.7, 3.6]} />
          <meshStandardMaterial map={textures.travertine} roughness={0.72} />
        </mesh>
        <mesh position={[5.8, 6.75, -1.8]} castShadow receiveShadow>
          <boxGeometry args={[9.0, 3.7, 3.6]} />
          <meshStandardMaterial map={textures.teakLouver} roughness={0.52} />
        </mesh>
        <mesh position={[0.4, 8.68, -0.4]} castShadow receiveShadow>
          <boxGeometry args={[24.5, 0.38, 6.8]} />
          <meshStandardMaterial map={textures.travertine} roughness={0.68} />
        </mesh>
        <mesh position={[0.4, 8.46, 0.2]}>
          <boxGeometry args={[23.8, 0.05, 5.6]} />
          <meshStandardMaterial map={textures.doorWood} roughness={0.48} />
        </mesh>
        <mesh position={[0, 5.48, 3.05]}>
          <boxGeometry args={[24.0, 1.1, 0.05]} />
          <meshPhysicalMaterial
            color="#d8e3ec"
            transparent
            opacity={0.3}
            roughness={0.05}
            metalness={0.1}
            clearcoat={0.95}
          />
        </mesh>
        <mesh position={[0, 6.05, 3.05]}>
          <boxGeometry args={[24.1, 0.05, 0.08]} />
          <meshStandardMaterial color="#382d23" metalness={0.75} roughness={0.28} />
        </mesh>

        <Suspense fallback={null}>
          <GLTFModel
            url="/models/potted_plant_02/potted_plant_02_1k.gltf"
            position={[-7.2, 4.93, 2.2]}
            targetHeight={1.15}
          />
          <GLTFModel
            url="/models/potted_plant_02/potted_plant_02_1k.gltf"
            position={[7.2, 4.93, 2.2]}
            targetHeight={1.15}
          />
        </Suspense>

        {/* Glass Sidelights & Wooden Double Entrance Doors */}
        {[-2.16, 2.16].map((x) => (
          <group key={x} position={[x, 2.04, 0.08]}>
            <mesh>
              <boxGeometry args={[0.92, 4.04, 0.07]} />
              <meshPhysicalMaterial
                color="#c8bfb0"
                transparent
                opacity={0.26}
                roughness={0.06}
                metalness={0.15}
                clearcoat={0.95}
              />
            </mesh>
            {[-0.46, 0.46].map((fx) => (
              <mesh key={fx} position={[fx, 0, 0]}>
                <boxGeometry args={[0.05, 4.06, 0.1]} />
                <meshStandardMaterial color="#1f1c19" metalness={0.6} roughness={0.35} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Monumental illuminated HD Mahadev P.V.C. Furniture signboard above main doors */}
        <EntranceHeaderSign castShadow={preset.shadows} />

        <group ref={leftDoorRef} position={[-1.62, 2.02, 0.08]}>
          <mesh position={[0.81, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.62, 3.98, 0.12]} />
            <meshStandardMaterial map={textures.doorWood} roughness={0.44} metalness={0.05} />
          </mesh>
          <MainDoorLeafAccents side="left" />
          <mesh position={[1.45, -0.08, 0.1]} castShadow>
            <cylinderGeometry args={[0.024, 0.024, 1.48, 18]} />
            <meshStandardMaterial
              color={LUXURY_PALETTE.champagneGold}
              metalness={0.92}
              roughness={0.16}
            />
          </mesh>
          <mesh position={[1.45, -0.08, -0.1]} castShadow>
            <cylinderGeometry args={[0.024, 0.024, 1.48, 18]} />
            <meshStandardMaterial
              color={LUXURY_PALETTE.champagneGold}
              metalness={0.92}
              roughness={0.16}
            />
          </mesh>
        </group>

        <group ref={rightDoorRef} position={[1.62, 2.02, 0.08]}>
          <mesh position={[-0.81, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.62, 3.98, 0.12]} />
            <meshStandardMaterial map={textures.doorWood} roughness={0.44} metalness={0.05} />
          </mesh>
          <MainDoorLeafAccents side="right" />
          <mesh position={[-1.45, -0.08, 0.1]} castShadow>
            <cylinderGeometry args={[0.024, 0.024, 1.48, 18]} />
            <meshStandardMaterial
              color={LUXURY_PALETTE.champagneGold}
              metalness={0.92}
              roughness={0.16}
            />
          </mesh>
          <mesh position={[-1.45, -0.08, -0.1]} castShadow>
            <cylinderGeometry args={[0.024, 0.024, 1.48, 18]} />
            <meshStandardMaterial
              color={LUXURY_PALETTE.champagneGold}
              metalness={0.92}
              roughness={0.16}
            />
          </mesh>
        </group>
      </group>

      {/* ================= SCENE 4 & 6: CONNECTED LUXURY LIVING ROOM ================= */}
      <group>
        {/* Continuous Travertine Floor & Architectural Plaster Ceiling with Ceiling Beams */}
        <mesh position={[0, 0.04, -8.1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[12.0, 16.4]} />
          <meshStandardMaterial map={textures.travertine} color="#ece2d3" roughness={0.55} />
        </mesh>
        <mesh position={[0, 4.65, -8.1]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[12.0, 16.4]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.92} />
        </mesh>
        {[-3.2, -6.5, -9.8, -13.1].map((bz) => (
          <mesh key={bz} position={[0, 4.52, bz]}>
            <boxGeometry args={[11.6, 0.24, 0.34]} />
            <meshStandardMaterial map={textures.plaster} roughness={0.86} />
          </mesh>
        ))}

        {/* Left Plaster Wall + Two Large Black-Framed Courtyard Windows & Curtains */}
        <mesh position={[-5.9, 2.34, -8.1]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[16.4, 4.7]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.86} />
        </mesh>
        <CourtyardWindowWithCurtains
          position={[-5.86, 2.28, -5.2]}
          rotationY={Math.PI / 2}
          width={3.8}
          height={3.5}
          plasterTex={textures.plaster}
        />
        <CourtyardWindowWithCurtains
          position={[-5.86, 2.28, -11.8]}
          rotationY={Math.PI / 2}
          width={3.8}
          height={3.5}
          plasterTex={textures.plaster}
        />

        {/* Right Living Room Partition Wall with Kitchen Door Opening (x = +5.8, z = -7.35..-9.05) */}
        <mesh position={[5.8, 2.34, -3.7]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[7.4, 4.7]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.86} />
        </mesh>
        <mesh position={[5.8, 2.34, -12.6]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[7.2, 4.7]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.86} />
        </mesh>
        <mesh position={[5.8, 3.92, -8.2]}>
          <boxGeometry args={[0.24, 1.48, 1.8]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.86} />
        </mesh>

        {/* Rear Living Room Walls Flanking the Open Staircase Portal (x = -2.25..+2.25) */}
        <mesh position={[-4.05, 2.34, -15.8]} receiveShadow>
          <boxGeometry args={[3.7, 4.68, 0.24]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.86} />
        </mesh>
        <mesh position={[4.05, 2.34, -15.8]} receiveShadow>
          <boxGeometry args={[3.7, 4.68, 0.24]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.86} />
        </mesh>

        {/* Luxury Decorative Walnut Wall Panels & Backlit TV Feature Wall (Right Wall past Kitchen Door: x = 5.74, z = -12.4) */}
        <mesh position={[5.74, 2.34, -12.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[5.2, 4.5]} />
          <meshStandardMaterial map={textures.teakLouver} roughness={0.48} />
        </mesh>
        <mesh position={[5.72, 3.98, -12.5]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[5.0, 0.04]} />
          <meshStandardMaterial color="#ffe4b5" emissive="#ffd088" emissiveIntensity={1.1} />
        </mesh>
        {/* Ultra-Thin Architectural OLED TV playing live animated Mahadev P.V.C. Furniture commercial */}
        <ShowroomTvAd position={[5.68, 1.68, -12.5]} rotation={[0, -Math.PI / 2, 0]} />

        {/* Luxury Interior Wall Moldings, Backlit CNC Feature Wall, Sconces & Layered Foot/Hall Carpets */}
        <InteriorHallDecor teakLouverTex={textures.teakLouver} castShadow={preset.shadows} />

        {preset.contactShadows && (
          <ContactShadows
            position={[-0.35, 0.058, -10.5]}
            scale={15}
            blur={1.85}
            opacity={0.46}
            far={3.5}
            resolution={256}
            frames={1}
            color="#2b1f14"
          />
        )}
        {/* Warm cinematic focal light directly over living hall coffee table & chairs */}
        <pointLight position={[-0.35, 2.45, -10.5]} intensity={11} distance={9} color="#ffdfb3" />

        {/* Real Poly Haven GLTF Living Room Furniture — Balanced Professional Conversation Setup */}
        {livingLoaded && (
          <Suspense fallback={null}>
            {/* Primary Cream Sofa facing TV Feature Wall across center coffee table */}
            <GLTFModel
              url="/models/Sofa_01/Sofa_01_1k.gltf"
              position={[-2.35, 0.04, -10.5]}
              rotationY={Math.PI / 2}
              targetWidth={2.55}
              metalnessOverride={0.02}
              envMapIntensity={1.4}
            />
            {/* Sculpted Floor Lamp illuminating Sofa & Lounge Chair */}
            <BrassFloorLamp position={[-2.95, 0.04, -12.35]} castShadow={preset.shadows} />
            {/* Sculpted Side Table tucked neatly beside Sofa Armrest */}
            <GLTFModel
              url="/models/side_table_01/side_table_01_1k.gltf"
              position={[-2.35, 0.04, -8.65]}
              targetHeight={0.56}
              metalnessOverride={0.04}
              envMapIntensity={1.4}
            />
            <GLTFModel
              url="/models/brass_vase_01/brass_vase_01_1k.gltf"
              position={[-2.35, 0.6, -8.65]}
              targetHeight={0.28}
              metalnessOverride={0.88}
            />

            {/* Centered Carrara Marble Coffee Table with styled Tray, Art Books, Candle & Tea Set */}
            <GLTFModel
              url="/models/coffee_table_round_01/coffee_table_round_01_1k.gltf"
              position={[-0.35, 0.04, -10.5]}
              targetHeight={0.46}
              metalnessOverride={0.1}
              envMapIntensity={1.65}
            />
            <CinematicCoffeeTableTray position={[-0.35, 0.5, -10.5]} rotationY={0.25} />
            <GLTFModel
              url="/models/tea_set_01/tea_set_01_1k.gltf"
              position={[-0.58, 0.5, -10.22]}
              targetHeight={0.11}
            />
            <GLTFModel
              url="/models/ceramic_vase_02/ceramic_vase_02_1k.gltf"
              position={[0.04, 0.5, -10.68]}
              targetHeight={0.24}
            />

            {/* Symmetrical Designer Conversation Chairs angled inward toward Coffee Table & TV */}
            <GLTFModel
              url="/models/ArmChair_01/ArmChair_01_1k.gltf"
              position={[1.38, 0.04, -9.15]}
              rotationY={-2.32}
              targetHeight={0.95}
              metalnessOverride={0.03}
              envMapIntensity={1.52}
            />
            <GLTFModel
              url="/models/GreenChair_01/GreenChair_01_1k.gltf"
              position={[1.38, 0.04, -11.95]}
              rotationY={-0.84}
              targetHeight={0.94}
              metalnessOverride={0.03}
              envMapIntensity={1.55}
            />
            <GLTFModel
              url="/models/mid_century_lounge_chair/mid_century_lounge_chair_1k.gltf"
              position={[-2.15, 0.04, -13.1]}
              rotationY={0.68}
              targetHeight={0.86}
              metalnessOverride={0.03}
              envMapIntensity={1.48}
            />

            {/* Luxury TV Console Unit & Decor centered beneath OLED TV Display */}
            <GLTFModel
              url="/models/modern_wooden_cabinet/modern_wooden_cabinet_1k.gltf"
              position={[5.25, 0.04, -12.5]}
              rotationY={-Math.PI / 2}
              targetWidth={2.5}
              metalnessOverride={0.02}
              envMapIntensity={1.28}
            />
            <GLTFModel
              url="/models/ceramic_vase_01/ceramic_vase_01_1k.gltf"
              position={[5.2, 0.72, -13.3]}
              targetHeight={0.34}
            />
            <GLTFModel
              url="/models/brass_vase_01/brass_vase_01_1k.gltf"
              position={[5.2, 0.72, -11.65]}
              targetHeight={0.32}
              metalnessOverride={0.86}
            />

            {/* Styled Foyer Entry Console & Indoor Botanicals framing Hall & Corners */}
            <GLTFModel
              url="/models/ClassicConsole_01/ClassicConsole_01_1k.gltf"
              position={[-5.12, 0.04, -2.5]}
              rotationY={Math.PI / 2}
              targetHeight={0.82}
              metalnessOverride={0.04}
            />
            <GLTFModel
              url="/models/ceramic_vase_02/ceramic_vase_02_1k.gltf"
              position={[-5.12, 0.86, -2.5]}
              targetHeight={0.28}
            />
            <GLTFModel
              url="/models/calathea_orbifolia_01/calathea_orbifolia_01_1k.gltf"
              position={[-4.7, 0.04, -8.5]}
              targetHeight={0.95}
            />
            <GLTFModel
              url="/models/potted_plant_02/potted_plant_02_1k.gltf"
              position={[-4.5, 0.04, -14.2]}
              targetHeight={1.08}
            />
            <GLTFModel
              url="/models/potted_plant_02/potted_plant_02_1k.gltf"
              position={[4.75, 0.04, -14.6]}
              targetHeight={1.02}
            />

            {/* Elegant Ceiling Chandelier centered directly over the Coffee Table */}
            <group position={[-0.35, 3.88, -10.5]}>
              <mesh position={[0, 0.42, 0]}>
                <cylinderGeometry args={[0.014, 0.014, 0.85, 10]} />
                <meshStandardMaterial
                  color={LUXURY_PALETTE.champagneGold}
                  metalness={0.88}
                  roughness={0.2}
                />
              </mesh>
              <GLTFModel
                url="/models/modern_ceiling_lamp_01/modern_ceiling_lamp_01_1k.gltf"
                targetHeight={0.72}
                centerY
                metalnessOverride={0.75}
              />
            </group>
          </Suspense>
        )}

        {/* Hover-Interactive Living Room Hotspots */}
        <HotspotPin
          position={[-2.15, 1.25, -10.5]}
          spot={HERO_HOTSPOTS["cream-sofa"]!}
          visible={showLivingHotspots}
          active={activeHotspot?.id === "cream-sofa"}
          onHover={onHoverHotspot}
          onSelect={onSelectHotspot}
        />
        <HotspotPin
          position={[-0.35, 0.92, -10.5]}
          spot={HERO_HOTSPOTS["marble-table"]!}
          visible={showLivingHotspots}
          active={activeHotspot?.id === "marble-table"}
          onHover={onHoverHotspot}
          onSelect={onSelectHotspot}
        />
        <HotspotPin
          position={[1.38, 1.32, -9.15]}
          spot={HERO_HOTSPOTS["designer-chair"]!}
          visible={showLivingHotspots}
          active={activeHotspot?.id === "designer-chair"}
          onHover={onHoverHotspot}
          onSelect={onSelectHotspot}
        />
        <HotspotPin
          position={[4.85, 1.45, -12.5]}
          spot={HERO_HOTSPOTS["tv-unit"]!}
          visible={showLivingHotspots}
          active={activeHotspot?.id === "tv-unit"}
          onHover={onHoverHotspot}
          onSelect={onSelectHotspot}
        />
      </group>

      {/* ================= KITCHEN ENTRANCE DOOR (x = +5.8, z = -8.2) ================= */}
      <group position={[5.8, 0.04, -8.2]}>
        <mesh position={[0, 1.56, -0.88]} castShadow>
          <boxGeometry args={[0.26, 3.16, 0.1]} />
          <meshStandardMaterial map={textures.doorWood} roughness={0.44} />
        </mesh>
        <mesh position={[0, 1.56, 0.88]} castShadow>
          <boxGeometry args={[0.26, 3.16, 0.1]} />
          <meshStandardMaterial map={textures.doorWood} roughness={0.44} />
        </mesh>
        <mesh position={[0, 3.16, 0]} castShadow>
          <boxGeometry args={[0.28, 0.1, 1.84]} />
          <meshStandardMaterial map={textures.doorWood} roughness={0.44} />
        </mesh>

        {/* Kitchen Door Pivots Inward (+X into Kitchen) */}
        <group ref={kitchenDoorRef} position={[0, 1.54, -0.84]}>
          <mesh position={[0, 0, 0.84]} castShadow receiveShadow>
            <boxGeometry args={[0.09, 3.08, 1.66]} />
            <meshStandardMaterial map={textures.doorWood} roughness={0.42} metalness={0.05} />
          </mesh>
          {[-0.06, 0.06].map((ox) => (
            <mesh key={ox} position={[ox, -0.1, 1.44]}>
              <cylinderGeometry args={[0.022, 0.022, 0.56, 14]} />
              <meshStandardMaterial
                color={LUXURY_PALETTE.champagneGold}
                metalness={0.92}
                roughness={0.16}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* ================= SCENE 5: BEIGE & WALNUT MODULAR KITCHEN (x = +5.8..+15.8) ================= */}
      <group position={[10.8, 0.04, -8.8]}>
        <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[10.4, 10.4]} />
          <meshStandardMaterial map={textures.oak} roughness={0.52} />
        </mesh>
        <mesh position={[0, 4.62, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[10.4, 10.4]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.92} />
        </mesh>

        {/* Photorealistic Kitchen & Dining Backdrop Walls */}
        <mesh position={[4.95, 2.31, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[10.0, 4.62]} />
          <meshStandardMaterial ref={kitchenWallMat} color="#ffffff" roughness={0.78} />
        </mesh>
        <mesh position={[0, 2.31, 4.95]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[10.0, 4.62]} />
          <meshStandardMaterial ref={diningWallMat} color="#ffffff" roughness={0.82} />
        </mesh>
        <mesh position={[0, 2.31, -4.95]}>
          <planeGeometry args={[10.0, 4.62]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.86} />
        </mesh>

        {/* Sunlit Black-Steel Window matching col-kitchen.jpg */}
        <CourtyardWindowWithCurtains
          position={[-3.2, 2.28, -4.9]}
          width={2.6}
          height={3.4}
          plasterTex={textures.plaster}
        />

        {/* Built-in Beige & Fluted Walnut Cabinetry + Appliances + Warm Under-Cabinet Lighting along Right/Back */}
        <group position={[3.9, 0, -3.5]}>
          {/* Tall Walnut & Built-in Double Wall Oven Tower */}
          <mesh position={[0.48, 1.85, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.78, 3.7, 1.35]} />
            <meshStandardMaterial map={textures.teakLouver} roughness={0.48} />
          </mesh>
          {/* Built-in Dark Glass Oven & Steam Oven Fronts with Brushed Brass Handles */}
          {[1.18, 1.85].map((oy) => (
            <group key={oy} position={[0.08, oy, 0]}>
              <mesh>
                <boxGeometry args={[0.04, 0.56, 0.78]} />
                <meshPhysicalMaterial
                  color="#181715"
                  roughness={0.12}
                  metalness={0.35}
                  clearcoat={0.9}
                />
              </mesh>
              <mesh position={[-0.03, 0.2, 0]}>
                <boxGeometry args={[0.02, 0.022, 0.62]} />
                <meshStandardMaterial
                  color={LUXURY_PALETTE.champagneGold}
                  metalness={0.9}
                  roughness={0.2}
                />
              </mesh>
            </group>
          ))}
        </group>

        {/* Warm Under-Cabinet Glow & Stone Backsplash Strip along Kitchen Wall */}
        <mesh position={[4.85, 2.02, 0.2]}>
          <boxGeometry args={[0.12, 0.04, 4.8]} />
          <meshStandardMaterial color="#ffe2b0" emissive="#ffc670" emissiveIntensity={1.2} />
        </mesh>

        {preset.contactShadows && (
          <ContactShadows
            position={[0.6, 0.008, 0.1]}
            scale={12}
            blur={2.1}
            opacity={0.32}
            far={3.5}
            resolution={256}
            frames={1}
            color="#3b2c1e"
          />
        )}

        {kitchenLoaded && (
          <Suspense fallback={null}>
            {/* Back Beige & Walnut Modular Storage Units */}
            <GLTFModel
              url="/models/painted_wooden_cabinet/painted_wooden_cabinet_1k.gltf"
              position={[0.8, 0, -4.35]}
              targetHeight={1.32}
              metalnessOverride={0.03}
              envMapIntensity={1.25}
            />
            <GLTFModel
              url="/models/modern_wooden_cabinet/modern_wooden_cabinet_1k.gltf"
              position={[2.6, 0, -4.35]}
              targetWidth={1.85}
              metalnessOverride={0.02}
              envMapIntensity={1.25}
            />

            {/* Sculptural Travertine & Walnut Kitchen Island (col-kitchen.jpg style) */}
            <group position={[0.6, 0, 0.2]}>
              <GLTFModel
                url="/models/modern_wooden_cabinet/modern_wooden_cabinet_1k.gltf"
                position={[0, 0, -0.82]}
                rotationY={Math.PI / 2}
                targetHeight={0.86}
                metalnessOverride={0.02}
                envMapIntensity={1.3}
              />
              <GLTFModel
                url="/models/modern_wooden_cabinet/modern_wooden_cabinet_1k.gltf"
                position={[0, 0, 0.82]}
                rotationY={-Math.PI / 2}
                targetHeight={0.86}
                metalnessOverride={0.02}
                envMapIntensity={1.3}
              />
              {/* Honed Marble Island Countertop + Waterfall Sides */}
              <mesh position={[0, 0.89, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.34, 0.07, 3.82]} />
                <meshPhysicalMaterial map={textures.marble} roughness={0.18} clearcoat={0.78} />
              </mesh>
              {[-1.88, 1.88].map((wz) => (
                <mesh key={wz} position={[0, 0.45, wz]} castShadow receiveShadow>
                  <boxGeometry args={[1.34, 0.9, 0.07]} />
                  <meshPhysicalMaterial map={textures.marble} roughness={0.2} clearcoat={0.72} />
                </mesh>
              ))}
              {/* Flush Black Glass Built-In Induction Cooktop on Island */}
              <mesh position={[0, 0.928, -0.15]}>
                <boxGeometry args={[0.58, 0.014, 0.92]} />
                <meshPhysicalMaterial
                  color="#161616"
                  roughness={0.08}
                  metalness={0.2}
                  clearcoat={0.95}
                />
              </mesh>
              {/* Brass Faucet + Tea Set & Ceramic Vessels */}
              <group position={[0.12, 0.925, -1.15]}>
                <mesh position={[0, 0.14, 0]}>
                  <cylinderGeometry args={[0.018, 0.022, 0.28, 12]} />
                  <meshStandardMaterial
                    color={LUXURY_PALETTE.champagneGold}
                    metalness={0.92}
                    roughness={0.16}
                  />
                </mesh>
                <mesh position={[-0.08, 0.28, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <torusGeometry args={[0.08, 0.014, 12, 24, Math.PI]} />
                  <meshStandardMaterial
                    color={LUXURY_PALETTE.champagneGold}
                    metalness={0.92}
                    roughness={0.16}
                  />
                </mesh>
              </group>
              <GLTFModel
                url="/models/tea_set_01/tea_set_01_1k.gltf"
                position={[-0.05, 0.925, 0.72]}
                targetHeight={0.12}
              />
              <GLTFModel
                url="/models/brass_vase_01/brass_vase_01_1k.gltf"
                position={[0.18, 0.925, 1.25]}
                targetHeight={0.28}
                metalnessOverride={0.86}
              />

              {/* 4 Wooden Bar Stools lined along Kitchen Island */}
              {[-1.25, -0.42, 0.42, 1.25].map((sz) => (
                <GLTFModel
                  key={sz}
                  url="/models/bar_chair_round_01/bar_chair_round_01_1k.gltf"
                  position={[-0.95, 0, sz]}
                  targetHeight={0.74}
                  metalnessOverride={0.04}
                  envMapIntensity={1.25}
                />
              ))}

              {/* Suspended Brass Pendant Lights */}
              {[-0.65, 0.95].map((pz) => (
                <BrassIslandPendant key={pz} position={[0, 2.7, pz]} />
              ))}
            </group>
          </Suspense>
        )}

        <HotspotPin
          position={[0.1, 1.45, 0.2]}
          spot={HERO_HOTSPOTS["kitchen-island"]!}
          visible={showKitchenHotspots}
          active={activeHotspot?.id === "kitchen-island"}
          onHover={onHoverHotspot}
          onSelect={onSelectHotspot}
        />
      </group>

      {/* ================= SCENE 7: GRAND DESIGNER CARPETED STAIRCASE & BRASS STAIR RODS ================= */}
      <DesignerStaircase
        oakTex={textures.oak}
        plasterTex={textures.plaster}
        teakLouverTex={textures.teakLouver}
        castShadow={preset.shadows}
        courtyardWindowSlot={
          <CourtyardWindowWithCurtains
            position={[-2.34, 4.3, -19.8]}
            rotationY={Math.PI / 2}
            width={4.6}
            height={6.8}
            plasterTex={textures.plaster}
          />
        }
      />

      {/* ================= SCENE 8: SUITE ENTRANCE PARTITION WALL & SOLID WOOD DOOR (z = -28.0, y = 3.92) ================= */}
      <group position={[0, 3.92, -28.0]}>
        <mesh position={[-3.45, 2.28, 0]} receiveShadow>
          <boxGeometry args={[5.2, 4.6, 0.24]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.86} />
        </mesh>
        <mesh position={[3.45, 2.28, 0]} receiveShadow>
          <boxGeometry args={[5.2, 4.6, 0.24]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.86} />
        </mesh>
        <mesh position={[0, 3.84, 0]} receiveShadow>
          <boxGeometry args={[1.9, 1.48, 0.24]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.86} />
        </mesh>

        {/* Grand Suite Entrance Fluted Walnut Portal, Nameplate, Moldings, Sconces & Ceiling Soffit */}
        <SuitePortalWallDesign
          plasterTex={textures.plaster}
          teakLouverTex={textures.teakLouver}
          castShadow={preset.shadows}
        />

        {/* Walnut Door Jambs & Architrave */}
        <mesh position={[-0.9, 1.55, 0]} castShadow>
          <boxGeometry args={[0.1, 3.12, 0.28]} />
          <meshStandardMaterial map={textures.doorWood} roughness={0.44} />
        </mesh>
        <mesh position={[0.9, 1.55, 0]} castShadow>
          <boxGeometry args={[0.1, 3.12, 0.28]} />
          <meshStandardMaterial map={textures.doorWood} roughness={0.44} />
        </mesh>
        <mesh position={[0, 3.12, 0]} castShadow>
          <boxGeometry args={[1.9, 0.1, 0.3]} />
          <meshStandardMaterial map={textures.doorWood} roughness={0.44} />
        </mesh>

        {/* Solid Vertical-Plank Wooden Suite Door (pivots INWARD into Upper Interior Lounge) */}
        <group ref={suiteDoorRef} position={[-0.84, 1.54, 0]}>
          <mesh position={[0.84, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.66, 3.06, 0.09]} />
            <meshStandardMaterial map={textures.doorWood} roughness={0.42} metalness={0.05} />
          </mesh>
          {[-0.058, 0.058].map((oz) => (
            <mesh key={oz} position={[1.46, -0.08, oz]} castShadow>
              <cylinderGeometry args={[0.022, 0.022, 0.62, 14]} />
              <meshStandardMaterial
                color={LUXURY_PALETTE.champagneGold}
                metalness={0.92}
                roughness={0.16}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* ================= SCENE 9 & 10: CUSTOM HOME INTERIORS LOUNGE & WARDROBE SUITE (y_floor = 3.92, z = -28.0..-39.8) ================= */}
      <group position={[0, 3.92, 0]}>
        {/* Natural Oak Floor, Plaster Walls & Cove Ceiling */}
        <mesh position={[0, 0, -33.9]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[12.2, 12.0]} />
          <meshStandardMaterial map={textures.oak} roughness={0.5} />
        </mesh>
        <mesh position={[0, 4.55, -33.9]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[12.2, 12.0]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.92} />
        </mesh>
        <mesh position={[-5.9, 2.28, -33.9]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[12.0, 4.6]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.86} />
        </mesh>
        <mesh position={[5.9, 2.28, -33.9]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[12.0, 4.6]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.86} />
        </mesh>
        <mesh position={[0, 2.28, -39.6]} receiveShadow>
          <planeGeometry args={[12.2, 4.6]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.86} />
        </mesh>

        {/* Luxury Marble, 3D Fluted Walnut, Backlit Niches, Framed Art & Bordered Lounge Carpet */}
        <UpperSuiteFeatureWall
          marbleTex={textures.marble}
          teakLouverTex={textures.teakLouver}
          castShadow={preset.shadows}
        />
        <mesh position={[0, 2.75, -39.46]}>
          <planeGeometry args={[2.2, 1.55]} />
          <meshStandardMaterial ref={suiteArtMat} color="#ffffff" roughness={0.82} />
        </mesh>

        {/* Large Sunlit Suite Window & Premium Linen Curtains (Left Wall) */}
        <CourtyardWindowWithCurtains
          position={[-5.85, 2.28, -34.2]}
          rotationY={Math.PI / 2}
          width={4.2}
          height={3.65}
          plasterTex={textures.plaster}
        />

        {preset.contactShadows && (
          <ContactShadows
            position={[0, 0.016, -34.8]}
            scale={13}
            blur={1.8}
            opacity={0.48}
            far={3.5}
            resolution={256}
            frames={1}
            color="#2b1f14"
          />
        )}
        {/* Warm cinematic focal light directly over upper lounge chairs & marble table */}
        <pointLight position={[0, 2.35, -35.2]} intensity={12} distance={8.5} color="#ffdfb3" />

        {/* Real Poly Haven GLTF Custom Interior Lounge, Cabinetry, Dressing Vanity, Mirror & Chandelier (Zero Beds) */}
        {upperSuiteLoaded && (
          <Suspense fallback={null}>
            {/* Centerpiece Marble Coffee Table + Styled Tray, Books, Candle & Designer Chairs */}
            <group position={[0, 0, -35.6]}>
              <GLTFModel
                url="/models/coffee_table_round_01/coffee_table_round_01_1k.gltf"
                targetHeight={0.46}
                metalnessOverride={0.1}
                envMapIntensity={1.65}
              />
              <CinematicCoffeeTableTray position={[0, 0.46, 0.02]} rotationY={-0.18} />
              <GLTFModel
                url="/models/tea_set_01/tea_set_01_1k.gltf"
                position={[-0.28, 0.46, 0.16]}
                targetHeight={0.11}
              />
              <GLTFModel
                url="/models/ceramic_vase_02/ceramic_vase_02_1k.gltf"
                position={[0.26, 0.46, -0.16]}
                targetHeight={0.24}
              />
              <GLTFModel
                url="/models/ArmChair_01/ArmChair_01_1k.gltf"
                position={[-1.38, 0, -0.35]}
                rotationY={1.0}
                targetHeight={0.95}
                metalnessOverride={0.03}
                envMapIntensity={1.55}
              />
              <GLTFModel
                url="/models/GreenChair_01/GreenChair_01_1k.gltf"
                position={[1.38, 0, -0.35]}
                rotationY={-1.0}
                targetHeight={0.94}
                metalnessOverride={0.03}
                envMapIntensity={1.58}
              />
              {/* Flanking Champagne-Brass Floor Lamps creating warm rim lighting on the chairs */}
              <BrassFloorLamp position={[-2.38, 0, -0.95]} castShadow={preset.shadows} />
              <BrassFloorLamp position={[2.38, 0, -0.95]} castShadow={preset.shadows} />
            </group>

            {/* Back Wall Walnut Credenza & Side Accent Tables + Cylindrical Stone Lamps */}
            <GLTFModel
              url="/models/modern_wooden_cabinet/modern_wooden_cabinet_1k.gltf"
              position={[0, 0, -38.7]}
              targetWidth={2.4}
              metalnessOverride={0.02}
              envMapIntensity={1.25}
            />
            {[-2.05, 2.05].map((nx) => (
              <group key={nx} position={[nx, 0, -37.2]}>
                <GLTFModel
                  url="/models/side_table_01/side_table_01_1k.gltf"
                  targetHeight={0.58}
                  metalnessOverride={0.04}
                  envMapIntensity={1.25}
                />
                <mesh position={[0, 0.74, 0]} castShadow>
                  <cylinderGeometry args={[0.058, 0.068, 0.32, 18]} />
                  <meshStandardMaterial map={textures.travertine} roughness={0.68} />
                </mesh>
                <mesh position={[0, 1.0, 0]} castShadow>
                  <cylinderGeometry args={[0.16, 0.18, 0.26, 24]} />
                  <meshStandardMaterial
                    color="#fff6e7"
                    emissive="#ffd89c"
                    emissiveIntensity={0.6}
                    roughness={0.85}
                  />
                </mesh>
              </group>
            ))}
            <GLTFModel
              url="/models/potted_plant_04/potted_plant_04_1k.gltf"
              position={[-0.65, 0.63, -38.65]}
              targetHeight={0.26}
            />

            {/* Dressing Table Vanity Corner on Left Wall */}
            <group position={[-5.1, 0, -31.8]} rotation={[0, Math.PI / 2, 0]}>
              <GLTFModel
                url="/models/ClassicConsole_01/ClassicConsole_01_1k.gltf"
                targetHeight={0.82}
                metalnessOverride={0.04}
                envMapIntensity={1.25}
              />
              <GLTFModel
                url="/models/ornate_mirror_01/ornate_mirror_01_1k.gltf"
                position={[0, 1.42, -0.18]}
                targetHeight={0.96}
                centerY
                metalnessOverride={0.86}
              />
              <GLTFModel
                url="/models/Ottoman_01/Ottoman_01_1k.gltf"
                position={[0, 0, 0.64]}
                targetHeight={0.48}
                materialPresets={{
                  "*": { kind: "fabricLift", hex: LUXURY_PALETTE.cream, woodPreserve: true },
                }}
              />
              <GLTFModel
                url="/models/brass_vase_01/brass_vase_01_1k.gltf"
                position={[-0.45, 0.82, 0.02]}
                targetHeight={0.28}
                metalnessOverride={0.86}
              />
            </group>

            {/* Tall Walnut Wardrobe Bays on Right Wall */}
            <group position={[5.15, 0, -33.6]} rotation={[0, -Math.PI / 2, 0]}>
              <GLTFModel
                url="/models/drawer_cabinet/drawer_cabinet_1k.gltf"
                position={[-1.1, 0, 0]}
                targetHeight={2.05}
                metalnessOverride={0.04}
                envMapIntensity={1.25}
              />
              <GLTFModel
                url="/models/modern_wooden_cabinet/modern_wooden_cabinet_1k.gltf"
                position={[1.05, 0, 0]}
                targetWidth={2.0}
                metalnessOverride={0.02}
                envMapIntensity={1.25}
              />
            </group>

            <GLTFModel
              url="/models/potted_plant_02/potted_plant_02_1k.gltf"
              position={[4.3, 0, -37.2]}
              targetHeight={1.08}
            />

            {/* Elegant Ceiling Chandelier above Lounge */}
            <group position={[0, 3.82, -34.2]}>
              <mesh position={[0, 0.4, 0]}>
                <cylinderGeometry args={[0.012, 0.012, 0.78, 10]} />
                <meshStandardMaterial
                  color={LUXURY_PALETTE.champagneGold}
                  metalness={0.88}
                  roughness={0.2}
                />
              </mesh>
              <GLTFModel
                url="/models/modern_ceiling_lamp_01/modern_ceiling_lamp_01_1k.gltf"
                targetHeight={0.72}
                centerY
                metalnessOverride={0.75}
              />
            </group>
          </Suspense>
        )}

        {/* Interactive Upper Suite Hotspots */}
        <HotspotPin
          position={[0, 1.35, -35.8]}
          spot={HERO_HOTSPOTS["fluted-interiors"]!}
          visible={showUpperSuiteHotspots}
          active={activeHotspot?.id === "fluted-interiors"}
          onHover={onHoverHotspot}
          onSelect={onSelectHotspot}
        />
        <HotspotPin
          position={[4.4, 1.45, -33.6]}
          spot={HERO_HOTSPOTS["wardrobe-vanity"]!}
          visible={showUpperSuiteHotspots}
          active={activeHotspot?.id === "wardrobe-vanity"}
          onHover={onHoverHotspot}
          onSelect={onSelectHotspot}
        />
      </group>
    </>
  );
}

export default function Showroom3DScene(props: Showroom3DSceneProps) {
  const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
  const initialTier = useMemo(() => detectInitialQuality(), []);
  const initialPreset = QUALITY_PRESETS[initialTier];
  const hostRef = useRef<HTMLDivElement>(null);
  const onContextLostRef = useRef(props.onContextLost);
  const onContextRestoredRef = useRef(props.onContextRestored);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    onContextLostRef.current = props.onContextLost;
    onContextRestoredRef.current = props.onContextRestored;
  }, [props.onContextLost, props.onContextRestored]);

  // Pause WebGL render loop automatically when scrolled past the 3D hero or tab is hidden
  useEffect(() => {
    const node = hostRef.current;
    const onVis = () => setTabVisible(document.visibilityState === "visible");
    onVis();
    document.addEventListener("visibilitychange", onVis);

    let observer: IntersectionObserver | null = null;
    if (node && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) setInView(entry.isIntersecting);
        },
        { rootMargin: "160px 0px" },
      );
      observer.observe(node);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVis);
      observer?.disconnect();
    };
  }, []);

  const loopActive = inView && tabVisible;

  return (
    <div ref={hostRef} className="h-full w-full">
      <Canvas
        frameloop={loopActive ? "always" : "never"}
        shadows={initialPreset.shadows ? { type: THREE.PCFShadowMap } : false}
        dpr={[1, initialPreset.maxDpr]}
        camera={{
          fov: isMobile ? 75 : 55,
          position: [0, 3.05, isMobile ? 40.5 : 29.5],
          near: 0.1,
          far: 240,
        }}
        gl={{
          antialias: initialPreset.antialias,
          powerPreference: isMobile ? "default" : "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        style={{ touchAction: "pan-y" }}
        onCreated={({ gl }) => {
          gl.domElement.style.touchAction = "pan-y";
          gl.domElement.addEventListener(
            "webglcontextlost",
            (e) => {
              e.preventDefault();
              onContextLostRef.current?.();
            },
            false,
          );
          gl.domElement.addEventListener(
            "webglcontextrestored",
            () => {
              onContextRestoredRef.current?.();
            },
            false,
          );
        }}
        onPointerMissed={() => props.onSelectHotspot(null)}
        className="h-full w-full"
      >
        <ShowroomWorld
          {...props}
          initialTier={initialTier}
          initialTexSize={initialPreset.textureSize}
          isMobile={isMobile}
        />
      </Canvas>
    </div>
  );
}
