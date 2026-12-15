import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import * as THREE from "three";

export interface ShowroomTextures {
  walnut: THREE.CanvasTexture;
  oak: THREE.CanvasTexture;
  travertine: THREE.CanvasTexture;
  plaster: THREE.CanvasTexture;
  marble: THREE.CanvasTexture;
  boucle: THREE.CanvasTexture;
  rug: THREE.CanvasTexture;
  shadow: THREE.CanvasTexture;
}

export const LUXURY_PALETTE = {
  walnut: "#6B4935",
  oak: "#C9A57C",
  beige: "#E5D9C7",
  cream: "#F4ECE0",
  emerald: "#1E664B",
  terracotta: "#C25E44",
  mustard: "#DCA028",
  navy: "#1F3B61",
  mutedOlive: "#69794A",
  champagneGold: "#C5A46D",
  charcoal: "#292724",
} as const;

type ColorGradePreset =
  | { kind: "none" }
  | { kind: "fabricLift"; hex: string; woodPreserve?: boolean }
  | { kind: "cabinetTint"; bodyHex: string; trimHex: string }
  | { kind: "warmWood"; hex: string; lift: number }
  | { kind: "marbleAndBase"; baseHex: string }
  | { kind: "goldFinish"; hex: string };

const gradedTexCache = new Map<string, THREE.CanvasTexture>();

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

/**
 * Color-grades loaded Poly Haven diffuse maps into coordinated luxury showroom tones
 * while preserving natural wood islands, weave/stitching variance, and normal maps.
 */
function buildGradedTexture(
  sourceTex: THREE.Texture,
  cacheKey: string,
  preset: ColorGradePreset,
): THREE.Texture {
  if (preset.kind === "none") return sourceTex;
  const cached = gradedTexCache.get(cacheKey);
  if (cached) return cached;

  const img = sourceTex.image as HTMLImageElement | HTMLCanvasElement | ImageBitmap | undefined;
  if (!img || typeof document === "undefined") return sourceTex;

  const w = Math.min(512, "naturalWidth" in img ? img.naturalWidth || 512 : img.width);
  const h = Math.min(512, "naturalHeight" in img ? img.naturalHeight || 512 : img.height);
  if (!w || !h) return sourceTex;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return sourceTex;

  ctx.drawImage(img as CanvasImageSource, 0, 0, w, h);
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;

  if (preset.kind === "fabricLift") {
    const [tr, tg, tb] = hexToRgb(preset.hex);
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i]!;
      const g = d[i + 1]!;
      const b = d[i + 2]!;
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      // Preserve only unmistakable bright natural wood islands in unified atlases
      const isWarmWood = preset.woodPreserve && r > 125 && r - b > 42 && g < r * 0.88 && lum > 0.36;
      if (isWarmWood) {
        d[i] = Math.min(255, Math.round(r * 1.16));
        d[i + 1] = Math.min(255, Math.round(g * 1.08));
        d[i + 2] = Math.min(255, Math.round(b * 0.96));
        continue;
      }

      const detail = 0.72 + Math.min(1, lum * 1.8) * 0.42;
      d[i] = Math.min(255, Math.round(tr * detail));
      d[i + 1] = Math.min(255, Math.round(tg * detail));
      d[i + 2] = Math.min(255, Math.round(tb * detail));
    }
  } else if (preset.kind === "cabinetTint") {
    const [br, bg, bb] = hexToRgb(preset.bodyHex);
    const [xr, xg, xb] = hexToRgb(preset.trimHex);
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i]!;
      const g = d[i + 1]!;
      const b = d[i + 2]!;
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const isDarkPanel = lum < 0.36;
      const [tr, tg, tb] = isDarkPanel ? [br, bg, bb] : [xr, xg, xb];
      const grain = 0.76 + Math.min(1, lum * 1.35) * 0.34;
      d[i] = Math.min(255, Math.round(tr * grain));
      d[i + 1] = Math.min(255, Math.round(tg * grain));
      d[i + 2] = Math.min(255, Math.round(tb * grain));
    }
  } else if (preset.kind === "warmWood") {
    const [wr, wg, wb] = hexToRgb(preset.hex);
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i]!;
      const g = d[i + 1]!;
      const b = d[i + 2]!;
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const grain = 0.62 + Math.min(1, lum * preset.lift) * 0.58;
      d[i] = Math.min(255, Math.round(wr * grain));
      d[i + 1] = Math.min(255, Math.round(wg * grain));
      d[i + 2] = Math.min(255, Math.round(wb * grain));
    }
  } else if (preset.kind === "marbleAndBase") {
    const [br, bg, bb] = hexToRgb(preset.baseHex);
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i]!;
      const g = d[i + 1]!;
      const b = d[i + 2]!;
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      if (lum > 0.55) {
        // Warm bright Carrara marble circles
        d[i] = Math.min(255, Math.round(r * 1.06));
        d[i + 1] = Math.min(255, Math.round(g * 1.04));
        d[i + 2] = Math.min(255, Math.round(b * 0.99));
      } else {
        // Transform dark iron base into warm walnut or champagne metal
        const shade = 0.72 + lum * 0.65;
        d[i] = Math.min(255, Math.round(br * shade));
        d[i + 1] = Math.min(255, Math.round(bg * shade));
        d[i + 2] = Math.min(255, Math.round(bb * shade));
      }
    }
  } else if (preset.kind === "goldFinish") {
    const [gr, gg, gb] = hexToRgb(preset.hex);
    for (let i = 0; i < d.length; i += 4) {
      const lum = (0.299 * d[i]! + 0.587 * d[i + 1]! + 0.114 * d[i + 2]!) / 255;
      const pat = 0.78 + lum * 0.42;
      d[i] = Math.min(255, Math.round(gr * pat));
      d[i + 1] = Math.min(255, Math.round(gg * pat));
      d[i + 2] = Math.min(255, Math.round(gb * pat));
    }
  }

  ctx.putImageData(imgData, 0, 0);
  const out = new THREE.CanvasTexture(canvas);
  out.colorSpace = THREE.SRGBColorSpace;
  out.flipY = sourceTex.flipY;
  out.wrapS = sourceTex.wrapS;
  out.wrapT = sourceTex.wrapT;
  out.anisotropy = 4;
  out.needsUpdate = true;
  gradedTexCache.set(cacheKey, out);
  return out;
}

/**
 * Normalized GLTF loader:
 * - Scales cleanly to architectural meters and grounds min.y = 0
 * - Enforces non-metallic dielectric PBR defaults so wood/fabric never turn metallic grey
 * - Upgrades upholstery materials to MeshPhysicalMaterial with velvet sheen
 */
export function GLTFModel({
  url,
  position = [0, 0, 0],
  rotationY = 0,
  targetHeight,
  targetWidth,
  centerY = false,
  materialPresets,
  roughnessOverride,
  metalnessOverride = 0.02,
  envMapIntensity = 1.15,
  castShadow = true,
}: {
  url: string;
  position?: [number, number, number];
  rotationY?: number;
  targetHeight?: number;
  targetWidth?: number;
  centerY?: boolean;
  materialPresets?: Record<string, ColorGradePreset>;
  roughnessOverride?: number;
  metalnessOverride?: number;
  envMapIntensity?: number;
  castShadow?: boolean;
}) {
  const gltf = useGLTF(url);
  const presetsKey = materialPresets ? JSON.stringify(materialPresets) : "";

  const prepared = useMemo(() => {
    const clone = gltf.scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    let scale = 1;
    if (targetHeight && size.y > 0.001) {
      scale = targetHeight / size.y;
    } else if (targetWidth && size.x > 0.001) {
      scale = targetWidth / size.x;
    }

    const offsetX = -center.x * scale;
    const offsetY = centerY ? -center.y * scale : -box.min.y * scale;
    const offsetZ = -center.z * scale;
    const ownedMaterials: THREE.Material[] = [];

    clone.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      obj.castShadow = castShadow;
      obj.receiveShadow = castShadow;

      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      const nextMats = mats.map((m) => {
        if (!(m instanceof THREE.MeshStandardMaterial)) return m;
        if (m.name.toLowerCase().includes("glass")) {
          const glassMat = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color("#ffffff"),
            transparent: true,
            opacity: 0.14,
            roughness: 0.08,
            metalness: 0.05,
            depthWrite: false,
            envMapIntensity: 1.2,
          });
          ownedMaterials.push(glassMat);
          return glassMat;
        }

        const preset =
          materialPresets?.[m.name] ?? materialPresets?.["*"] ?? ({ kind: "none" } as const);

        const nextMap =
          m.map && preset.kind !== "none"
            ? buildGradedTexture(m.map, `${url}::${m.name}::${presetsKey}`, preset)
            : m.map;

        if (preset.kind === "fabricLift") {
          const phys = new THREE.MeshPhysicalMaterial({
            map: nextMap,
            normalMap: m.normalMap,
            normalScale: m.normalScale.clone(),
            roughnessMap: m.roughnessMap,
            aoMap: m.aoMap,
            color: new THREE.Color("#ffffff"),
            roughness: typeof roughnessOverride === "number" ? roughnessOverride : 0.84,
            metalness: 0.0,
            sheen: 0.82,
            sheenRoughness: 0.48,
            sheenColor: new THREE.Color(preset.hex),
            envMapIntensity,
            side: m.side,
          });
          ownedMaterials.push(phys);
          return phys;
        }

        const clonedMat = m.clone();
        clonedMat.map = nextMap;
        clonedMat.color.set("#ffffff");
        clonedMat.roughness =
          typeof roughnessOverride === "number" ? roughnessOverride : clonedMat.roughness;
        clonedMat.metalness = preset.kind === "goldFinish" ? 0.86 : metalnessOverride;
        clonedMat.envMapIntensity = envMapIntensity;
        clonedMat.needsUpdate = true;
        ownedMaterials.push(clonedMat);
        return clonedMat;
      });

      obj.material = Array.isArray(obj.material) ? nextMats : nextMats[0]!;
    });

    return {
      scene: clone,
      scale,
      offset: [offsetX, offsetY, offsetZ] as [number, number, number],
      ownedMaterials,
    };
    // presetsKey captures materialPresets content without re-running on inline object identity changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    gltf.scene,
    url,
    targetHeight,
    targetWidth,
    centerY,
    presetsKey,
    roughnessOverride,
    metalnessOverride,
    envMapIntensity,
    castShadow,
  ]);

  useEffect(() => {
    return () => {
      for (const mat of prepared.ownedMaterials) {
        mat.dispose();
      }
    };
  }, [prepared]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <primitive
        object={prepared.scene}
        position={prepared.offset}
        scale={[prepared.scale, prepared.scale, prepared.scale]}
      />
    </group>
  );
}

function createRoundedPanelShape(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

function BeveledPanel({
  width,
  height,
  depth,
  radius = 0.06,
  bevel = 0.025,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  children,
}: {
  width: number;
  height: number;
  depth: number;
  radius?: number;
  bevel?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  children: React.ReactNode;
}) {
  const geo = useMemo(() => {
    const shape = createRoundedPanelShape(
      width,
      height,
      Math.min(radius, width * 0.4, height * 0.4),
    );
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.01, depth - bevel * 2),
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: bevel,
      bevelThickness: bevel,
    });
    g.center();
    return g;
  }, [width, height, depth, radius, bevel]);

  useEffect(() => () => geo.dispose(), [geo]);

  return (
    <mesh geometry={geo} position={position} rotation={rotation} castShadow receiveShadow>
      {children}
    </mesh>
  );
}

/**
 * Sculpted Brass & Linen Table Lamp built from LatheGeometry.
 */
function SculptedTableLamp({ position }: { position: [number, number, number] }) {
  const baseGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.09, 0),
      new THREE.Vector2(0.085, 0.025),
      new THREE.Vector2(0.045, 0.08),
      new THREE.Vector2(0.068, 0.17),
      new THREE.Vector2(0.025, 0.25),
      new THREE.Vector2(0.014, 0.34),
      new THREE.Vector2(0, 0.34),
    ];
    return new THREE.LatheGeometry(pts, 28);
  }, []);

  const shadeGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.16, 0),
      new THREE.Vector2(0.145, 0.12),
      new THREE.Vector2(0.115, 0.22),
    ];
    return new THREE.LatheGeometry(pts, 32);
  }, []);

  useEffect(
    () => () => {
      baseGeo.dispose();
      shadeGeo.dispose();
    },
    [baseGeo, shadeGeo],
  );

  return (
    <group position={position}>
      <mesh geometry={baseGeo} castShadow>
        <meshStandardMaterial
          color={LUXURY_PALETTE.champagneGold}
          metalness={0.88}
          roughness={0.2}
        />
      </mesh>
      <mesh geometry={shadeGeo} position={[0, 0.28, 0]} castShadow>
        <meshStandardMaterial
          color="#fff6e7"
          emissive="#ffd696"
          emissiveIntensity={0.52}
          roughness={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/**
 * Sculpted Brass & Alabaster Pendant Light crafted with LatheGeometry.
 */
function SculptedBrassPendant({ position }: { position: [number, number, number] }) {
  const domeGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.025, 0.22),
      new THREE.Vector2(0.09, 0.19),
      new THREE.Vector2(0.18, 0.11),
      new THREE.Vector2(0.24, 0.01),
      new THREE.Vector2(0.22, 0),
    ];
    return new THREE.LatheGeometry(pts, 32);
  }, []);

  useEffect(() => () => domeGeo.dispose(), [domeGeo]);

  return (
    <group position={position}>
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 1.35, 10]} />
        <meshStandardMaterial color="#2b2621" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh geometry={domeGeo} castShadow>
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

/**
 * Architectural Floor-to-Ceiling Sunlit Window with Mullions, Oak Sill & Warm Linen Drapery.
 */
function ArchitecturalDaylightWindow({
  position,
  rotationY = 0,
  width = 3.2,
  height = 3.25,
  textures,
}: {
  position: [number, number, number];
  rotationY?: number;
  width?: number;
  height?: number;
  textures: ShowroomTextures;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Warm Sunlit Daylight Glass Pane */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[width - 0.16, height - 0.16]} />
        <meshStandardMaterial
          color="#fff8ea"
          emissive="#ffe9c4"
          emissiveIntensity={0.88}
          roughness={0.18}
        />
      </mesh>
      {/* Bronze / Walnut Architectural Window Frame & Mullions */}
      <BeveledPanel
        width={width}
        height={0.09}
        depth={0.12}
        radius={0.01}
        bevel={0.01}
        position={[0, height / 2, 0.05]}
      >
        <meshStandardMaterial map={textures.walnut} color="#8a6147" roughness={0.44} />
      </BeveledPanel>
      <BeveledPanel
        width={width + 0.18}
        height={0.08}
        depth={0.2}
        radius={0.015}
        bevel={0.01}
        position={[0, -height / 2, 0.08]}
      >
        <meshStandardMaterial map={textures.oak} color="#e2c39d" roughness={0.45} />
      </BeveledPanel>
      {[-width / 2, -width / 6, width / 6, width / 2].map((mx) => (
        <mesh key={mx} position={[mx, 0, 0.06]} castShadow>
          <boxGeometry args={[0.055, height, 0.09]} />
          <meshStandardMaterial color="#3c2b1f" roughness={0.4} metalness={0.25} />
        </mesh>
      ))}
      <mesh position={[0, height * 0.18, 0.06]}>
        <boxGeometry args={[width, 0.045, 0.08]} />
        <meshStandardMaterial color="#3c2b1f" roughness={0.4} metalness={0.25} />
      </mesh>
      {/* Fluted Sheer Cream Linen Drapery Panels */}
      {[-width / 2 + 0.22, width / 2 - 0.22].map((dx) => (
        <BeveledPanel
          key={dx}
          width={0.42}
          height={height + 0.25}
          depth={0.12}
          radius={0.04}
          bevel={0.02}
          position={[dx, 0.06, 0.14]}
        >
          <meshStandardMaterial
            map={textures.boucle}
            color={LUXURY_PALETTE.cream}
            roughness={0.92}
          />
        </BeveledPanel>
      ))}
    </group>
  );
}

/**
 * Architectural Wall Wainscoting, Windows & Baseboard Finishing across all rooms.
 */
export function ArchitecturalInteriorDetails({ textures }: { textures: ShowroomTextures }) {
  return (
    <group>
      {/* Main Hall Sunlit Windows (Left Wall & Framed Gallery) */}
      <ArchitecturalDaylightWindow
        position={[-5.56, 2.25, -4.4]}
        rotationY={Math.PI / 2}
        width={2.6}
        height={3.2}
        textures={textures}
      />
      <ArchitecturalDaylightWindow
        position={[-5.56, 2.25, -12.4]}
        rotationY={Math.PI / 2}
        width={2.4}
        height={3.2}
        textures={textures}
      />

      {/* Hall Left Wall Framed Gallery Picture Frames (Poly Haven GLTF) */}
      <GLTFModel
        url="/models/hanging_picture_frame_01/hanging_picture_frame_01_1k.gltf"
        position={[-5.52, 2.25, -6.2]}
        rotationY={Math.PI / 2}
        targetHeight={1.05}
        centerY
        materialPresets={{
          hanging_picture_frame_01: { kind: "goldFinish", hex: LUXURY_PALETTE.champagneGold },
        }}
      />

      {/* Kitchen Courtyard Daylight Window (Back Pantry Wall Left) */}
      <ArchitecturalDaylightWindow
        position={[7.6, 2.45, -13.62]}
        width={2.2}
        height={2.8}
        textures={textures}
      />

      {/* Master Bedroom Dual Sunlit Balcony Windows */}
      <ArchitecturalDaylightWindow
        position={[-5.66, 3.36 + 2.25, -28.6]}
        rotationY={Math.PI / 2}
        width={2.5}
        height={3.1}
        textures={textures}
      />
      <ArchitecturalDaylightWindow
        position={[5.66, 3.36 + 2.25, -28.4]}
        rotationY={-Math.PI / 2}
        width={2.3}
        height={3.1}
        textures={textures}
      />

      {/* Warm Walnut Skirting Baseboards along Main Hall */}
      <mesh position={[-5.55, 0.08, -7.8]}>
        <boxGeometry args={[0.06, 0.16, 15.6]} />
        <meshStandardMaterial map={textures.walnut} color="#9e7456" roughness={0.44} />
      </mesh>
      <mesh position={[5.55, 0.08, -3.5]}>
        <boxGeometry args={[0.06, 0.16, 7.0]} />
        <meshStandardMaterial map={textures.walnut} color="#9e7456" roughness={0.44} />
      </mesh>
      <mesh position={[5.55, 0.08, -12.1]}>
        <boxGeometry args={[0.06, 0.16, 7.0]} />
        <meshStandardMaterial map={textures.walnut} color="#9e7456" roughness={0.44} />
      </mesh>
    </group>
  );
}

/**
 * LUXURY ARCHITECTURAL WOODEN STAIRCASE
 * Beveled Natural Oak bullnose treads, Walnut risers & closed stringers,
 * Turned Walnut Balusters, Brass Newel Collars, Upper Landing Balustrade & Wall Sconces.
 */
export function StaircaseArchitecture({ textures }: { textures: ShowroomTextures }) {
  return (
    <group>
      {Array.from({ length: 12 }).map((_, i) => {
        const stepY = i * 0.28 + 0.14;
        const stepZ = -15.3 - i * 0.6;
        return (
          <group key={i}>
            {/* Recessed Walnut Riser */}
            <mesh position={[0, stepY - 0.02, stepZ + 0.02]} castShadow receiveShadow>
              <boxGeometry args={[4.38, 0.24, 0.56]} />
              <meshStandardMaterial map={textures.walnut} color="#94684c" roughness={0.44} />
            </mesh>
            {/* Beveled Natural Oak Bullnose Stair Tread */}
            <BeveledPanel
              width={4.44}
              height={0.058}
              depth={0.68}
              radius={0.02}
              bevel={0.015}
              position={[0, stepY + 0.11, stepZ]}
            >
              <meshStandardMaterial map={textures.oak} color="#e2c29d" roughness={0.42} />
            </BeveledPanel>
            {/* Warm Concealed Architectural Step Glow Strip */}
            <mesh position={[0, stepY + 0.08, stepZ + 0.31]}>
              <boxGeometry args={[4.1, 0.014, 0.016]} />
              <meshStandardMaterial color="#ffe0a8" emissive="#ffc873" emissiveIntensity={0.8} />
            </mesh>
            {/* Vertical Walnut & Brass Balusters every step along both sides */}
            {[-2.02, 2.02].map((bx) => (
              <group key={bx} position={[bx, stepY + 0.14, stepZ]}>
                <mesh position={[0, 0.52, 0]} castShadow>
                  <cylinderGeometry args={[0.022, 0.026, 1.04, 12]} />
                  <meshStandardMaterial map={textures.walnut} color="#8c6145" roughness={0.42} />
                </mesh>
                <mesh position={[0, 0.05, 0]}>
                  <cylinderGeometry args={[0.032, 0.032, 0.06, 12]} />
                  <meshStandardMaterial
                    color={LUXURY_PALETTE.champagneGold}
                    metalness={0.9}
                    roughness={0.2}
                  />
                </mesh>
              </group>
            ))}
          </group>
        );
      })}

      {/* Angled Closed Walnut Stringers */}
      {[-2.14, 2.14].map((sx) => (
        <BeveledPanel
          key={sx}
          width={0.12}
          height={0.36}
          depth={8.5}
          radius={0.02}
          bevel={0.015}
          position={[sx, 1.82, -18.75]}
          rotation={[0.435, 0, 0]}
        >
          <meshStandardMaterial map={textures.walnut} color="#8d6246" roughness={0.42} />
        </BeveledPanel>
      ))}

      {/* Sculpted Beveled Walnut Handrails on Both Sides */}
      {[-2.02, 2.02].map((hx) => (
        <BeveledPanel
          key={hx}
          width={0.095}
          height={0.075}
          depth={8.4}
          radius={0.025}
          bevel={0.018}
          position={[hx, 2.74, -18.7]}
          rotation={[0.435, 0, 0]}
        >
          <meshStandardMaterial map={textures.walnut} color="#a47456" roughness={0.36} />
        </BeveledPanel>
      ))}

      {/* Grand Bottom & Top Newel Posts with Champagne Brass Caps */}
      {[
        [-2.02, 0, -15.05],
        [2.02, 0, -15.05],
        [-2.02, 3.36, -22.25],
        [2.02, 3.36, -22.25],
      ].map(([nx, ny, nz], idx) => (
        <group key={idx} position={[nx!, ny!, nz!]}>
          <BeveledPanel
            width={0.14}
            height={1.18}
            depth={0.14}
            radius={0.02}
            bevel={0.015}
            position={[0, 0.59, 0]}
          >
            <meshStandardMaterial map={textures.walnut} color="#966a4e" roughness={0.4} />
          </BeveledPanel>
          <mesh position={[0, 1.2, 0]}>
            <cylinderGeometry args={[0.078, 0.082, 0.04, 16]} />
            <meshStandardMaterial
              color={LUXURY_PALETTE.champagneGold}
              metalness={0.9}
              roughness={0.18}
            />
          </mesh>
        </group>
      ))}

      {/* Upper Landing Corridor Handrails */}
      {[-2.02, 2.02].map((lx) => (
        <group key={lx} position={[lx, 3.36, -23.9]}>
          <BeveledPanel
            width={0.09}
            height={0.07}
            depth={3.4}
            radius={0.02}
            bevel={0.015}
            position={[0, 1.02, 0]}
          >
            <meshStandardMaterial map={textures.walnut} color="#a47456" roughness={0.36} />
          </BeveledPanel>
          {[-0.8, 0, 0.8].map((bz) => (
            <mesh key={bz} position={[0, 0.5, bz]}>
              <cylinderGeometry args={[0.022, 0.025, 1.0, 12]} />
              <meshStandardMaterial map={textures.walnut} color="#8c6145" roughness={0.42} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Stairwell Framed Gallery Artworks & Warm Brass Wall Sconces */}
      {[
        { z: -17.5, y: 2.8 },
        { z: -20.5, y: 4.3 },
      ].map((w, i) => (
        <group key={i}>
          <GLTFModel
            url="/models/hanging_picture_frame_01/hanging_picture_frame_01_1k.gltf"
            position={[-2.3, w.y, w.z]}
            rotationY={Math.PI / 2}
            targetHeight={0.95}
            centerY
            materialPresets={{
              hanging_picture_frame_01: { kind: "goldFinish", hex: LUXURY_PALETTE.champagneGold },
            }}
          />
          <group position={[2.28, w.y, w.z]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.055, 0.055, 0.04, 16]} />
              <meshStandardMaterial
                color={LUXURY_PALETTE.champagneGold}
                metalness={0.9}
                roughness={0.2}
              />
            </mesh>
            <mesh position={[-0.12, 0.06, 0]}>
              <cylinderGeometry args={[0.045, 0.055, 0.22, 16]} />
              <meshStandardMaterial color="#fff6e5" emissive="#ffd89a" emissiveIntensity={0.85} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}

/**
 * UPGRADED MAIN HALL & EXECUTIVE STUDY CORNER (ZERO SOFAS)
 */
export function HallLuxuryFurniture({ textures }: { textures: ShowroomTextures }) {
  return (
    <group>
      {/* Woven Cream/Beige Wool Area Rug */}
      <BeveledPanel
        width={5.6}
        height={4.8}
        depth={0.024}
        radius={0.14}
        bevel={0.008}
        position={[0, 0.012, -8.8]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial map={textures.rug} roughness={0.95} />
      </BeveledPanel>

      {/* Centerpiece: Authentic Poly Haven Carrara Marble & Bronze Round Coffee Table */}
      <group position={[0, 0, -8.6]}>
        <GLTFModel
          url="/models/coffee_table_round_01/coffee_table_round_01_1k.gltf"
          targetHeight={0.46}
          metalnessOverride={0.08}
          envMapIntensity={1.35}
        />
        <GLTFModel
          url="/models/tea_set_01/tea_set_01_1k.gltf"
          position={[-0.16, 0.46, 0.08]}
          targetHeight={0.11}
        />
        <GLTFModel
          url="/models/ceramic_vase_02/ceramic_vase_02_1k.gltf"
          position={[0.24, 0.46, -0.14]}
          targetHeight={0.24}
        />
      </group>

      {/* 1. Cognac Leather & Sculpted Oak Mid-Century Lounge Chair (original photorealistic PBR) */}
      <GLTFModel
        url="/models/mid_century_lounge_chair/mid_century_lounge_chair_1k.gltf"
        position={[-2.05, 0, -8.35]}
        rotationY={0.85}
        targetHeight={0.86}
        metalnessOverride={0.02}
        envMapIntensity={1.25}
      />

      {/* 2. Olive-Sage Velvet & Walnut Designer Lounge Chair (original photorealistic PBR) */}
      <GLTFModel
        url="/models/GreenChair_01/GreenChair_01_1k.gltf"
        position={[1.95, 0, -9.85]}
        rotationY={-0.95}
        targetHeight={0.94}
        metalnessOverride={0.02}
        envMapIntensity={1.3}
      />

      {/* 3. Warm Cream Linen & Carved Walnut Armchair (original photorealistic PBR) */}
      <GLTFModel
        url="/models/ArmChair_01/ArmChair_01_1k.gltf"
        position={[-1.45, 0, -11.35]}
        rotationY={2.48}
        targetHeight={0.95}
        metalnessOverride={0.02}
        envMapIntensity={1.28}
      />

      {/* 4. Terracotta Velvet Armchair (separated cushion + natural walnut legs) + Walnut Coffee Table */}
      <GLTFModel
        url="/models/modern_arm_chair_01/modern_arm_chair_01_1k.gltf"
        position={[2.05, 0, -6.2]}
        rotationY={-2.35}
        targetHeight={0.85}
        materialPresets={{
          modern_arm_chair_01_pillow: { kind: "fabricLift", hex: LUXURY_PALETTE.terracotta },
          modern_arm_chair_01_legs: { kind: "warmWood", hex: "#6F462D", lift: 1.55 },
        }}
        envMapIntensity={1.25}
      />
      <GLTFModel
        url="/models/modern_coffee_table_02/modern_coffee_table_02_1k.gltf"
        position={[0.75, 0, -5.85]}
        rotationY={0.22}
        targetHeight={0.41}
        metalnessOverride={0.05}
        envMapIntensity={1.3}
      />

      {/* Carved Walnut Side Tables + Sculpted Lamp + Compact Botanical Anthurium */}
      <GLTFModel
        url="/models/side_table_01/side_table_01_1k.gltf"
        position={[2.25, 0, -11.3]}
        rotationY={-0.3}
        targetHeight={0.58}
        metalnessOverride={0.04}
        envMapIntensity={1.25}
      />
      <SculptedTableLamp position={[2.25, 0.58, -11.3]} />

      <group position={[-3.35, 0, -11.9]}>
        <GLTFModel
          url="/models/side_table_tall_01/side_table_tall_01_1k.gltf"
          targetHeight={0.74}
          metalnessOverride={0.04}
          envMapIntensity={1.25}
        />
        <GLTFModel
          url="/models/potted_plant_04/potted_plant_04_1k.gltf"
          position={[0, 0.74, 0]}
          targetHeight={0.28}
        />
      </group>

      {/* Decorative Walnut Cabinet + Vases on Left Wall (authentic GLTF walnut/oak) */}
      <GLTFModel
        url="/models/modern_wooden_cabinet/modern_wooden_cabinet_1k.gltf"
        position={[-4.88, 0, -5.0]}
        rotationY={Math.PI / 2}
        targetWidth={2.25}
        metalnessOverride={0.02}
        envMapIntensity={1.25}
      />
      <GLTFModel
        url="/models/ceramic_vase_01/ceramic_vase_01_1k.gltf"
        position={[-4.85, 0.63, -4.45]}
        targetHeight={0.34}
      />
      <GLTFModel
        url="/models/brass_vase_01/brass_vase_01_1k.gltf"
        position={[-4.85, 0.63, -5.45]}
        targetHeight={0.38}
        metalnessOverride={0.85}
      />

      {/* Lush Botanical Indoor Plants */}
      <GLTFModel
        url="/models/calathea_orbifolia_01/calathea_orbifolia_01_1k.gltf"
        position={[-4.55, 0, -7.25]}
        targetHeight={0.94}
      />
      <group position={[3.55, 0, -12.8]}>
        <GLTFModel
          url="/models/side_table_01/side_table_01_1k.gltf"
          targetHeight={0.46}
          metalnessOverride={0.04}
        />
        <GLTFModel
          url="/models/potted_plant_02/potted_plant_02_1k.gltf"
          position={[0, 0.46, 0]}
          targetHeight={0.8}
        />
      </group>
      <GLTFModel
        url="/models/potted_plant_02/potted_plant_02_1k.gltf"
        position={[-3.05, 0, -10.5]}
        targetHeight={0.95}
      />

      {/* Hall Architectural Chandelier */}
      <group position={[0, 3.82, -8.6]}>
        <mesh position={[0, 0.44, 0]}>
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

      {/* ================= EXECUTIVE WALNUT DESK & DEEP NAVY OFFICE CHAIR (Right-Front Alcove) ================= */}
      <group position={[3.65, 0, -3.55]} rotation={[0, -Math.PI / 4, 0]}>
        {/* Authentic Carved Walnut Writing Desk (Poly Haven ClassicConsole_01) */}
        <GLTFModel
          url="/models/ClassicConsole_01/ClassicConsole_01_1k.gltf"
          targetHeight={0.78}
          materialPresets={{ "*": { kind: "warmWood", hex: "#764B30", lift: 1.8 } }}
        />
        <SculptedTableLamp position={[0.42, 0.78, -0.06]} />

        {/* Deep Navy Blue Velvet Ergonomic Office Chair + Natural Walnut Legs */}
        <GLTFModel
          url="/models/modern_arm_chair_01/modern_arm_chair_01_1k.gltf"
          position={[0, 0, 0.68]}
          rotationY={Math.PI}
          targetHeight={0.86}
          materialPresets={{
            modern_arm_chair_01_pillow: { kind: "fabricLift", hex: LUXURY_PALETTE.navy },
            modern_arm_chair_01_legs: { kind: "warmWood", hex: "#6F462D", lift: 1.55 },
          }}
          envMapIntensity={1.25}
        />

        {/* Authentic Oak & Slate Drawer Storage Cabinet */}
        <GLTFModel
          url="/models/drawer_cabinet/drawer_cabinet_1k.gltf"
          position={[1.3, 0, -0.35]}
          rotationY={-0.35}
          targetHeight={1.25}
          metalnessOverride={0.04}
        />
        <GLTFModel
          url="/models/potted_plant_04/potted_plant_04_1k.gltf"
          position={[-0.45, 0.78, -0.04]}
          targetHeight={0.24}
        />
      </group>
    </group>
  );
}

/**
 * UPGRADED MODULAR KITCHEN (Muted Olive, Cream, Walnut, Marble & Deep Navy / Terracotta Seating)
 */
export function KitchenLuxuryFurniture({ textures }: { textures: ShowroomTextures }) {
  return (
    <group>
      {/* Back Pantry Credenza & Walnut Storage Units (keeping right col-kitchen.jpg wall unobstructed) */}
      <group position={[0.4, 0, -4.25]}>
        <GLTFModel
          url="/models/painted_wooden_cabinet/painted_wooden_cabinet_1k.gltf"
          position={[-1.45, 0, 0]}
          targetHeight={1.32}
          metalnessOverride={0.03}
          envMapIntensity={1.25}
        />
        <GLTFModel
          url="/models/modern_wooden_cabinet/modern_wooden_cabinet_1k.gltf"
          position={[1.35, 0, 0]}
          targetWidth={2.3}
          metalnessOverride={0.02}
          envMapIntensity={1.25}
        />
        <GLTFModel
          url="/models/potted_plant_02/potted_plant_02_1k.gltf"
          position={[-1.45, 1.32, 0.05]}
          targetHeight={0.54}
        />
        <GLTFModel
          url="/models/ceramic_vase_02/ceramic_vase_02_1k.gltf"
          position={[1.1, 0.65, 0.05]}
          targetHeight={0.32}
        />
      </group>

      {/* Low-Profile Sculpted Walnut & Carrara Marble Kitchen Island (never obstructs kitchen cabinetry backdrop) */}
      <group position={[0.85, 0, 0.1]}>
        <GLTFModel
          url="/models/modern_wooden_cabinet/modern_wooden_cabinet_1k.gltf"
          position={[0, 0, -0.85]}
          rotationY={Math.PI / 2}
          targetHeight={0.86}
          metalnessOverride={0.02}
          envMapIntensity={1.3}
        />
        <GLTFModel
          url="/models/modern_wooden_cabinet/modern_wooden_cabinet_1k.gltf"
          position={[0, 0, 0.85]}
          rotationY={-Math.PI / 2}
          targetHeight={0.86}
          metalnessOverride={0.02}
          envMapIntensity={1.3}
        />

        {/* Honed Carrara Marble Countertop Slab */}
        <BeveledPanel
          width={1.35}
          height={0.065}
          depth={3.85}
          radius={0.025}
          bevel={0.014}
          position={[0, 0.89, 0]}
        >
          <meshPhysicalMaterial
            map={textures.marble}
            color="#f8f3ec"
            roughness={0.16}
            metalness={0.04}
            clearcoat={0.82}
          />
        </BeveledPanel>

        {/* Brushed Champagne Brass Kitchen Faucet */}
        <group position={[0.08, 0.925, -0.85]}>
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
          position={[-0.08, 0.925, 0.35]}
          targetHeight={0.12}
        />
        <GLTFModel
          url="/models/brass_vase_01/brass_vase_01_1k.gltf"
          position={[0.16, 0.925, 1.1]}
          targetHeight={0.28}
          metalnessOverride={0.85}
        />

        {/* Three Natural Walnut & Caramel Wood Island Stools (authentic GLTF PBR) */}
        {[-1.05, 0.15, 1.35].map((sz) => (
          <GLTFModel
            key={sz}
            url="/models/bar_chair_round_01/bar_chair_round_01_1k.gltf"
            position={[-0.95, 0, sz]}
            targetHeight={0.74}
            metalnessOverride={0.04}
            envMapIntensity={1.25}
          />
        ))}

        {/* Two LatheGeometry Sculpted Brass & Alabaster Pendant Lamps */}
        {[-0.6, 1.05].map((pz) => (
          <SculptedBrassPendant key={pz} position={[0, 2.72, pz]} />
        ))}
      </group>

      {/* Kitchen Breakfast Dining Corner: Carved Solid Walnut Round Table + Real Leather & Cane Dining Chairs */}
      <group position={[0.75, 0, 3.15]}>
        <GLTFModel
          url="/models/round_wooden_table_01/round_wooden_table_01_1k.gltf"
          targetHeight={0.76}
          metalnessOverride={0.02}
          envMapIntensity={1.3}
        />
        <GLTFModel
          url="/models/ceramic_vase_02/ceramic_vase_02_1k.gltf"
          position={[0, 0.76, 0]}
          targetHeight={0.24}
        />
        <GLTFModel
          url="/models/dining_chair_02/dining_chair_02_1k.gltf"
          position={[-0.78, 0, -0.35]}
          rotationY={1.15}
          targetHeight={0.94}
          metalnessOverride={0.02}
          envMapIntensity={1.25}
        />
        <GLTFModel
          url="/models/dining_chair_02/dining_chair_02_1k.gltf"
          position={[0.78, 0, -0.35]}
          rotationY={-1.15}
          targetHeight={0.94}
          metalnessOverride={0.02}
          envMapIntensity={1.25}
        />
        <GLTFModel
          url="/models/ArmChair_01/ArmChair_01_1k.gltf"
          position={[0, 0, 0.88]}
          rotationY={Math.PI}
          targetHeight={0.96}
          metalnessOverride={0.02}
          envMapIntensity={1.25}
        />
      </group>
    </group>
  );
}

/**
 * UPGRADED MASTER BEDROOM SUITE (y_floor = 3.36)
 */
export function BedroomLuxuryFurniture({ textures }: { textures: ShowroomTextures }) {
  return (
    <group>
      <BeveledPanel
        width={5.4}
        height={4.3}
        depth={0.022}
        radius={0.14}
        bevel={0.008}
        position={[0, 0.011, -33.6]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial map={textures.rug} roughness={0.96} />
      </BeveledPanel>

      {/* Warm Walnut Bedside Tables (ClassicNightstand_01) + Sculpted Lamps flanking the Bedroom Suite */}
      {[-2.55, 2.55].map((nx) => (
        <group key={nx} position={[nx, 0, -36.5]}>
          <GLTFModel
            url="/models/ClassicNightstand_01/ClassicNightstand_01_1k.gltf"
            targetHeight={0.64}
            materialPresets={{ "*": { kind: "warmWood", hex: "#7C4E32", lift: 1.85 } }}
          />
          <SculptedTableLamp position={[0, 0.64, 0]} />
        </group>
      ))}

      {/* Bedroom Storage Cabinetry (authentic Poly Haven Walnut Credenza & Tall Oak Wardrobe Drawer Unit) */}
      <group position={[5.0, 0, -31.8]} rotation={[0, -Math.PI / 2, 0]}>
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

      {/* Dressing Table Corner (ClassicConsole_01 + Ornate Gold Mirror + Emerald Green Velvet Ottoman) */}
      <group position={[-5.1, 0, -31.6]} rotation={[0, Math.PI / 2, 0]}>
        <GLTFModel
          url="/models/ClassicConsole_01/ClassicConsole_01_1k.gltf"
          targetHeight={0.82}
          materialPresets={{ "*": { kind: "warmWood", hex: "#7C4E32", lift: 1.85 } }}
        />
        <GLTFModel
          url="/models/ornate_mirror_01/ornate_mirror_01_1k.gltf"
          position={[0, 1.42, -0.18]}
          targetHeight={0.96}
          centerY
          materialPresets={{ "*": { kind: "goldFinish", hex: LUXURY_PALETTE.champagneGold } }}
        />
        <GLTFModel
          url="/models/Ottoman_01/Ottoman_01_1k.gltf"
          position={[0, 0, 0.64]}
          targetHeight={0.48}
          materialPresets={{
            "*": { kind: "fabricLift", hex: LUXURY_PALETTE.emerald, woodPreserve: true },
          }}
        />
        <GLTFModel
          url="/models/brass_vase_01/brass_vase_01_1k.gltf"
          position={[-0.45, 0.82, 0.02]}
          targetHeight={0.28}
          materialPresets={{ "*": { kind: "goldFinish", hex: LUXURY_PALETTE.champagneGold } }}
        />
        <GLTFModel
          url="/models/potted_plant_04/potted_plant_04_1k.gltf"
          position={[0.45, 0.82, 0.04]}
          targetHeight={0.24}
        />
      </group>

      <GLTFModel
        url="/models/potted_plant_02/potted_plant_02_1k.gltf"
        position={[4.1, 0, -35.8]}
        targetHeight={1.08}
      />

      <group position={[0, 4.02, -33.2]}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.65, 10]} />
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
    </group>
  );
}

const PRELOAD_URLS = [
  "/models/Sofa_01/Sofa_01_1k.gltf",
  "/models/mid_century_lounge_chair/mid_century_lounge_chair_1k.gltf",
  "/models/ArmChair_01/ArmChair_01_1k.gltf",
  "/models/GreenChair_01/GreenChair_01_1k.gltf",
  "/models/modern_arm_chair_01/modern_arm_chair_01_1k.gltf",
  "/models/dining_chair_02/dining_chair_02_1k.gltf",
  "/models/bar_chair_round_01/bar_chair_round_01_1k.gltf",
  "/models/Ottoman_01/Ottoman_01_1k.gltf",
  "/models/coffee_table_round_01/coffee_table_round_01_1k.gltf",
  "/models/modern_coffee_table_02/modern_coffee_table_02_1k.gltf",
  "/models/side_table_01/side_table_01_1k.gltf",
  "/models/side_table_tall_01/side_table_tall_01_1k.gltf",
  "/models/ClassicConsole_01/ClassicConsole_01_1k.gltf",
  "/models/ClassicNightstand_01/ClassicNightstand_01_1k.gltf",
  "/models/modern_wooden_cabinet/modern_wooden_cabinet_1k.gltf",
  "/models/painted_wooden_cabinet/painted_wooden_cabinet_1k.gltf",
  "/models/drawer_cabinet/drawer_cabinet_1k.gltf",
  "/models/calathea_orbifolia_01/calathea_orbifolia_01_1k.gltf",
  "/models/potted_plant_02/potted_plant_02_1k.gltf",
  "/models/potted_plant_04/potted_plant_04_1k.gltf",
  "/models/ceramic_vase_01/ceramic_vase_01_1k.gltf",
  "/models/ceramic_vase_02/ceramic_vase_02_1k.gltf",
  "/models/brass_vase_01/brass_vase_01_1k.gltf",
  "/models/modern_ceiling_lamp_01/modern_ceiling_lamp_01_1k.gltf",
  "/models/hanging_picture_frame_01/hanging_picture_frame_01_1k.gltf",
  "/models/ornate_mirror_01/ornate_mirror_01_1k.gltf",
  "/models/tea_set_01/tea_set_01_1k.gltf",
] as const;

for (const url of PRELOAD_URLS) {
  useGLTF.preload(url);
}
