import { useMemo } from "react";
import * as THREE from "three";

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
 * Architectural brushed-brass up/down exterior wall sconce with soft warm glow cones.
 */
function ArchitecturalSconce({
  position,
  rotationY = 0,
}: {
  position: [number, number, number];
  rotationY?: number;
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
      {/* Subtle architectural warm light wash triangles on wall */}
      <mesh position={[0, 0.42, 0.012]}>
        <coneGeometry args={[0.24, 0.56, 12, 1, true]} />
        <meshBasicMaterial color="#ffd896" transparent opacity={0.14} depthWrite={false} />
      </mesh>
      <mesh position={[0, -0.42, 0.012]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.24, 0.56, 12, 1, true]} />
        <meshBasicMaterial color="#ffd896" transparent opacity={0.14} depthWrite={false} />
      </mesh>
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
 * Signature Backlit CNC Jali Architectural Wall Feature Panel
 * showcasing Mahadev P.V.C. Furniture's signature CNC carving craftsmanship.
 */
function BacklitCncWallPanel({
  position,
  width = 3.2,
  height = 2.6,
  castShadow = true,
}: {
  position: [number, number, number];
  width?: number;
  height?: number;
  castShadow?: boolean;
}) {
  const cols = [-0.95, -0.32, 0.32, 0.95];
  const rows = [-0.72, 0, 0.72];

  return (
    <group position={position}>
      {/* Warm backlit frosted amber backing */}
      <mesh position={[0, 0, 0.015]}>
        <planeGeometry args={[width - 0.18, height - 0.18]} />
        <meshStandardMaterial
          color="#ffebc8"
          emissive={ARCH_COLORS.ledEmissive}
          emissiveIntensity={0.62}
          roughness={0.45}
        />
      </mesh>

      {/* Outer dark walnut & champagne brass architectural surround */}
      <mesh position={[0, height / 2, 0.055]} castShadow={castShadow}>
        <boxGeometry args={[width, 0.11, 0.11]} />
        <meshStandardMaterial color={ARCH_COLORS.walnut} roughness={0.48} />
      </mesh>
      <mesh position={[0, -height / 2, 0.055]} castShadow={castShadow}>
        <boxGeometry args={[width, 0.11, 0.11]} />
        <meshStandardMaterial color={ARCH_COLORS.walnut} roughness={0.48} />
      </mesh>
      {[-width / 2, width / 2].map((fx) => (
        <mesh key={fx} position={[fx, 0, 0.055]} castShadow={castShadow}>
          <boxGeometry args={[0.11, height + 0.11, 0.11]} />
          <meshStandardMaterial color={ARCH_COLORS.walnut} roughness={0.48} />
        </mesh>
      ))}
      {/* Inner champagne brass hairline bezel */}
      {[-height / 2 + 0.075, height / 2 - 0.075].map((by) => (
        <mesh key={by} position={[0, by, 0.105]}>
          <boxGeometry args={[width - 0.12, 0.024, 0.02]} />
          <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.9} roughness={0.2} />
        </mesh>
      ))}

      {/* Precision Geometric Walnut Diamond Lattice (CNC Jali pattern) */}
      {cols.map((cx) =>
        rows.map((ry) => (
          <mesh key={`${cx}-${ry}`} position={[cx, ry, 0.052]} rotation={[0, 0, Math.PI / 4]}>
            <torusGeometry args={[0.31, 0.026, 8, 4]} />
            <meshStandardMaterial color={ARCH_COLORS.walnut} roughness={0.46} />
          </mesh>
        )),
      )}
      {/* Fine vertical & horizontal structural divider ribs */}
      {[-0.64, 0, 0.64].map((vx) => (
        <mesh key={vx} position={[vx, 0, 0.055]}>
          <boxGeometry args={[0.036, height - 0.14, 0.04]} />
          <meshStandardMaterial color={ARCH_COLORS.bronze} metalness={0.4} roughness={0.42} />
        </mesh>
      ))}
      <mesh position={[0, 0, 0.055]}>
        <boxGeometry args={[width - 0.14, 0.036, 0.04]} />
        <meshStandardMaterial color={ARCH_COLORS.bronze} metalness={0.4} roughness={0.42} />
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
      {/* Refined walnut-bronze entrance fascia slab (replaces harsh black rectangle) */}
      <mesh position={[0, 4.72, 3.22]} castShadow={castShadow}>
        <boxGeometry args={[6.4, 0.36, 0.06]} />
        <meshStandardMaterial map={doorWoodTex} color="#6b452c" roughness={0.42} metalness={0.15} />
      </mesh>
      {[4.56, 4.88].map((by) => (
        <mesh key={by} position={[0, by, 3.26]}>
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
      {/* Signature Backlit CNC Jali Architectural Panel */}
      <BacklitCncWallPanel
        position={[-5.2, 6.72, 0.01]}
        width={3.6}
        height={2.55}
        castShadow={castShadow}
      />
      {/* Horizontal travertine brass-inlaid reveal lines flanking the CNC panel */}
      {[5.75, 6.72, 7.69].map((ry) => (
        <group key={ry}>
          <mesh position={[-8.35, ry, 0.018]}>
            <boxGeometry args={[2.1, 0.028, 0.024]} />
            <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.88} roughness={0.24} />
          </mesh>
          <mesh position={[-2.05, ry, 0.018]}>
            <boxGeometry args={[2.1, 0.028, 0.024]} />
            <meshStandardMaterial color={ARCH_COLORS.brass} metalness={0.88} roughness={0.24} />
          </mesh>
        </group>
      ))}
      {/* Flanking vertical brushed-brass sconces */}
      <ArchitecturalSconce position={[-7.6, 6.72, 0.018]} />
      <ArchitecturalSconce position={[-2.8, 6.72, 0.018]} />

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
