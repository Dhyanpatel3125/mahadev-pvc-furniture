import { ContactShadows, Environment, Lightformer, useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Rotate3d } from "lucide-react";
import {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import * as THREE from "three";
import { getRealisticPBRTextures, type RealisticPBRSet } from "./pbrMaterialTextures";
import { checkWebGLSupport, detectInitialQuality, QUALITY_PRESETS } from "./webglQuality";

type CarouselItem =
  | {
      id: string;
      num: string;
      category: string;
      title: string;
      subtitle: string;
      kind: "gltf";
      url: string;
      maxDim: number;
      rotationY?: number;
    }
  | {
      id: string;
      num: string;
      category: string;
      title: string;
      subtitle: string;
      kind: "door" | "kitchen" | "table";
      maxDim: number;
    };

const SHOWCASE_ITEMS: readonly CarouselItem[] = [
  {
    id: "lounge-chair",
    num: "01",
    category: "Designer Chair",
    title: "Sculpted Lounge Chair",
    subtitle: "360° solid wood & upholstered comfort",
    kind: "gltf",
    url: "/models/mid_century_lounge_chair/mid_century_lounge_chair_1k.gltf",
    maxDim: 1.48,
    rotationY: 0.35,
  },
  {
    id: "modular-kitchen",
    num: "02",
    category: "Kitchen Interior · Animated",
    title: "Modular PVC & Walnut Kitchen",
    subtitle: "Doors & drawers smoothly open and close",
    kind: "kitchen",
    maxDim: 1.9,
  },
  {
    id: "animated-table",
    num: "03",
    category: "Table · Animated",
    title: "Walnut & Travertine Table",
    subtitle: "Soft-close storage drawers slide open & shut",
    kind: "table",
    maxDim: 1.78,
  },
  {
    id: "aluminium-door",
    num: "04",
    category: "Door & CNC · Animated",
    title: "Glass Pivot & Brass Jali Door",
    subtitle: "Slim aluminium frame swings open & closed",
    kind: "door",
    maxDim: 1.88,
  },
  {
    id: "emerald-chair",
    num: "05",
    category: "Signature Chair",
    title: "Heritage Accent Chair",
    subtitle: "Forest green upholstery & timber frame",
    kind: "gltf",
    url: "/models/GreenChair_01/GreenChair_01_1k.gltf",
    maxDim: 1.42,
    rotationY: 0.25,
  },
  {
    id: "walnut-cabinet",
    num: "06",
    category: "PVC & Wood Storage",
    title: "Modular Walnut Cabinet",
    subtitle: "Waterproof fluted cabinet craftsmanship",
    kind: "gltf",
    url: "/models/modern_wooden_cabinet/modern_wooden_cabinet_1k.gltf",
    maxDim: 1.72,
    rotationY: 0.2,
  },
  {
    id: "coffee-table",
    num: "07",
    category: "Center Table",
    title: "Round Coffee Table",
    subtitle: "Warm stone & natural wood joinery",
    kind: "gltf",
    url: "/models/coffee_table_round_01/coffee_table_round_01_1k.gltf",
    maxDim: 1.62,
    rotationY: 0,
  },
  {
    id: "classic-armchair",
    num: "08",
    category: "Crafted Seating",
    title: "Carved Classic Armchair",
    subtitle: "Hand-finished silhouette & armrests",
    kind: "gltf",
    url: "/models/ArmChair_01/ArmChair_01_1k.gltf",
    maxDim: 1.46,
    rotationY: 0.3,
  },
  {
    id: "dining-chair",
    num: "09",
    category: "Dining Chair",
    title: "Sculpted Dining Chair",
    subtitle: "Balanced joinery for everyday dining",
    kind: "gltf",
    url: "/models/dining_chair_02/dining_chair_02_1k.gltf",
    maxDim: 1.44,
    rotationY: 0.35,
  },
  {
    id: "console-table",
    num: "10",
    category: "Entryway Table",
    title: "Royal Console Table",
    subtitle: "Statement entrance table in walnut finish",
    kind: "gltf",
    url: "/models/ClassicConsole_01/ClassicConsole_01_1k.gltf",
    maxDim: 1.78,
    rotationY: 0.15,
  },
] as const;

const ROTATION_DURATION_SEC = 5.6;

class CanvasErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  override state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  override componentDidCatch() {
    this.props.onError();
  }
  override render() {
    return this.state.hasError ? null : this.props.children;
  }
}

/** Realistic shaker-bevel walnut door leaf with grain, brass trim & handle. */
function ShakerWalnutDoor({
  width,
  height,
  handleSide,
  pbr,
}: {
  width: number;
  height: number;
  handleSide: "left" | "right";
  pbr: RealisticPBRSet;
}) {
  const xCenter = handleSide === "right" ? width / 2 : -width / 2;
  const handleX = handleSide === "right" ? width - 0.065 : -width + 0.065;
  const rail = 0.048;

  return (
    <group>
      {/* Recessed inner walnut panel */}
      <mesh position={[xCenter, 0, -0.004]} castShadow receiveShadow>
        <boxGeometry args={[width - rail * 1.4, height - rail * 1.4, 0.018]} />
        <meshStandardMaterial
          map={pbr.walnutMap}
          bumpMap={pbr.walnutBump}
          bumpScale={0.016}
          roughness={0.44}
          metalness={0.04}
        />
      </mesh>
      {/* Raised perimeter shaker rails & stiles */}
      <mesh position={[xCenter, height / 2 - rail / 2, 0.003]} castShadow receiveShadow>
        <boxGeometry args={[width, rail, 0.028]} />
        <meshStandardMaterial
          map={pbr.walnutMap}
          bumpMap={pbr.walnutBump}
          bumpScale={0.014}
          roughness={0.4}
          metalness={0.05}
        />
      </mesh>
      <mesh position={[xCenter, -height / 2 + rail / 2, 0.003]} castShadow receiveShadow>
        <boxGeometry args={[width, rail, 0.028]} />
        <meshStandardMaterial
          map={pbr.walnutMap}
          bumpMap={pbr.walnutBump}
          bumpScale={0.014}
          roughness={0.4}
          metalness={0.05}
        />
      </mesh>
      <mesh position={[xCenter - width / 2 + rail / 2, 0, 0.003]} castShadow receiveShadow>
        <boxGeometry args={[rail, height, 0.028]} />
        <meshStandardMaterial
          map={pbr.walnutMap}
          bumpMap={pbr.walnutBump}
          bumpScale={0.014}
          roughness={0.4}
          metalness={0.05}
        />
      </mesh>
      <mesh position={[xCenter + width / 2 - rail / 2, 0, 0.003]} castShadow receiveShadow>
        <boxGeometry args={[rail, height, 0.028]} />
        <meshStandardMaterial
          map={pbr.walnutMap}
          bumpMap={pbr.walnutBump}
          bumpScale={0.014}
          roughness={0.4}
          metalness={0.05}
        />
      </mesh>
      {/* Brushed champagne-brass vertical pull handle */}
      <mesh position={[handleX, height * 0.22, 0.032]} castShadow>
        <cylinderGeometry args={[0.007, 0.007, 0.17, 14]} />
        <meshStandardMaterial
          color="#C9A46C"
          bumpMap={pbr.brassBump}
          bumpScale={0.003}
          roughness={0.22}
          metalness={0.92}
        />
      </mesh>
      <mesh position={[handleX, height * 0.22 + 0.065, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.005, 0.005, 0.024, 10]} />
        <meshStandardMaterial color="#C9A46C" roughness={0.24} metalness={0.9} />
      </mesh>
      <mesh position={[handleX, height * 0.22 - 0.065, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.005, 0.005, 0.024, 10]} />
        <meshStandardMaterial color="#C9A46C" roughness={0.24} metalness={0.9} />
      </mesh>
    </group>
  );
}

/**
 * Photorealistic 3D Modular PVC & Walnut Kitchen Interior:
 * Full PBR walnut wood grain, honed veined travertine stone, fluted beige drawers,
 * brushed brass hardware, under-cabinet LED wash, stacked porcelain dishware, and
 * choreographed opening/closing cabinet doors & soft-close drawers.
 */
function ModularKitchenModel({ pbr }: { pbr: RealisticPBRSet }) {
  const lowerLeftDoor = useRef<THREE.Group>(null);
  const lowerRightDoor = useRef<THREE.Group>(null);
  const upperLeftDoor = useRef<THREE.Group>(null);
  const upperRightDoor = useRef<THREE.Group>(null);
  const topDrawer = useRef<THREE.Group>(null);
  const bottomDrawer = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const ease = (v: number) => v * v * (3 - 2 * v);
    const lowerWave = ease(Math.max(0, Math.sin(t * 1.15) * 0.5 + 0.5));
    const upperWave = ease(Math.max(0, Math.sin(t * 1.15 - 1.2) * 0.5 + 0.5));
    const drawerTopWave = ease(Math.max(0, Math.sin(t * 1.15 - 0.55) * 0.5 + 0.5));
    const drawerBotWave = ease(Math.max(0, Math.sin(t * 1.15 - 1.85) * 0.5 + 0.5));

    if (lowerLeftDoor.current) lowerLeftDoor.current.rotation.y = -lowerWave * 1.22;
    if (lowerRightDoor.current) lowerRightDoor.current.rotation.y = lowerWave * 1.22;
    if (upperLeftDoor.current) upperLeftDoor.current.rotation.y = -upperWave * 1.12;
    if (upperRightDoor.current) upperRightDoor.current.rotation.y = upperWave * 1.12;
    if (topDrawer.current) topDrawer.current.position.z = 0.27 + drawerTopWave * 0.26;
    if (bottomDrawer.current) bottomDrawer.current.position.z = 0.27 + drawerBotWave * 0.28;
  });

  return (
    <group position={[0, 0, -0.06]}>
      {/* Recessed dark espresso toe-kick */}
      <mesh position={[0, 0.045, -0.02]} castShadow receiveShadow>
        <boxGeometry args={[1.66, 0.09, 0.54]} />
        <meshStandardMaterial color="#241913" roughness={0.58} metalness={0.12} />
      </mesh>
      {/* Brushed brass toe-kick shadow reveal */}
      <mesh position={[0, 0.092, 0.255]}>
        <boxGeometry args={[1.68, 0.012, 0.02]} />
        <meshStandardMaterial
          color="#C9A46C"
          bumpMap={pbr.brassBump}
          bumpScale={0.002}
          roughness={0.22}
          metalness={0.9}
        />
      </mesh>

      {/* Lower carcass back & walnut side cheeks */}
      <mesh position={[0, 0.445, -0.29]} castShadow receiveShadow>
        <boxGeometry args={[1.7, 0.7, 0.04]} />
        <meshStandardMaterial
          map={pbr.walnutMap}
          color="#785B45"
          roughness={0.68}
          metalness={0.02}
        />
      </mesh>
      <mesh position={[-0.83, 0.445, -0.02]} castShadow receiveShadow>
        <boxGeometry args={[0.04, 0.7, 0.58]} />
        <meshStandardMaterial
          map={pbr.walnutMap}
          bumpMap={pbr.walnutBump}
          bumpScale={0.015}
          roughness={0.44}
        />
      </mesh>
      <mesh position={[0.83, 0.445, -0.02]} castShadow receiveShadow>
        <boxGeometry args={[0.04, 0.7, 0.58]} />
        <meshStandardMaterial
          map={pbr.walnutMap}
          bumpMap={pbr.walnutBump}
          bumpScale={0.015}
          roughness={0.44}
        />
      </mesh>
      {[-0.27, 0.27].map((x) => (
        <mesh key={x} position={[x, 0.445, -0.02]} receiveShadow>
          <boxGeometry args={[0.03, 0.68, 0.55]} />
          <meshStandardMaterial color="#38261B" roughness={0.68} />
        </mesh>
      ))}
      <mesh position={[0, 0.105, -0.02]} receiveShadow>
        <boxGeometry args={[1.68, 0.03, 0.56]} />
        <meshStandardMaterial color="#38261B" roughness={0.68} />
      </mesh>
      <mesh position={[-0.55, 0.43, -0.04]} receiveShadow>
        <boxGeometry args={[0.53, 0.024, 0.46]} />
        <meshStandardMaterial map={pbr.travertineMap} roughness={0.55} />
      </mesh>
      <mesh position={[0.55, 0.43, -0.04]} receiveShadow>
        <boxGeometry args={[0.53, 0.024, 0.46]} />
        <meshStandardMaterial map={pbr.travertineMap} roughness={0.55} />
      </mesh>

      {/* Stacked porcelain bowls & brass jar inside open lower cabinets */}
      {[0.46, 0.49, 0.52].map((y, i) => (
        <mesh key={y} position={[-0.55, y, -0.04]} castShadow>
          <cylinderGeometry args={[0.105 - i * 0.008, 0.088 - i * 0.006, 0.026, 22]} />
          <meshStandardMaterial color="#F8F4ED" roughness={0.18} metalness={0.02} />
        </mesh>
      ))}
      <mesh position={[0.55, 0.5, -0.04]} castShadow>
        <cylinderGeometry args={[0.085, 0.072, 0.11, 22]} />
        <meshStandardMaterial color="#F3ECE0" roughness={0.22} />
      </mesh>
      <mesh position={[0.66, 0.485, 0.02]} castShadow>
        <cylinderGeometry args={[0.048, 0.048, 0.085, 18]} />
        <meshStandardMaterial color="#C9A46C" roughness={0.24} metalness={0.86} />
      </mesh>

      {/* Lower Shaker Walnut Hinged Doors */}
      <group ref={lowerLeftDoor} position={[-0.805, 0.445, 0.27]}>
        <ShakerWalnutDoor width={0.515} height={0.67} handleSide="right" pbr={pbr} />
      </group>
      <group ref={lowerRightDoor} position={[0.805, 0.445, 0.27]}>
        <ShakerWalnutDoor width={0.515} height={0.67} handleSide="left" pbr={pbr} />
      </group>

      {/* Center Animated Fluted Champagne-Beige Drawers */}
      <group ref={topDrawer} position={[0, 0.61, 0.27]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.51, 0.31, 0.028]} />
          <meshStandardMaterial
            map={pbr.flutedBeigeMap}
            bumpMap={pbr.flutedBeigeBump}
            bumpScale={0.018}
            roughness={0.34}
            metalness={0.04}
          />
        </mesh>
        <mesh position={[0, -0.02, -0.2]} receiveShadow>
          <boxGeometry args={[0.46, 0.2, 0.38]} />
          <meshStandardMaterial map={pbr.walnutMap} color="#BA9B7C" roughness={0.62} />
        </mesh>
        {/* Brushed steel soft-close runner slides */}
        <mesh position={[-0.235, -0.02, -0.2]}>
          <boxGeometry args={[0.012, 0.026, 0.39]} />
          <meshStandardMaterial color="#A8A6A1" roughness={0.26} metalness={0.88} />
        </mesh>
        <mesh position={[0.235, -0.02, -0.2]}>
          <boxGeometry args={[0.012, 0.026, 0.39]} />
          <meshStandardMaterial color="#A8A6A1" roughness={0.26} metalness={0.88} />
        </mesh>
        <mesh position={[0, 0.07, 0.026]} castShadow>
          <boxGeometry args={[0.2, 0.012, 0.018]} />
          <meshStandardMaterial
            color="#C9A46C"
            bumpMap={pbr.brassBump}
            bumpScale={0.002}
            roughness={0.2}
            metalness={0.94}
          />
        </mesh>
      </group>

      <group ref={bottomDrawer} position={[0, 0.265, 0.27]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.51, 0.32, 0.028]} />
          <meshStandardMaterial
            map={pbr.flutedBeigeMap}
            bumpMap={pbr.flutedBeigeBump}
            bumpScale={0.018}
            roughness={0.34}
            metalness={0.04}
          />
        </mesh>
        <mesh position={[0, -0.02, -0.2]} receiveShadow>
          <boxGeometry args={[0.46, 0.22, 0.38]} />
          <meshStandardMaterial map={pbr.walnutMap} color="#BA9B7C" roughness={0.62} />
        </mesh>
        <mesh position={[-0.235, -0.02, -0.2]}>
          <boxGeometry args={[0.012, 0.026, 0.39]} />
          <meshStandardMaterial color="#A8A6A1" roughness={0.26} metalness={0.88} />
        </mesh>
        <mesh position={[0.235, -0.02, -0.2]}>
          <boxGeometry args={[0.012, 0.026, 0.39]} />
          <meshStandardMaterial color="#A8A6A1" roughness={0.26} metalness={0.88} />
        </mesh>
        <mesh position={[0, 0.08, 0.026]} castShadow>
          <boxGeometry args={[0.2, 0.012, 0.018]} />
          <meshStandardMaterial
            color="#C9A46C"
            bumpMap={pbr.brassBump}
            bumpScale={0.002}
            roughness={0.2}
            metalness={0.94}
          />
        </mesh>
      </group>

      {/* Honed Veined Travertine Marble Countertop & Backsplash */}
      <mesh position={[0, 0.818, 0.01]} castShadow receiveShadow>
        <boxGeometry args={[1.76, 0.056, 0.64]} />
        <meshPhysicalMaterial
          map={pbr.travertineMap}
          bumpMap={pbr.travertineBump}
          bumpScale={0.012}
          roughness={0.28}
          clearcoat={0.28}
          clearcoatRoughness={0.3}
          metalness={0.03}
        />
      </mesh>
      <mesh position={[0, 1.32, -0.29]} receiveShadow>
        <boxGeometry args={[1.72, 0.96, 0.032]} />
        <meshPhysicalMaterial
          map={pbr.travertineMap}
          bumpMap={pbr.travertineBump}
          bumpScale={0.01}
          roughness={0.34}
          clearcoat={0.18}
          metalness={0.02}
        />
      </mesh>

      {/* Undermount brushed charcoal sink & brass gooseneck faucet */}
      <mesh position={[0, 0.847, 0.02]}>
        <boxGeometry args={[0.48, 0.008, 0.34]} />
        <meshStandardMaterial color="#252321" roughness={0.28} metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.852, 0.02]}>
        <cylinderGeometry args={[0.028, 0.028, 0.004, 16]} />
        <meshStandardMaterial color="#B9A688" roughness={0.25} metalness={0.9} />
      </mesh>
      <mesh position={[0, 0.97, -0.15]} castShadow>
        <cylinderGeometry args={[0.013, 0.017, 0.25, 16]} />
        <meshStandardMaterial color="#C9A46C" roughness={0.18} metalness={0.94} />
      </mesh>
      <mesh position={[0, 1.095, -0.085]} rotation={[Math.PI / 2, 0, Math.PI]}>
        <torusGeometry args={[0.065, 0.012, 14, 24, Math.PI]} />
        <meshStandardMaterial color="#C9A46C" roughness={0.18} metalness={0.94} />
      </mesh>

      {/* Minimalist ceramic vase & realistic olive-branch leaf sprigs on countertop */}
      <mesh position={[-0.6, 0.92, -0.02]} castShadow>
        <cylinderGeometry args={[0.044, 0.066, 0.16, 24]} />
        <meshStandardMaterial color="#F7F2EA" roughness={0.28} />
      </mesh>
      <mesh position={[-0.6, 1.11, -0.02]} rotation={[0, 0.25, -0.14]}>
        <planeGeometry args={[0.26, 0.28]} />
        <meshStandardMaterial
          map={pbr.oliveBranchMap}
          alphaTest={0.35}
          side={THREE.DoubleSide}
          roughness={0.72}
        />
      </mesh>
      <mesh position={[-0.6, 1.1, -0.02]} rotation={[0, -1.05, 0.12]}>
        <planeGeometry args={[0.24, 0.26]} />
        <meshStandardMaterial
          map={pbr.oliveBranchMap}
          alphaTest={0.35}
          side={THREE.DoubleSide}
          roughness={0.72}
        />
      </mesh>
      {/* Wooden cutting board leaning against backsplash */}
      <mesh position={[0.58, 0.97, -0.23]} rotation={[-0.14, -0.1, 0]} castShadow>
        <boxGeometry args={[0.26, 0.28, 0.022]} />
        <meshStandardMaterial
          map={pbr.walnutMap}
          bumpMap={pbr.walnutBump}
          bumpScale={0.012}
          roughness={0.5}
        />
      </mesh>

      {/* Warm recessed under-cabinet LED wash strip & subtle local point light */}
      <mesh position={[0, 1.29, -0.08]}>
        <boxGeometry args={[1.56, 0.014, 0.025]} />
        <meshStandardMaterial
          color="#FFF2D6"
          emissive="#FFDFA0"
          emissiveIntensity={1.9}
          toneMapped={false}
        />
      </mesh>
      <pointLight position={[0, 1.16, -0.04]} intensity={0.85} color="#FFDDA0" distance={2.2} />

      {/* Overhead Modular Cabinet Carcass */}
      <mesh position={[0, 1.56, -0.1]} castShadow receiveShadow>
        <boxGeometry args={[1.7, 0.52, 0.36]} />
        <meshStandardMaterial color="#38261B" roughness={0.68} />
      </mesh>
      <mesh position={[-0.42, 1.52, -0.07]}>
        <boxGeometry args={[0.78, 0.02, 0.28]} />
        <meshStandardMaterial map={pbr.travertineMap} roughness={0.55} />
      </mesh>
      <mesh position={[0.42, 1.52, -0.07]}>
        <boxGeometry args={[0.78, 0.02, 0.28]} />
        <meshStandardMaterial map={pbr.travertineMap} roughness={0.55} />
      </mesh>
      <mesh position={[-0.45, 1.59, -0.06]} castShadow>
        <cylinderGeometry args={[0.052, 0.044, 0.12, 18]} />
        <meshStandardMaterial color="#F8F3EC" roughness={0.18} />
      </mesh>
      <mesh position={[0.45, 1.59, -0.06]} castShadow>
        <cylinderGeometry args={[0.052, 0.044, 0.12, 18]} />
        <meshStandardMaterial color="#C9A46C" roughness={0.22} metalness={0.88} />
      </mesh>

      {/* Upper Fluted Champagne-Beige Overhead Hinged Doors */}
      <group ref={upperLeftDoor} position={[-0.84, 1.56, 0.095]}>
        <mesh position={[0.415, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.825, 0.51, 0.026]} />
          <meshStandardMaterial
            map={pbr.flutedBeigeMap}
            bumpMap={pbr.flutedBeigeBump}
            bumpScale={0.018}
            roughness={0.34}
            metalness={0.04}
          />
        </mesh>
        <mesh position={[0.74, -0.17, 0.022]} castShadow>
          <boxGeometry args={[0.014, 0.12, 0.02]} />
          <meshStandardMaterial color="#C9A46C" roughness={0.2} metalness={0.94} />
        </mesh>
      </group>
      <group ref={upperRightDoor} position={[0.84, 1.56, 0.095]}>
        <mesh position={[-0.415, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.825, 0.51, 0.026]} />
          <meshStandardMaterial
            map={pbr.flutedBeigeMap}
            bumpMap={pbr.flutedBeigeBump}
            bumpScale={0.018}
            roughness={0.34}
            metalness={0.04}
          />
        </mesh>
        <mesh position={[-0.74, -0.17, 0.022]} castShadow>
          <boxGeometry args={[0.014, 0.12, 0.02]} />
          <meshStandardMaterial color="#C9A46C" roughness={0.2} metalness={0.94} />
        </mesh>
      </group>

      {/* Crown brass trim line above overhead units */}
      <mesh position={[0, 1.83, 0.08]}>
        <boxGeometry args={[1.72, 0.024, 0.036]} />
        <meshStandardMaterial color="#C9A46C" roughness={0.22} metalness={0.92} />
      </mesh>
    </group>
  );
}

/**
 * Photorealistic 3D Walnut & Travertine Table with animated fluted soft-close drawers
 * gliding open & shut while rotating 360°.
 */
function AnimatedTableModel({ pbr }: { pbr: RealisticPBRSet }) {
  const leftDrawer = useRef<THREE.Group>(null);
  const rightDrawer = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const ease = (v: number) => v * v * (3 - 2 * v);
    const waveL = ease(Math.max(0, Math.sin(t * 1.2) * 0.5 + 0.5));
    const waveR = ease(Math.max(0, Math.sin(t * 1.2 - 1.4) * 0.5 + 0.5));

    if (leftDrawer.current) leftDrawer.current.position.z = 0.35 + waveL * 0.28;
    if (rightDrawer.current) rightDrawer.current.position.z = 0.35 + waveR * 0.28;
  });

  return (
    <group position={[0, 0, 0]}>
      {(
        [
          [-0.68, -0.34],
          [0.68, -0.34],
          [-0.68, 0.34],
          [0.68, 0.34],
        ] as const
      ).map(([x, z]) => (
        <group key={`${x}-${z}`} position={[x, 0, z]}>
          <mesh position={[0, 0.41, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.044, 0.028, 0.82, 22]} />
            <meshStandardMaterial
              map={pbr.walnutMap}
              bumpMap={pbr.walnutBump}
              bumpScale={0.015}
              roughness={0.4}
              metalness={0.04}
            />
          </mesh>
          <mesh position={[0, 0.055, 0]} castShadow>
            <cylinderGeometry args={[0.032, 0.029, 0.11, 22]} />
            <meshStandardMaterial
              color="#C9A46C"
              bumpMap={pbr.brassBump}
              bumpScale={0.003}
              roughness={0.2}
              metalness={0.94}
            />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 0.18, 0]} castShadow>
        <boxGeometry args={[1.34, 0.022, 0.024]} />
        <meshStandardMaterial color="#C9A46C" roughness={0.22} metalness={0.92} />
      </mesh>

      <mesh position={[0, 0.72, -0.02]} castShadow receiveShadow>
        <boxGeometry args={[1.48, 0.19, 0.72]} />
        <meshStandardMaterial
          map={pbr.walnutMap}
          bumpMap={pbr.walnutBump}
          bumpScale={0.015}
          roughness={0.44}
        />
      </mesh>

      {/* Left Animated Fluted Drawer */}
      <group ref={leftDrawer} position={[-0.36, 0.72, 0.35]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.66, 0.155, 0.028]} />
          <meshStandardMaterial
            map={pbr.flutedBeigeMap}
            bumpMap={pbr.flutedBeigeBump}
            bumpScale={0.016}
            roughness={0.34}
          />
        </mesh>
        <mesh position={[0, -0.01, -0.21]} receiveShadow>
          <boxGeometry args={[0.61, 0.11, 0.4]} />
          <meshStandardMaterial color="#4B3B2D" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0, 0.026]} castShadow>
          <boxGeometry args={[0.18, 0.012, 0.018]} />
          <meshStandardMaterial color="#C9A46C" roughness={0.2} metalness={0.94} />
        </mesh>
      </group>

      {/* Right Animated Fluted Drawer */}
      <group ref={rightDrawer} position={[0.36, 0.72, 0.35]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.66, 0.155, 0.028]} />
          <meshStandardMaterial
            map={pbr.flutedBeigeMap}
            bumpMap={pbr.flutedBeigeBump}
            bumpScale={0.016}
            roughness={0.34}
          />
        </mesh>
        <mesh position={[0, -0.01, -0.21]} receiveShadow>
          <boxGeometry args={[0.61, 0.11, 0.4]} />
          <meshStandardMaterial color="#4B3B2D" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0, 0.026]} castShadow>
          <boxGeometry args={[0.18, 0.012, 0.018]} />
          <meshStandardMaterial color="#C9A46C" roughness={0.2} metalness={0.94} />
        </mesh>
      </group>

      {/* Honed veined travertine tabletop with satin sheen */}
      <mesh position={[0, 0.856, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.68, 0.068, 0.88]} />
        <meshPhysicalMaterial
          map={pbr.travertineMap}
          bumpMap={pbr.travertineBump}
          bumpScale={0.012}
          roughness={0.26}
          clearcoat={0.3}
          clearcoatRoughness={0.28}
          metalness={0.03}
        />
      </mesh>
      <mesh position={[0, 0.822, 0]}>
        <boxGeometry args={[1.66, 0.012, 0.86]} />
        <meshStandardMaterial color="#C9A46C" roughness={0.22} metalness={0.92} />
      </mesh>

      {/* Brass tray, ceramic vase, olive sprig & linen coffee-table books */}
      <mesh position={[-0.24, 0.9, 0.04]} castShadow>
        <cylinderGeometry args={[0.19, 0.17, 0.018, 32]} />
        <meshStandardMaterial
          color="#C9A46C"
          bumpMap={pbr.brassBump}
          bumpScale={0.002}
          roughness={0.22}
          metalness={0.9}
        />
      </mesh>
      <mesh position={[-0.24, 1.03, 0.04]} castShadow>
        <cylinderGeometry args={[0.052, 0.082, 0.25, 24]} />
        <meshStandardMaterial color="#F8F3EC" roughness={0.24} />
      </mesh>
      <mesh position={[-0.24, 1.25, 0.04]} rotation={[0, 0.2, -0.1]}>
        <planeGeometry args={[0.3, 0.34]} />
        <meshStandardMaterial
          map={pbr.oliveBranchMap}
          alphaTest={0.35}
          side={THREE.DoubleSide}
          roughness={0.72}
        />
      </mesh>
      <mesh position={[-0.24, 1.24, 0.04]} rotation={[0, 1.35, 0.14]}>
        <planeGeometry args={[0.28, 0.3]} />
        <meshStandardMaterial
          map={pbr.oliveBranchMap}
          alphaTest={0.35}
          side={THREE.DoubleSide}
          roughness={0.72}
        />
      </mesh>
      <mesh position={[0.32, 0.91, -0.05]} castShadow>
        <boxGeometry args={[0.34, 0.038, 0.24]} />
        <meshStandardMaterial color="#2F4E37" roughness={0.78} />
      </mesh>
      <mesh position={[0.32, 0.946, -0.05]} rotation={[0, 0.14, 0]} castShadow>
        <boxGeometry args={[0.29, 0.034, 0.21]} />
        <meshStandardMaterial color="#E5D9C7" roughness={0.78} />
      </mesh>
    </group>
  );
}

/**
 * Photorealistic 3D Aluminium-Glass Pivot Door & Backlit CNC Jali panel
 * with real veined travertine jambs, walnut-grain fluted louvers & smooth swing.
 */
function ArchitecturalDoorModel({ pbr }: { pbr: RealisticPBRSet }) {
  const doorLeafRef = useRef<THREE.Group>(null);

  const jaliTexture = useMemo(() => {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#1E140E";
    ctx.fillRect(0, 0, size, size);

    const grad = ctx.createRadialGradient(size / 2, size / 2, 12, size / 2, size / 2, size * 0.6);
    grad.addColorStop(0, "#FFF6E3");
    grad.addColorStop(0.65, "#E8C688");
    grad.addColorStop(1, "#9B6F39");
    ctx.fillStyle = grad;
    ctx.fillRect(10, 10, size - 20, size - 20);

    ctx.strokeStyle = "#3B281B";
    ctx.lineWidth = 7;
    const step = 42;
    for (let y = -step; y <= size + step; y += step) {
      for (let x = -step; x <= size + step; x += step) {
        ctx.beginPath();
        ctx.arc(x, y, step * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, y - step * 0.48);
        ctx.lineTo(x + step * 0.48, y);
        ctx.lineTo(x, y + step * 0.48);
        ctx.lineTo(x - step * 0.48, y);
        ctx.closePath();
        ctx.strokeStyle = "#5A3D26";
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.strokeStyle = "#3B281B";
        ctx.lineWidth = 7;
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      jaliTexture?.dispose();
    };
  }, [jaliTexture]);

  useFrame((state) => {
    if (!doorLeafRef.current) return;
    const swing = 0.22 + (Math.sin(state.clock.elapsedTime * 1.15) * 0.5 + 0.5) * 0.55;
    doorLeafRef.current.rotation.y = swing;
  });

  const frameColor = "#1C1A18";
  const brassColor = "#C9A46C";

  return (
    <group position={[0, 0, 0]}>
      {/* Veined Travertine Architectural Portal Frame */}
      <mesh position={[-0.64, 0.94, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 1.88, 0.14]} />
        <meshStandardMaterial
          map={pbr.travertineMap}
          bumpMap={pbr.travertineBump}
          bumpScale={0.012}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[0.64, 0.94, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 1.88, 0.14]} />
        <meshStandardMaterial
          map={pbr.travertineMap}
          bumpMap={pbr.travertineBump}
          bumpScale={0.012}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[0, 1.83, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.44, 0.12, 0.15]} />
        <meshStandardMaterial
          map={pbr.travertineMap}
          bumpMap={pbr.travertineBump}
          bumpScale={0.012}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.44, 0.06, 0.18]} />
        <meshStandardMaterial
          color={brassColor}
          bumpMap={pbr.brassBump}
          bumpScale={0.003}
          roughness={0.22}
          metalness={0.92}
        />
      </mesh>

      {/* Real Walnut-Grain Fluted PVC Side Louvers */}
      {[-0.48, -0.43, -0.38, 0.38, 0.43, 0.48].map((x) => (
        <mesh key={x} position={[x, 0.92, -0.02]} castShadow receiveShadow>
          <boxGeometry args={[0.034, 1.72, 0.06]} />
          <meshStandardMaterial
            map={pbr.walnutMap}
            bumpMap={pbr.walnutBump}
            bumpScale={0.015}
            roughness={0.42}
          />
        </mesh>
      ))}

      {/* Backlit CNC Geometric Brass Jali Panel */}
      {jaliTexture && (
        <mesh position={[0, 0.94, -0.055]}>
          <planeGeometry args={[0.64, 1.56]} />
          <meshStandardMaterial
            map={jaliTexture}
            emissive="#E8C688"
            emissiveMap={jaliTexture}
            emissiveIntensity={0.58}
            roughness={0.38}
            metalness={0.34}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
      <pointLight position={[0, 0.94, 0.12]} intensity={0.7} color="#FFDCA0" distance={2.0} />

      {/* Hinged Slim Matte-Black Aluminium & Clear Tempered Glass Pivot Door */}
      <group ref={doorLeafRef} position={[-0.31, 0.06, 0.02]}>
        <mesh position={[0.025, 0.855, 0]} castShadow>
          <boxGeometry args={[0.05, 1.71, 0.048]} />
          <meshStandardMaterial color={frameColor} roughness={0.24} metalness={0.88} />
        </mesh>
        <mesh position={[0.595, 0.855, 0]} castShadow>
          <boxGeometry args={[0.05, 1.71, 0.048]} />
          <meshStandardMaterial color={frameColor} roughness={0.24} metalness={0.88} />
        </mesh>
        <mesh position={[0.31, 1.685, 0]} castShadow>
          <boxGeometry args={[0.62, 0.05, 0.048]} />
          <meshStandardMaterial color={frameColor} roughness={0.24} metalness={0.88} />
        </mesh>
        <mesh position={[0.31, 0.025, 0]} castShadow>
          <boxGeometry args={[0.62, 0.05, 0.048]} />
          <meshStandardMaterial color={frameColor} roughness={0.24} metalness={0.88} />
        </mesh>
        <mesh position={[0.31, 0.56, 0]}>
          <boxGeometry args={[0.56, 0.022, 0.036]} />
          <meshStandardMaterial color={brassColor} roughness={0.22} metalness={0.92} />
        </mesh>
        <mesh position={[0.31, 1.15, 0]}>
          <boxGeometry args={[0.56, 0.022, 0.036]} />
          <meshStandardMaterial color={brassColor} roughness={0.22} metalness={0.92} />
        </mesh>
        <mesh position={[0.31, 0.855, 0]}>
          <boxGeometry args={[0.52, 1.61, 0.014]} />
          <meshPhysicalMaterial
            color="#FAF6F0"
            transparent
            opacity={0.22}
            roughness={0.04}
            metalness={0.06}
            reflectivity={0.96}
            clearcoat={1}
            clearcoatRoughness={0.04}
            envMapIntensity={1.65}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[0.525, 0.88, 0.045]} castShadow>
          <cylinderGeometry args={[0.011, 0.011, 0.54, 18]} />
          <meshStandardMaterial
            color={brassColor}
            bumpMap={pbr.brassBump}
            bumpScale={0.002}
            roughness={0.2}
            metalness={0.94}
          />
        </mesh>
        <mesh position={[0.525, 0.88, -0.045]} castShadow>
          <cylinderGeometry args={[0.011, 0.011, 0.54, 18]} />
          <meshStandardMaterial
            color={brassColor}
            bumpMap={pbr.brassBump}
            bumpScale={0.002}
            roughness={0.2}
            metalness={0.94}
          />
        </mesh>
      </group>
    </group>
  );
}

/** Normalized GLTF piece grounded precisely at y = 0 inside the rotating studio plinth. */
function NormalizedGLTF({
  url,
  maxDim,
  rotationY = 0,
}: {
  url: string;
  maxDim: number;
  rotationY?: number;
}) {
  const gltf = useGLTF(url);

  const normalized = useMemo(() => {
    const clone = gltf.scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const dominant = Math.max(size.x, size.y, size.z, 0.001);
    const scale = maxDim / dominant;

    clone.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      child.castShadow = true;
      child.receiveShadow = true;
    });

    return {
      scene: clone,
      scale,
      offset: [-center.x * scale, -box.min.y * scale, -center.z * scale] as [
        number,
        number,
        number,
      ],
    };
  }, [gltf.scene, maxDim]);

  return (
    <group rotation={[0, rotationY, 0]}>
      <primitive object={normalized.scene} scale={normalized.scale} position={normalized.offset} />
    </group>
  );
}

/** Honed Travertine & Walnut Architectural Plinth + Smooth 360° Studio Turntable */
function ShowcaseStage({
  activeItem,
  paused,
  dragSpinRef,
  onRotationComplete,
}: {
  activeItem: CarouselItem;
  paused: boolean;
  dragSpinRef: React.RefObject<number>;
  onRotationComplete: () => void;
}) {
  const pbr = useMemo(() => getRealisticPBRTextures(), []);
  const spinGroupRef = useRef<THREE.Group>(null);
  const scaleGroupRef = useRef<THREE.Group>(null);
  const spinAccumRef = useRef(0);
  const enterScaleRef = useRef(0.76);
  const lastIdRef = useRef(activeItem.id);

  useEffect(() => {
    if (lastIdRef.current !== activeItem.id) {
      lastIdRef.current = activeItem.id;
      enterScaleRef.current = 0.72;
      spinAccumRef.current = 0;
    }
  }, [activeItem.id]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const group = spinGroupRef.current;
    const scaleGroup = scaleGroupRef.current;
    if (!group || !scaleGroup) return;

    enterScaleRef.current += (1 - enterScaleRef.current) * Math.min(1, dt * 6.5);
    const s = enterScaleRef.current;
    scaleGroup.scale.set(s, s, s);
    scaleGroup.position.y = 0.14 - (1 - s) * 0.16;

    const extraSpin = dragSpinRef.current;
    if (Math.abs(extraSpin) > 0.0001) {
      group.rotation.y += extraSpin;
      dragSpinRef.current = extraSpin * Math.pow(0.08, dt);
    }

    if (!paused) {
      const step = ((Math.PI * 2) / ROTATION_DURATION_SEC) * dt;
      group.rotation.y += step;
      spinAccumRef.current += step;
      if (spinAccumRef.current >= Math.PI * 2) {
        spinAccumRef.current = 0;
        onRotationComplete();
      }
    }
  });

  return (
    <>
      <color attach="background" args={["#EFE8DE"]} />
      <fog attach="fog" args={["#EFE8DE", 9, 18]} />

      {/* Soft sunlit studio cyclorama backdrop */}
      <mesh position={[0, 1.4, -5.2]} scale={[12, 10, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={pbr.backdropMap} toneMapped={false} />
      </mesh>

      {/* Architectural photography lighting rig */}
      <hemisphereLight args={["#FFFDF9", "#C5B49B", 1.2]} />
      <directionalLight
        position={[3.8, 5.4, 4.2]}
        intensity={2.1}
        color="#FFF4E3"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-3.4, 3.0, -2.2]} intensity={0.75} color="#D8E4F0" />
      <pointLight position={[0.4, 2.3, -2.2]} intensity={1.25} color="#C9A46C" distance={6.5} />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 6, 1]}
          color="#FFF7EB"
        />
        <Lightformer
          form="circle"
          intensity={2.0}
          position={[4, 2.5, 3]}
          scale={3}
          color="#F3DFB8"
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          position={[-4, 2, -2]}
          scale={[5, 4, 1]}
          color="#DCE6F0"
        />
      </Environment>

      <group ref={spinGroupRef} position={[0, -0.78, 0]}>
        {/* Walnut wood-grain base plinth */}
        <mesh position={[0, 0.035, 0]} receiveShadow>
          <cylinderGeometry args={[1.38, 1.44, 0.07, 64]} />
          <meshStandardMaterial
            map={pbr.walnutMap}
            bumpMap={pbr.walnutBump}
            bumpScale={0.01}
            roughness={0.48}
            metalness={0.06}
          />
        </mesh>
        {/* Brushed champagne-gold brass trim ring */}
        <mesh position={[0, 0.072, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.375, 0.012, 16, 80]} />
          <meshStandardMaterial
            color="#C9A46C"
            bumpMap={pbr.brassBump}
            bumpScale={0.002}
            roughness={0.2}
            metalness={0.94}
          />
        </mesh>
        {/* Veined honed travertine stone turntable slab */}
        <mesh position={[0, 0.105, 0]} receiveShadow>
          <cylinderGeometry args={[1.34, 1.37, 0.07, 64]} />
          <meshPhysicalMaterial
            map={pbr.travertineMap}
            bumpMap={pbr.travertineBump}
            bumpScale={0.012}
            roughness={0.34}
            clearcoat={0.22}
            clearcoatRoughness={0.34}
            metalness={0.03}
          />
        </mesh>

        <group ref={scaleGroupRef} position={[0, 0.14, 0]}>
          <Suspense fallback={null}>
            {activeItem.kind === "gltf" ? (
              <NormalizedGLTF
                url={activeItem.url}
                maxDim={activeItem.maxDim}
                rotationY={activeItem.rotationY ?? 0}
              />
            ) : activeItem.kind === "kitchen" ? (
              <ModularKitchenModel pbr={pbr} />
            ) : activeItem.kind === "table" ? (
              <AnimatedTableModel pbr={pbr} />
            ) : (
              <ArchitecturalDoorModel pbr={pbr} />
            )}
          </Suspense>
        </group>
      </group>

      <ContactShadows
        key={activeItem.id}
        position={[0, -0.635, 0]}
        opacity={0.48}
        scale={4.8}
        blur={2.2}
        far={2.6}
        resolution={256}
        frames={1}
        color="#2B1C14"
      />
    </>
  );
}

/**
 * Interactive 10-piece 360° 3D Furniture Turntable for Homepage & About Page.
 * Features cached PBR textures (walnut, veined travertine, fluted champagne PVC, brass).
 */
export default function AboutFurniture3DCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragSpinRef = useRef(0);
  const draggingRef = useRef<{ active: boolean; lastX: number }>({ active: false, lastX: 0 });
  const reduceMotion = useReducedMotion();
  const initialPreset = useMemo(() => QUALITY_PRESETS[detectInitialQuality()], []);

  const [hasEntered, setHasEntered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [webglOk, setWebglOk] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setWebglOk(checkWebGLSupport());
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    const onVis = () => setTabVisible(document.visibilityState === "visible");
    onVis();
    document.addEventListener("visibilitychange", onVis);

    if (!node || typeof IntersectionObserver === "undefined") {
      setHasEntered(true);
      setIsVisible(true);
      return () => document.removeEventListener("visibilitychange", onVis);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) setHasEntered(true);
      },
      { rootMargin: "260px 0px" },
    );
    observer.observe(node);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!hasEntered || !webglOk) return;
    const nextItem = SHOWCASE_ITEMS[(activeIndex + 1) % SHOWCASE_ITEMS.length];
    if (nextItem?.kind === "gltf") {
      useGLTF.preload(nextItem.url);
    }
  }, [activeIndex, hasEntered, webglOk]);

  const handleNext = useCallback(() => {
    dragSpinRef.current = 0;
    setActiveIndex((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
  }, []);

  const handlePrev = useCallback(() => {
    dragSpinRef.current = 0;
    setActiveIndex((prev) => (prev - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length);
  }, []);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = { active: true, lastX: e.clientX };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.lastX;
    draggingRef.current.lastX = e.clientX;
    dragSpinRef.current = dx * 0.011;
  };
  const handlePointerUp = () => {
    draggingRef.current.active = false;
  };

  const activeItem = SHOWCASE_ITEMS[activeIndex] ?? SHOWCASE_ITEMS[0]!;
  const showCanvas = hasEntered && webglOk && !reduceMotion;
  const loopActive = showCanvas && isVisible && tabVisible;

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onPointerDown={showCanvas ? handlePointerDown : undefined}
      onPointerMove={showCanvas ? handlePointerMove : undefined}
      onPointerUp={showCanvas ? handlePointerUp : undefined}
      onPointerCancel={showCanvas ? handlePointerUp : undefined}
      className="relative aspect-[4/5] w-full cursor-grab overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_80%_75%_at_50%_40%,#FAF6F0_0%,#EDE4DB_68%,#DFD2C0_100%)] select-none active:cursor-grabbing"
    >
      <img
        src="/images/about-showroom-luxury.webp"
        alt="MAHADEV P.V.C. FURNITURE luxury modular kitchen, aluminium partition, and CNC jali showroom"
        loading="lazy"
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          showCanvas && ready ? "opacity-0" : "opacity-100"
        }`}
      />

      {showCanvas && (
        <CanvasErrorBoundary onError={() => setWebglOk(false)}>
          <div className="absolute inset-0">
            <Canvas
              frameloop={loopActive ? "always" : "never"}
              shadows={initialPreset.shadows}
              dpr={[1, initialPreset.maxDpr]}
              camera={{ position: [0, 0.72, 4.15], fov: 35, near: 0.1, far: 40 }}
              gl={{
                antialias: initialPreset.antialias,
                powerPreference: "high-performance",
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.04,
              }}
              onCreated={({ gl }) => {
                setReady(true);
                const canvas = gl.domElement;
                canvas.addEventListener("webglcontextlost", (ev) => {
                  ev.preventDefault();
                  setWebglOk(false);
                });
              }}
            >
              <ShowcaseStage
                activeItem={activeItem}
                paused={hovered}
                dragSpinRef={dragSpinRef}
                onRotationComplete={handleNext}
              />
            </Canvas>
          </div>
        </CanvasErrorBoundary>
      )}

      <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A46C]/45 bg-[#FCF9F4]/88 px-3 py-1 font-nav text-[10px] font-semibold tracking-[0.2em] text-[#2B1C14] uppercase shadow-xs backdrop-blur-md">
          <Rotate3d className="h-3.5 w-3.5 text-[#96734A]" />
          <span>3D Showroom · {activeItem.num} / 10</span>
        </span>
        {showCanvas && (
          <span className="hidden rounded-full border border-[#2B1C14]/10 bg-[#FCF9F4]/78 px-2.5 py-1 font-nav text-[9px] font-semibold tracking-[0.18em] text-[#6B5A49] uppercase backdrop-blur-md sm:inline-flex">
            {hovered ? "Paused" : "Drag 360°"}
          </span>
        )}
      </div>

      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute inset-x-3.5 bottom-3.5 z-10 rounded-2xl border border-[#C9A46C]/40 bg-[#FCF9F4]/88 p-3.5 shadow-[0_16px_38px_-14px_rgba(43,28,20,0.22)] backdrop-blur-xl sm:inset-x-4 sm:bottom-4 sm:p-4"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-nav text-[10px] font-semibold tracking-[0.22em] text-[#2F4E37] uppercase">
                  {activeItem.category}
                </p>
                <p className="mt-0.5 truncate font-display text-lg leading-tight text-[#2B1C14] sm:text-xl">
                  {activeItem.title}
                </p>
                <p className="mt-0.5 truncate font-sans text-[11px] text-[#6B5A49]">
                  {activeItem.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous 3D furniture"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C9A46C]/45 bg-[#FFFFFF] text-[#2B1C14] transition-all duration-300 hover:border-[#2F4E37] hover:bg-[#2F4E37] hover:text-[#FFFFFF]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next 3D furniture"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C9A46C]/45 bg-[#FFFFFF] text-[#2B1C14] transition-all duration-300 hover:border-[#2F4E37] hover:bg-[#2F4E37] hover:text-[#FFFFFF]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          className="mt-3 flex items-center gap-1.5"
          role="tablist"
          aria-label="Select 3D furniture model"
        >
          {SHOWCASE_ITEMS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${item.num} ${item.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-[3px] flex-1 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-[#2F4E37] via-[#C9A46C] to-[#A94B25]"
                    : "bg-[#2B1C14]/15 hover:bg-[#C9A46C]/65"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
