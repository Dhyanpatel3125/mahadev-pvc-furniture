import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  RealisticFlowerBed,
  RealisticShrub,
  RealisticTree,
  useRealisticGrassTextures,
} from "./RealisticNature";

export interface LuxuryGardenProps {
  position?: [number, number, number];
  castShadow?: boolean;
  travertineTex: THREE.CanvasTexture;
}

/**
 * Shared aesthetic palette matching Mahadev P.V.C. Furniture's architectural villa:
 * warm teak/walnut, cream linen, muted sage green, terracotta, and champagne brass.
 */
const PALETTE = {
  teak: "#8f5f3c",
  walnut: "#5c3b26",
  oak: "#c7a378",
  cream: "#f2eadc",
  sage: "#6d8467",
  sageDark: "#4e6349",
  olive: "#5b6d45",
  terracotta: "#c26d52",
  brass: "#c8a464",
  sand: "#e2cfa9",
  bark: "#513d2d",
  charcoal: "#2c2824",
} as const;

function SculptedShrub({
  position,
  scale = 1,
  color = PALETTE.olive,
  castShadow = true,
}: {
  position: [number, number, number];
  scale?: number;
  color?: string;
  castShadow?: boolean;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.34, 0]} castShadow={castShadow} receiveShadow>
        <dodecahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial color={color} roughness={0.88} />
      </mesh>
      <mesh position={[-0.28, 0.24, 0.14]} castShadow={castShadow} receiveShadow>
        <dodecahedronGeometry args={[0.28, 1]} />
        <meshStandardMaterial color={PALETTE.sageDark} roughness={0.9} />
      </mesh>
      <mesh position={[0.26, 0.22, -0.1]} castShadow={castShadow} receiveShadow>
        <dodecahedronGeometry args={[0.26, 1]} />
        <meshStandardMaterial color={PALETTE.sage} roughness={0.9} />
      </mesh>
    </group>
  );
}

function FlowerCluster({
  position,
  accentColor,
}: {
  position: [number, number, number];
  accentColor: string;
}) {
  const offsets: readonly [number, number, number][] = [
    [0, 0.24, 0],
    [-0.14, 0.2, 0.1],
    [0.14, 0.21, -0.08],
    [0.06, 0.19, 0.14],
    [-0.08, 0.22, -0.12],
  ];
  return (
    <group position={position}>
      <mesh position={[0, 0.12, 0]}>
        <dodecahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial color={PALETTE.sageDark} roughness={0.92} />
      </mesh>
      {offsets.map(([ox, oy, oz], idx) => (
        <mesh key={idx} position={[ox, oy, oz]}>
          <sphereGeometry args={[0.055, 10, 10]} />
          <meshStandardMaterial color={accentColor} roughness={0.75} />
        </mesh>
      ))}
    </group>
  );
}

function LayeredCanopyTree({
  position,
  scale = 1,
  castShadow = true,
}: {
  position: [number, number, number];
  scale?: number;
  castShadow?: boolean;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.1, 0]} castShadow={castShadow}>
        <cylinderGeometry args={[0.1, 0.17, 2.2, 12]} />
        <meshStandardMaterial color={PALETTE.bark} roughness={0.92} />
      </mesh>
      <mesh position={[-0.22, 1.95, 0.08]} rotation={[0.1, 0, 0.45]} castShadow={castShadow}>
        <cylinderGeometry args={[0.045, 0.075, 0.85, 8]} />
        <meshStandardMaterial color={PALETTE.bark} roughness={0.92} />
      </mesh>
      <mesh position={[0.24, 2.05, -0.08]} rotation={[-0.12, 0, -0.42]} castShadow={castShadow}>
        <cylinderGeometry args={[0.04, 0.07, 0.8, 8]} />
        <meshStandardMaterial color={PALETTE.bark} roughness={0.92} />
      </mesh>
      {[
        [0, 2.75, 0, 0.92, PALETTE.sageDark],
        [-0.58, 2.48, 0.28, 0.66, PALETTE.olive],
        [0.58, 2.52, -0.22, 0.68, PALETTE.sage],
        [0.14, 3.22, 0.2, 0.62, "#637a52"],
        [-0.22, 2.38, -0.45, 0.56, "#46593e"],
      ].map(([cx, cy, cz, r, col], idx) => (
        <mesh
          key={idx}
          position={[cx as number, cy as number, cz as number]}
          castShadow={castShadow}
          receiveShadow
        >
          <dodecahedronGeometry args={[r as number, 1]} />
          <meshStandardMaterial color={col as string} roughness={0.86} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Scandinavian-style Timber A-Frame Double Swing Set with gentle swaying animation.
 */
function TimberSwingSet({
  position,
  rotationY = 0,
  castShadow = true,
}: {
  position: [number, number, number];
  rotationY?: number;
  castShadow?: boolean;
}) {
  const swingLeftRef = useRef<THREE.Group>(null);
  const swingRightRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (swingLeftRef.current) {
      swingLeftRef.current.rotation.x = Math.sin(t * 1.35) * 0.14;
    }
    if (swingRightRef.current) {
      swingRightRef.current.rotation.x = Math.sin(t * 1.35 + 1.8) * 0.09;
    }
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Left & Right A-Frame Timber Legs */}
      {[-1.55, 1.55].map((xSide) => (
        <group key={xSide} position={[xSide, 0, 0]}>
          <mesh position={[0, 1.25, -0.58]} rotation={[-0.28, 0, 0]} castShadow={castShadow}>
            <boxGeometry args={[0.11, 2.68, 0.11]} />
            <meshStandardMaterial color={PALETTE.teak} roughness={0.62} />
          </mesh>
          <mesh position={[0, 1.25, 0.58]} rotation={[0.28, 0, 0]} castShadow={castShadow}>
            <boxGeometry args={[0.11, 2.68, 0.11]} />
            <meshStandardMaterial color={PALETTE.teak} roughness={0.62} />
          </mesh>
          {/* Cross brace */}
          <mesh position={[0, 0.85, 0]} castShadow={castShadow}>
            <boxGeometry args={[0.09, 0.09, 1.0]} />
            <meshStandardMaterial color={PALETTE.walnut} roughness={0.65} />
          </mesh>
          {/* Brass apex bracket */}
          <mesh position={[0, 2.42, 0]}>
            <boxGeometry args={[0.16, 0.14, 0.24]} />
            <meshStandardMaterial color={PALETTE.brass} metalness={0.85} roughness={0.25} />
          </mesh>
        </group>
      ))}

      {/* Top Horizontal Walnut Crossbeam */}
      <mesh position={[0, 2.42, 0]} castShadow={castShadow}>
        <boxGeometry args={[3.55, 0.14, 0.14]} />
        <meshStandardMaterial color={PALETTE.walnut} roughness={0.58} />
      </mesh>

      {/* Two Gently Swaying Seats */}
      {[
        { ref: swingLeftRef, x: -0.62, seatColor: PALETTE.sage },
        { ref: swingRightRef, x: 0.62, seatColor: PALETTE.terracotta },
      ].map(({ ref, x, seatColor }) => (
        <group key={x} ref={ref} position={[x, 2.38, 0]}>
          {[-0.22, 0.22].map((rx) => (
            <group key={rx}>
              <mesh position={[rx, -0.02, 0]}>
                <torusGeometry args={[0.04, 0.012, 8, 16]} />
                <meshStandardMaterial color={PALETTE.brass} metalness={0.85} roughness={0.22} />
              </mesh>
              <mesh position={[rx, -0.92, 0]}>
                <cylinderGeometry args={[0.01, 0.01, 1.82, 8]} />
                <meshStandardMaterial color={PALETTE.charcoal} roughness={0.5} metalness={0.6} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, -1.82, 0]} castShadow={castShadow}>
            <boxGeometry args={[0.56, 0.06, 0.28]} />
            <meshStandardMaterial color={seatColor} roughness={0.52} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Aesthetic Timber Playhouse Tower with cream canopy roof, ladder, and sage-green curved slide.
 */
function TimberPlayhouseSlide({
  position,
  rotationY = 0,
  castShadow = true,
}: {
  position: [number, number, number];
  rotationY?: number;
  castShadow?: boolean;
}) {
  const slideGeo = useMemo(() => {
    // Sleek sculpted chute side profile extruded to width
    const shape = new THREE.Shape();
    shape.moveTo(0, 1.38);
    shape.bezierCurveTo(0.65, 1.38, 1.15, 0.28, 2.25, 0.14);
    shape.lineTo(2.42, 0.14);
    shape.lineTo(2.42, 0.04);
    shape.lineTo(2.2, 0.04);
    shape.bezierCurveTo(1.12, 0.18, 0.6, 1.24, 0, 1.24);
    shape.closePath();

    const g = new THREE.ExtrudeGeometry(shape, {
      depth: 0.66,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.018,
      bevelSegments: 2,
      curveSegments: 16,
    });
    g.translate(0, 0, -0.33);
    return g;
  }, []);

  useEffect(() => () => slideGeo.dispose(), [slideGeo]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* 4 Solid Oak Corner Posts */}
      {[
        [-0.78, -0.78],
        [0.78, -0.78],
        [-0.78, 0.78],
        [0.78, 0.78],
      ].map(([px, pz], idx) => (
        <mesh key={idx} position={[px!, 1.35, pz!]} castShadow={castShadow} receiveShadow>
          <boxGeometry args={[0.11, 2.7, 0.11]} />
          <meshStandardMaterial color={PALETTE.teak} roughness={0.62} />
        </mesh>
      ))}

      {/* Elevated Platform Deck */}
      <mesh position={[0, 1.36, 0]} castShadow={castShadow} receiveShadow>
        <boxGeometry args={[1.72, 0.1, 1.72]} />
        <meshStandardMaterial color={PALETTE.oak} roughness={0.68} />
      </mesh>

      {/* Slatted Back & Side Safety Guardrails */}
      {[-0.6, -0.3, 0, 0.3, 0.6].map((sx) => (
        <mesh key={sx} position={[sx, 1.72, -0.8]} castShadow={castShadow}>
          <boxGeometry args={[0.07, 0.64, 0.04]} />
          <meshStandardMaterial color={PALETTE.cream} roughness={0.78} />
        </mesh>
      ))}
      <mesh position={[0, 2.04, -0.8]} castShadow={castShadow}>
        <boxGeometry args={[1.66, 0.07, 0.08]} />
        <meshStandardMaterial color={PALETTE.walnut} roughness={0.58} />
      </mesh>
      {/* Front decorative top rail (leaves side open for slide & ladder) */}
      {[-0.6, -0.3, 0, 0.3, 0.6].map((sx) => (
        <mesh key={`f-${sx}`} position={[sx, 1.72, 0.8]} castShadow={castShadow}>
          <boxGeometry args={[0.07, 0.64, 0.04]} />
          <meshStandardMaterial color={PALETTE.cream} roughness={0.78} />
        </mesh>
      ))}
      <mesh position={[0, 2.04, 0.8]} castShadow={castShadow}>
        <boxGeometry args={[1.66, 0.07, 0.08]} />
        <meshStandardMaterial color={PALETTE.walnut} roughness={0.58} />
      </mesh>

      {/* Pitched Cream-Canvas & Sage Architectural Canopy Roof */}
      <mesh
        position={[0, 2.86, -0.44]}
        rotation={[0.42, 0, 0]}
        castShadow={castShadow}
        receiveShadow
      >
        <boxGeometry args={[2.02, 0.08, 1.18]} />
        <meshStandardMaterial color={PALETTE.cream} roughness={0.85} />
      </mesh>
      <mesh
        position={[0, 2.86, 0.44]}
        rotation={[-0.42, 0, 0]}
        castShadow={castShadow}
        receiveShadow
      >
        <boxGeometry args={[2.02, 0.08, 1.18]} />
        <meshStandardMaterial color={PALETTE.cream} roughness={0.85} />
      </mesh>
      <mesh position={[0, 3.09, 0]} castShadow={castShadow}>
        <boxGeometry args={[2.06, 0.08, 0.14]} />
        <meshStandardMaterial color={PALETTE.sage} roughness={0.62} />
      </mesh>

      {/* Curved Matte Sage-Green Slide with Terracotta Side Rails */}
      <group position={[0.78, 0, 0]}>
        <mesh geometry={slideGeo} castShadow={castShadow} receiveShadow>
          <meshStandardMaterial color={PALETTE.sage} roughness={0.42} metalness={0.08} />
        </mesh>
        {[-0.35, 0.35].map((rz) => (
          <mesh key={rz} position={[1.1, 0.72, rz]} rotation={[0, 0, -0.5]} castShadow={castShadow}>
            <boxGeometry args={[2.25, 0.14, 0.05]} />
            <meshStandardMaterial color={PALETTE.terracotta} roughness={0.48} />
          </mesh>
        ))}
      </group>

      {/* Left-Side Angled Timber Climbing Ladder */}
      <group position={[-0.82, 0, 0]}>
        {[-0.3, 0.3].map((lz) => (
          <mesh
            key={lz}
            position={[-0.36, 0.72, lz]}
            rotation={[0, 0, -0.44]}
            castShadow={castShadow}
          >
            <boxGeometry args={[0.07, 1.56, 0.07]} />
            <meshStandardMaterial color={PALETTE.walnut} roughness={0.6} />
          </mesh>
        ))}
        {[0.28, 0.56, 0.84, 1.12].map((ry, i) => (
          <mesh
            key={ry}
            position={[-0.56 + i * 0.13, ry, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            castShadow={castShadow}
          >
            <cylinderGeometry args={[0.028, 0.028, 0.62, 10]} />
            <meshStandardMaterial color={PALETTE.brass} metalness={0.78} roughness={0.28} />
          </mesh>
        ))}
      </group>

      {/* Subtle Low Wooden Toy/Storage Bench Underneath Deck */}
      <mesh position={[0, 0.24, -0.42]} castShadow={castShadow} receiveShadow>
        <boxGeometry args={[1.15, 0.42, 0.42]} />
        <meshStandardMaterial color={PALETTE.walnut} roughness={0.65} />
      </mesh>
    </group>
  );
}

/**
 * Sleek Timber & Muted-Terracotta Balance Seesaw with gentle rocking motion.
 */
function ModernSeesaw({
  position,
  rotationY = 0,
  castShadow = true,
}: {
  position: [number, number, number];
  rotationY?: number;
  castShadow?: boolean;
}) {
  const beamRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!beamRef.current) return;
    beamRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 1.15 + 0.6) * 0.14;
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Base & Brass Fulcrum */}
      <mesh position={[0, 0.04, 0]} receiveShadow>
        <boxGeometry args={[0.52, 0.08, 0.42]} />
        <meshStandardMaterial color={PALETTE.walnut} roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.26, 0]} castShadow={castShadow}>
        <boxGeometry args={[0.14, 0.42, 0.16]} />
        <meshStandardMaterial color={PALETTE.charcoal} metalness={0.65} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.44, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.24, 14]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.86} roughness={0.22} />
      </mesh>

      {/* Rocking Oak Beam */}
      <group ref={beamRef} position={[0, 0.44, 0]}>
        <mesh castShadow={castShadow}>
          <boxGeometry args={[2.75, 0.085, 0.2]} />
          <meshStandardMaterial color={PALETTE.oak} roughness={0.55} />
        </mesh>
        {[-1.12, 1.12].map((sx) => (
          <group key={sx} position={[sx, 0, 0]}>
            <mesh position={[0, 0.075, 0]} castShadow={castShadow}>
              <boxGeometry args={[0.38, 0.065, 0.26]} />
              <meshStandardMaterial
                color={sx < 0 ? PALETTE.terracotta : PALETTE.sage}
                roughness={0.5}
              />
            </mesh>
            {/* Rounded grip handle */}
            <mesh
              position={[sx < 0 ? 0.34 : -0.34, 0.16, 0]}
              rotation={[0, 0, 0]}
              castShadow={castShadow}
            >
              <torusGeometry args={[0.1, 0.018, 8, 16, Math.PI]} />
              <meshStandardMaterial color={PALETTE.brass} metalness={0.85} roughness={0.24} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/**
 * Circular Natural-Oak Sandbox filled with warm golden sand & minimal wooden toy buckets.
 */
function TimberSandbox({
  position,
  castShadow = true,
}: {
  position: [number, number, number];
  castShadow?: boolean;
}) {
  return (
    <group position={position}>
      {/* Golden sand fill */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <cylinderGeometry args={[1.05, 1.08, 0.16, 28]} />
        <meshStandardMaterial color={PALETTE.sand} roughness={0.96} />
      </mesh>
      {/* Low oak curved rim */}
      <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow={castShadow}>
        <torusGeometry args={[1.08, 0.11, 10, 32]} />
        <meshStandardMaterial color={PALETTE.teak} roughness={0.62} />
      </mesh>
      {/* Aesthetic miniature toy bucket & wooden blocks */}
      <mesh position={[0.32, 0.24, -0.22]} castShadow={castShadow}>
        <cylinderGeometry args={[0.11, 0.085, 0.18, 16]} />
        <meshStandardMaterial color={PALETTE.terracotta} roughness={0.55} />
      </mesh>
      <mesh position={[-0.28, 0.21, 0.26]} rotation={[0.1, 0.5, 0]} castShadow={castShadow}>
        <boxGeometry args={[0.18, 0.12, 0.18]} />
        <meshStandardMaterial color={PALETTE.sage} roughness={0.6} />
      </mesh>
    </group>
  );
}

/**
 * Aesthetic Outdoor Teak & Brass Garden Bench for parents overlooking the play lawn.
 */
function GardenBench({
  position,
  rotationY = 0,
  castShadow = true,
}: {
  position: [number, number, number];
  rotationY?: number;
  castShadow?: boolean;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Slatted seat */}
      <mesh position={[0, 0.44, 0]} castShadow={castShadow} receiveShadow>
        <boxGeometry args={[1.65, 0.07, 0.52]} />
        <meshStandardMaterial color={PALETTE.teak} roughness={0.58} />
      </mesh>
      {/* Cream linen seat cushion */}
      <mesh position={[0, 0.5, 0]} castShadow={castShadow}>
        <boxGeometry args={[1.55, 0.06, 0.46]} />
        <meshStandardMaterial color={PALETTE.cream} roughness={0.86} />
      </mesh>
      {/* Backrest slats */}
      <mesh position={[0, 0.78, -0.22]} rotation={[-0.14, 0, 0]} castShadow={castShadow}>
        <boxGeometry args={[1.65, 0.34, 0.06]} />
        <meshStandardMaterial color={PALETTE.teak} roughness={0.58} />
      </mesh>
      {/* Matte black metal architectural legs */}
      {[-0.68, 0.68].map((lx) => (
        <group key={lx} position={[lx, 0.22, 0]}>
          <mesh castShadow={castShadow}>
            <boxGeometry args={[0.07, 0.44, 0.48]} />
            <meshStandardMaterial color={PALETTE.charcoal} metalness={0.65} roughness={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Warm Low Garden Path Lantern matching the villa's driveway bollards.
 */
function GardenLantern({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.04, 0.05, 0.56, 10]} />
        <meshStandardMaterial color={PALETTE.charcoal} roughness={0.42} metalness={0.55} />
      </mesh>
      <mesh position={[0, 0.52, 0]}>
        <cylinderGeometry args={[0.038, 0.038, 0.09, 10]} />
        <meshStandardMaterial color="#fff3da" emissive="#ffc870" emissiveIntensity={1.6} />
      </mesh>
      <mesh position={[0, 0.58, 0]}>
        <cylinderGeometry args={[0.048, 0.048, 0.03, 10]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.86} roughness={0.22} />
      </mesh>
    </group>
  );
}

/**
 * Complete Aesthetic Luxury Villa Garden & Children's Play Lawn
 * positioned on the left side of the residence (balances the AMG GT on the right).
 */
export function LuxuryGarden({
  position = [-10.4, -0.34, 12.6],
  castShadow = true,
  travertineTex,
}: LuxuryGardenProps) {
  const grassTextures = useRealisticGrassTextures();
  const steppingStones: readonly [number, number, number][] = [
    [5.1, 0.03, 0.6],
    [4.15, 0.03, 0.3],
    [3.2, 0.03, -0.1],
    [2.25, 0.03, -0.45],
    [1.3, 0.03, -0.25],
    [0.35, 0.03, 0.25],
  ];

  return (
    <group position={position} name="luxury-garden-play-area">
      {/* Subtle Manicured Realistic Grass Turf Pad framed with curved travertine edging */}
      <mesh position={[-0.3, 0.015, -0.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[4.45, 42]} />
        <meshStandardMaterial
          map={grassTextures.map}
          bumpMap={grassTextures.bumpMap}
          bumpScale={0.08}
          color="#e2ecd6"
          roughness={0.94}
        />
      </mesh>
      <mesh position={[-0.3, 0.03, -0.2]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <torusGeometry args={[4.45, 0.08, 8, 48]} />
        <meshStandardMaterial map={travertineTex} color="#d4c4ac" roughness={0.76} />
      </mesh>

      {/* Curved Travertine Stepping-Stone Path linking from driveway */}
      {steppingStones.map(([sx, sy, sz], idx) => (
        <mesh key={idx} position={[sx, sy, sz]} receiveShadow>
          <cylinderGeometry args={[0.42, 0.45, 0.06, 18]} />
          <meshStandardMaterial map={travertineTex} color="#dcd0bc" roughness={0.74} />
        </mesh>
      ))}

      {/* ================= AESTHETIC CHILDREN'S PLAY EQUIPMENT ================= */}
      {/* 1. Timber Playhouse Tower & Curved Sage Slide (hero focal piece) */}
      <TimberPlayhouseSlide position={[-1.4, 0, -1.65]} rotationY={0.42} castShadow={castShadow} />

      {/* 2. Scandinavian A-Frame Double Swing Set */}
      <TimberSwingSet position={[1.3, 0, -1.1]} rotationY={-0.38} castShadow={castShadow} />

      {/* 3. Modern Walnut & Terracotta Balance Seesaw */}
      <ModernSeesaw position={[-0.25, 0, 2.05]} rotationY={0.28} castShadow={castShadow} />

      {/* 4. Circular Natural-Oak Sandbox Pit */}
      <TimberSandbox position={[-2.9, 0, 1.35]} castShadow={castShadow} />

      {/* 5. Teak & Cream Linen Garden Bench overlooking play lawn */}
      <GardenBench position={[2.85, 0, 2.4]} rotationY={-2.3} castShadow={castShadow} />

      {/* ================= REALISTIC LUSH LANDSCAPING, BRANCHING TREES & FLOWERBEDS ================= */}
      <RealisticTree position={[-4.55, 0, -2.5]} height={5.6} seed={2.1} castShadow={castShadow} />
      <RealisticTree position={[-4.9, 0, 2.8]} height={4.4} seed={4.7} castShadow={castShadow} />

      {/* Realistic botanical shrubs with gentle breeze sway */}
      <RealisticShrub position={[-3.9, 0, -0.35]} scale={1.1} seed={1.2} castShadow={castShadow} />
      <RealisticShrub
        position={[3.45, 0, -1.65]}
        scale={1.02}
        tint="#c8d6b8"
        seed={2.8}
        castShadow={castShadow}
      />
      <RealisticShrub
        position={[3.65, 0, 1.1]}
        scale={0.86}
        tint="#b8cab0"
        seed={4.1}
        castShadow={castShadow}
      />
      <RealisticShrub position={[-2.6, 0, 3.8]} scale={0.96} seed={5.4} castShadow={castShadow} />
      <RealisticShrub
        position={[1.45, 0, 3.95]}
        scale={0.9}
        tint="#cedab9"
        seed={6.9}
        castShadow={castShadow}
      />
      <RealisticShrub
        position={[-0.4, 0, -4.3]}
        scale={1.08}
        tint="#b9cab0"
        seed={8.3}
        castShadow={castShadow}
      />

      {/* Realistic blooming flower clusters (Warm Cream, Terracotta, Champagne) */}
      <RealisticFlowerBed position={[-3.3, 0, 0.35]} accentColor="#f5e9d3" seed={1.5} />
      <RealisticFlowerBed position={[-1.9, 0, 3.9]} accentColor="#d9896c" seed={2.7} />
      <RealisticFlowerBed position={[-0.55, 0, 4.15]} accentColor="#edd58a" seed={3.9} />
      <RealisticFlowerBed position={[0.75, 0, 4.1]} accentColor="#f5e9d3" seed={5.1} />
      <RealisticFlowerBed position={[2.25, 0, 3.45]} accentColor="#d9896c" seed={6.3} />
      <RealisticFlowerBed position={[3.8, 0, -0.5]} accentColor="#edd58a" seed={7.5} />
      <RealisticFlowerBed position={[2.55, 0, -3.1]} accentColor="#f5e9d3" seed={8.7} />
      <RealisticFlowerBed position={[-2.5, 0, -3.8]} accentColor="#d9896c" seed={9.9} />

      {/* Warm Garden Path Lanterns */}
      <GardenLantern position={[4.5, 0, 1.05]} />
      <GardenLantern position={[2.7, 0, -0.95]} />
      <GardenLantern position={[0.85, 0, 3.65]} />
      <GardenLantern position={[-3.65, 0, 2.3]} />
    </group>
  );
}
