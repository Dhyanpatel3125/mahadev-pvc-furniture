import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { QUALITY_PRESETS, type QualityTier } from "./webglQuality";

export interface SplashStage3DProps {
  /** Shared mutable normalized master timeline progress (0 to 1). */
  progressRef: React.MutableRefObject<number>;
  quality: QualityTier;
  isMobileViewport: boolean;
  onReady?: () => void;
}

const BRANDING_LOGO_TEXTURE_PATH = "/images/logo.png";

/** Smooth Hermite interpolation between 0 and 1. */
function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/** Smooth cubic ease-out. */
function easeOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3);
}

/**
 * Generates subtle brushed-gold brand stripe & dark chocolate studio floor sheen
 * cleanly in-memory without heavy external textures.
 */
function useStudioTextures() {
  return useMemo(() => {
    const loader = new THREE.TextureLoader();
    const logoTex = loader.load(BRANDING_LOGO_TEXTURE_PATH);
    logoTex.colorSpace = THREE.SRGBColorSpace;
    logoTex.anisotropy = 4;

    return { logoTex };
  }, []);
}

/**
 * Six procedural architectural luxury furniture pieces (no sofa sets)
 * rolling cleanly along the loading ramp into the truck bay.
 */
function FurnitureItemModel({ index, darkMetalMat }: { index: number; darkMetalMat: THREE.Material }) {
  const mats = useMemo(() => {
    const walnut = new THREE.MeshStandardMaterial({
      color: "#4B2E1B",
      roughness: 0.42,
      metalness: 0.08,
    });
    const cream = new THREE.MeshStandardMaterial({
      color: "#F2E9DB",
      roughness: 0.62,
      metalness: 0.04,
    });
    const gold = new THREE.MeshStandardMaterial({
      color: "#D4AF37",
      roughness: 0.28,
      metalness: 0.82,
    });
    const beigeStone = new THREE.MeshStandardMaterial({
      color: "#DFD5C5",
      roughness: 0.35,
      metalness: 0.1,
    });
    const tanLeather = new THREE.MeshStandardMaterial({
      color: "#8D5E3C",
      roughness: 0.55,
      metalness: 0.06,
    });
    return { walnut, cream, gold, beigeStone, tanLeather };
  }, []);

  switch (index) {
    case 0:
      // 1. PVC Wardrobe (double tall fluted cream + walnut frame + brass handles)
      return (
        <group>
          <mesh position={[0, 0.56, 0]} castShadow material={mats.walnut}>
            <boxGeometry args={[0.72, 1.12, 0.42]} />
          </mesh>
          <mesh position={[-0.17, 0.56, 0.215]} material={mats.cream}>
            <boxGeometry args={[0.32, 1.04, 0.025]} />
          </mesh>
          <mesh position={[0.17, 0.56, 0.215]} material={mats.cream}>
            <boxGeometry args={[0.32, 1.04, 0.025]} />
          </mesh>
          <mesh position={[-0.04, 0.58, 0.235]} material={mats.gold}>
            <boxGeometry args={[0.02, 0.28, 0.02]} />
          </mesh>
          <mesh position={[0.04, 0.58, 0.235]} material={mats.gold}>
            <boxGeometry args={[0.02, 0.28, 0.02]} />
          </mesh>
        </group>
      );

    case 1:
      // 2. Modern Bed (walnut platform base, sculpted cream headboard & crisp ivory mattress)
      return (
        <group>
          <mesh position={[0, 0.14, 0]} castShadow material={mats.walnut}>
            <boxGeometry args={[0.88, 0.14, 0.96]} />
          </mesh>
          <mesh position={[0, 0.26, 0.03]} castShadow material={mats.cream}>
            <boxGeometry args={[0.8, 0.14, 0.84]} />
          </mesh>
          <mesh position={[0, 0.44, -0.43]} castShadow material={mats.walnut}>
            <boxGeometry args={[0.92, 0.58, 0.08]} />
          </mesh>
          <mesh position={[0, 0.45, -0.38]} material={mats.cream}>
            <boxGeometry args={[0.78, 0.42, 0.03]} />
          </mesh>
          <mesh position={[-0.2, 0.36, -0.25]} material={mats.beigeStone}>
            <boxGeometry args={[0.26, 0.07, 0.16]} />
          </mesh>
          <mesh position={[0.2, 0.36, -0.25]} material={mats.beigeStone}>
            <boxGeometry args={[0.26, 0.07, 0.16]} />
          </mesh>
        </group>
      );

    case 2:
      // 3. Dining Table & Chairs
      return (
        <group>
          <mesh position={[0, 0.44, 0]} castShadow material={mats.walnut}>
            <boxGeometry args={[0.9, 0.06, 0.56]} />
          </mesh>
          <mesh position={[-0.35, 0.22, -0.18]} material={mats.walnut}>
            <boxGeometry args={[0.05, 0.44, 0.05]} />
          </mesh>
          <mesh position={[0.35, 0.22, -0.18]} material={mats.walnut}>
            <boxGeometry args={[0.05, 0.44, 0.05]} />
          </mesh>
          <mesh position={[-0.35, 0.22, 0.18]} material={mats.walnut}>
            <boxGeometry args={[0.05, 0.44, 0.05]} />
          </mesh>
          <mesh position={[0.35, 0.22, 0.18]} material={mats.walnut}>
            <boxGeometry args={[0.05, 0.44, 0.05]} />
          </mesh>
          {/* Side Chairs */}
          {[-0.48, 0.48].map((xPos, idx) => (
            <group key={idx} position={[xPos, 0, 0]} rotation={[0, idx === 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
              <mesh position={[0, 0.26, 0]} material={mats.cream}>
                <boxGeometry args={[0.24, 0.05, 0.24]} />
              </mesh>
              <mesh position={[0, 0.44, -0.1]} material={mats.walnut}>
                <boxGeometry args={[0.24, 0.34, 0.04]} />
              </mesh>
              <mesh position={[0, 0.13, 0]} material={mats.walnut}>
                <boxGeometry args={[0.2, 0.26, 0.2]} />
              </mesh>
            </group>
          ))}
        </group>
      );

    case 3:
      // 4. Modular Kitchen Cabinets (lower walnut cabinets + veined stone top + cream wall cabinets)
      return (
        <group>
          <mesh position={[0, 0.26, 0]} castShadow material={mats.walnut}>
            <boxGeometry args={[0.92, 0.5, 0.44]} />
          </mesh>
          <mesh position={[0, 0.53, 0]} castShadow material={mats.beigeStone}>
            <boxGeometry args={[0.96, 0.05, 0.48]} />
          </mesh>
          <mesh position={[0, 0.92, -0.1]} castShadow material={mats.cream}>
            <boxGeometry args={[0.9, 0.36, 0.26]} />
          </mesh>
          <mesh position={[0, 0.73, -0.08]} material={mats.gold}>
            <boxGeometry args={[0.84, 0.02, 0.02]} />
          </mesh>
        </group>
      );

    case 4:
      // 5. Office Desk & Chair
      return (
        <group>
          <mesh position={[0, 0.44, 0]} castShadow material={mats.walnut}>
            <boxGeometry args={[0.94, 0.06, 0.48]} />
          </mesh>
          <mesh position={[-0.4, 0.22, 0]} material={mats.walnut}>
            <boxGeometry args={[0.08, 0.44, 0.44]} />
          </mesh>
          <mesh position={[0.36, 0.22, 0]} material={mats.walnut}>
            <boxGeometry args={[0.2, 0.44, 0.44]} />
          </mesh>
          <group position={[0, 0, 0.3]}>
            <mesh position={[0, 0.27, 0]} material={mats.tanLeather}>
              <boxGeometry args={[0.28, 0.06, 0.28]} />
            </mesh>
            <mesh position={[0, 0.48, 0.12]} material={mats.tanLeather}>
              <boxGeometry args={[0.26, 0.38, 0.05]} />
            </mesh>
            <mesh position={[0, 0.13, 0]} material={darkMetalMat}>
              <cylinderGeometry args={[0.03, 0.14, 0.26, 12]} />
            </mesh>
          </group>
        </group>
      );

    default:
      // 6. Home Interior Furniture (fluted credenza console + arched gold frame mirror)
      return (
        <group>
          <mesh position={[0, 0.28, 0]} castShadow material={mats.walnut}>
            <boxGeometry args={[0.88, 0.44, 0.34]} />
          </mesh>
          <mesh position={[-0.2, 0.28, 0.175]} material={mats.cream}>
            <boxGeometry args={[0.4, 0.36, 0.02]} />
          </mesh>
          <mesh position={[0.2, 0.28, 0.175]} material={mats.cream}>
            <boxGeometry args={[0.4, 0.36, 0.02]} />
          </mesh>
          <mesh position={[0, 0.84, -0.04]} castShadow material={mats.gold}>
            <cylinderGeometry args={[0.24, 0.24, 0.04, 24]} />
          </mesh>
          <mesh position={[0, 0.84, -0.015]} rotation={[Math.PI / 2, 0, 0]} material={mats.beigeStone}>
            <cylinderGeometry args={[0.21, 0.21, 0.02, 24]} />
          </mesh>
        </group>
      );
  }
}

function DeliveryChoreography({
  progressRef,
  quality,
  isMobileViewport,
  onReady,
}: SplashStage3DProps) {
  const { camera } = useThree();
  const { logoTex } = useStudioTextures();
  const truckGroupRef = useRef<THREE.Group>(null);
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const rampGroupRef = useRef<THREE.Group>(null);
  const itemRefs = useRef<(THREE.Group | null)[]>([]);
  const wheelRefs = useRef<(THREE.Mesh | null)[]>([]);
  const headlightLeftRef = useRef<THREE.Mesh>(null);
  const headlightRightRef = useRef<THREE.Mesh>(null);
  const readyFiredRef = useRef(false);
  const prevTruckXRef = useRef(10.5);

  const preset = QUALITY_PRESETS[quality];

  const materials = useMemo(() => {
    const cabMat = new THREE.MeshStandardMaterial({
      color: "#22130B",
      roughness: 0.28,
      metalness: 0.45,
    });
    const cargoMat = new THREE.MeshStandardMaterial({
      color: "#2D180E",
      roughness: 0.36,
      metalness: 0.3,
    });
    const cargoInteriorMat = new THREE.MeshStandardMaterial({
      color: "#1B0F08",
      roughness: 0.72,
      metalness: 0.05,
    });
    const trimGoldMat = new THREE.MeshStandardMaterial({
      color: "#D4AF37",
      roughness: 0.26,
      metalness: 0.85,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: "#E8E2D8",
      roughness: 0.2,
      metalness: 0.9,
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: "#14181F",
      roughness: 0.08,
      metalness: 0.75,
    });
    const rubberMat = new THREE.MeshStandardMaterial({
      color: "#181615",
      roughness: 0.88,
      metalness: 0.05,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: "#1F1B18",
      roughness: 0.45,
      metalness: 0.65,
    });
    const logoPlateMat = new THREE.MeshStandardMaterial({
      map: logoTex,
      roughness: 0.32,
      metalness: 0.15,
    });
    const trackMat = new THREE.MeshStandardMaterial({
      color: "#3A2214",
      roughness: 0.4,
      metalness: 0.45,
    });
    const headlampMat = new THREE.MeshStandardMaterial({
      color: "#FFF6D6",
      emissive: "#FFD670",
      emissiveIntensity: 2.0,
      roughness: 0.2,
    });
    const shadowFloorMat = new THREE.MeshStandardMaterial({
      color: "#190C05",
      roughness: 0.38,
      metalness: 0.25,
    });

    return {
      cabMat,
      cargoMat,
      cargoInteriorMat,
      trimGoldMat,
      chromeMat,
      glassMat,
      rubberMat,
      darkMetalMat,
      logoPlateMat,
      trackMat,
      headlampMat,
      shadowFloorMat,
    };
  }, [logoTex]);

  useEffect(() => {
    if (!readyFiredRef.current) {
      readyFiredRef.current = true;
      onReady?.();
    }
  }, [onReady]);

  // Predefined wheel coordinates (front steer & tandem rear axles)
  const wheelPositions: readonly [number, number, number][] = useMemo(
    () => [
      [1.75, 0.42, 0.92],
      [1.75, 0.42, -0.92],
      [-0.85, 0.42, 0.92],
      [-0.85, 0.42, -0.92],
      [-1.78, 0.42, 0.92],
      [-1.78, 0.42, -0.92],
    ],
    [],
  );

  useFrame(() => {
    const p = progressRef.current;

    // Normalized timeline across 5 cinematic scenes (0..1 over ~6.0s):
    // 0.00 - 0.18: Scene 1 (Logo focus; truck just starting approach from far right)
    // 0.18 - 0.38: Scene 2 (Truck enters smoothly from right and settles near center-right)
    // 0.36 - 0.44: Doors swing open & hydraulic loading platform lowers cleanly
    // 0.42 - 0.80: Scene 3 (6 furniture items glide along conveyor ramp into truck bay)
    // 0.80 - 0.86: Doors swing closed & loading platform stows cleanly
    // 0.86 - 1.00: Scene 5 (Truck accelerates smoothly out left + golden flare)

    const arrivalT = easeOutCubic(smoothstep(0.14, 0.37, p));
    const exitT = smoothstep(0.86, 1.0, p);
    const exitEase = exitT * exitT * (2.2 - 1.2 * exitT);

    // Truck rests at x = 1.0 during loading so left-side rear bay + ramp center nicely
    const truckX = 11.2 - arrivalT * 10.2 - exitEase * 14.0;

    if (truckGroupRef.current) {
      truckGroupRef.current.position.x = truckX;
    }

    // Spin tires proportionally to horizontal travel distance
    const deltaX = truckX - prevTruckXRef.current;
    prevTruckXRef.current = truckX;
    const wheelSpinDelta = -deltaX / 0.42;
    for (const wheel of wheelRefs.current) {
      if (wheel) {
        wheel.rotation.y += wheelSpinDelta;
      }
    }

    // Open rear doors cleanly between p=0.35..0.43, close between p=0.80..0.85
    const doorOpen = smoothstep(0.35, 0.43, p) * (1 - smoothstep(0.80, 0.85, p));
    const doorAngle = doorOpen * (Math.PI * 0.62);
    if (leftDoorRef.current) leftDoorRef.current.rotation.y = doorAngle;
    if (rightDoorRef.current) rightDoorRef.current.rotation.y = -doorAngle;

    // Hydraulic ramp / conveyor extension
    const rampActive = smoothstep(0.37, 0.44, p) * (1 - smoothstep(0.79, 0.84, p));
    if (rampGroupRef.current) {
      rampGroupRef.current.scale.x = 0.01 + rampActive * 0.99;
      rampGroupRef.current.position.y = 0.54 - rampActive * 0.16;
      rampGroupRef.current.visible = rampActive > 0.02;
    }

    // Animate 6 furniture pieces entering the truck along the loading platform
    // Loading window: 0.41 -> 0.79 (~0.38 total across 6 pieces)
    const loadStart = 0.41;
    const itemWindow = 0.11;
    const stagger = 0.055;

    for (let i = 0; i < 6; i++) {
      const itemGroup = itemRefs.current[i];
      if (!itemGroup) continue;
      const t0 = loadStart + i * stagger;
      const itemT = smoothstep(t0, t0 + itemWindow, p);

      // Visible once queued cleanly after arrival, tucked inside truck before departure
      const showItem = p > t0 - 0.03 && p < 0.835;
      itemGroup.visible = showItem;

      if (showItem) {
        const glide = easeOutCubic(itemT);
        // Glides from rear conveyor deck (x = -4.2) directly into cargo bay (x = 0.45)
        itemGroup.position.x = truckX - 4.5 + glide * 4.45;
        itemGroup.position.y = 0.36 + Math.sin(glide * Math.PI) * 0.05;
        itemGroup.position.z = (i % 2 === 0 ? -0.18 : 0.18) * (1 - glide * 0.3);
        const popScale = smoothstep(t0 - 0.02, t0 + 0.025, p) * (1 - smoothstep(0.81, 0.835, p));
        itemGroup.scale.setScalar(0.82 * Math.max(0.001, popScale));
      }
    }

    // Headlight glow intensifies on arrival and final departure
    if (headlampFlareAllowed(materials.headlampMat)) {
      materials.headlampMat.emissiveIntensity = 1.6 + exitT * 2.4;
    }

    // Responsive cinematic camera choreography
    const camPull = isMobileViewport ? 1.38 : 1.0;
    const targetCamX = (-0.6 + (1 - arrivalT) * 2.4 - exitEase * 1.4) * (isMobileViewport ? 0.85 : 1);
    const targetCamY = (2.15 + smoothstep(0.35, 0.65, p) * 0.35) * (isMobileViewport ? 1.08 : 1);
    const targetCamZ = (7.2 - smoothstep(0.32, 0.72, p) * 0.85) * camPull;

    camera.position.x += (targetCamX - camera.position.x) * 0.08;
    camera.position.y += (targetCamY - camera.position.y) * 0.08;
    camera.position.z += (targetCamZ - camera.position.z) * 0.08;

    const lookX = truckX * 0.18 - 0.6;
    camera.lookAt(lookX, 1.05, 0);
  });

  function headlampFlareAllowed(mat: THREE.MeshStandardMaterial | undefined): mat is THREE.MeshStandardMaterial {
    return Boolean(mat);
  }

  return (
    <>
      <color attach="background" args={["#1A0D06"]} />
      <fog attach="fog" args={["#1A0D06", 12, 28]} />

      {/* Warm luxury golden showroom lighting */}
      <ambientLight intensity={0.65} color="#FFEAD0" />
      <hemisphereLight args={["#FFE4B8", "#2B1609", 0.55]} />
      <directionalLight
        position={[6, 8, 7]}
        intensity={2.1}
        color="#FFE2AE"
        castShadow={preset.shadows}
        shadow-mapSize={[preset.shadowMapSize, preset.shadowMapSize]}
      />
      <spotLight
        position={[-4, 5.5, 4]}
        angle={0.55}
        penumbra={0.8}
        intensity={1.4}
        color="#E6BA67"
      />
      <pointLight position={[0, 2.2, 2.6]} intensity={1.1} distance={9} color="#FFD98E" />

      {/* Architectural Dark Chocolate Reflective Floor & Golden Runway Trim */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow={preset.shadows} material={materials.shadowFloorMat}>
        <planeGeometry args={[50, 28]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 1.55]} material={materials.trimGoldMat}>
        <planeGeometry args={[32, 0.035]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -1.55]} material={materials.trimGoldMat}>
        <planeGeometry args={[32, 0.035]} />
      </mesh>

      {/* Subtle architectural warm backdrop arch/plinth for luxury depth */}
      <mesh position={[0, 3.4, -5.5]} material={materials.cargoInteriorMat}>
        <planeGeometry args={[40, 8]} />
      </mesh>

      {/* ===================== LUXURY FURNITURE DELIVERY TRUCK ===================== */}
      <group ref={truckGroupRef} position={[11.2, 0, 0]}>
        {/* Chassis Frame */}
        <mesh position={[0.1, 0.48, 0]} castShadow={preset.shadows} material={materials.darkMetalMat}>
          <boxGeometry args={[5.4, 0.16, 1.72]} />
        </mesh>

        {/* --- Modern Aerodynamic Cab (Right side: +X facing) --- */}
        <group position={[1.85, 0, 0]}>
          {/* Main cab body */}
          <mesh position={[0, 1.18, 0]} castShadow={preset.shadows} material={materials.cabMat}>
            <boxGeometry args={[1.55, 1.32, 1.92]} />
          </mesh>
          {/* Sloped upper nose */}
          <mesh position={[0.72, 0.92, 0]} castShadow={preset.shadows} material={materials.cabMat}>
            <boxGeometry args={[0.38, 0.78, 1.88]} />
          </mesh>
          {/* Windshield glass */}
          <mesh position={[0.78, 1.44, 0]} rotation={[0, 0, -0.22]} material={materials.glassMat}>
            <boxGeometry args={[0.06, 0.56, 1.74]} />
          </mesh>
          {/* Side windows */}
          <mesh position={[0.1, 1.46, 0.965]} material={materials.glassMat}>
            <boxGeometry args={[0.92, 0.48, 0.02]} />
          </mesh>
          <mesh position={[0.1, 1.46, -0.965]} material={materials.glassMat}>
            <boxGeometry args={[0.92, 0.48, 0.02]} />
          </mesh>
          {/* Champagne Gold Grille Trim & Bumper */}
          <mesh position={[0.92, 0.88, 0]} material={materials.trimGoldMat}>
            <boxGeometry args={[0.04, 0.42, 1.15]} />
          </mesh>
          <mesh position={[0.9, 0.55, 0]} material={materials.chromeMat}>
            <boxGeometry args={[0.1, 0.18, 1.92]} />
          </mesh>
          {/* Warm LED Headlights */}
          <mesh ref={headlightLeftRef} position={[0.92, 0.72, 0.68]} material={materials.headlampMat}>
            <boxGeometry args={[0.05, 0.14, 0.24]} />
          </mesh>
          <mesh ref={headlightRightRef} position={[0.92, 0.72, -0.68]} material={materials.headlampMat}>
            <boxGeometry args={[0.05, 0.14, 0.24]} />
          </mesh>
        </group>

        {/* --- Insulated Luxury Cargo Box (x: -2.4 to +1.05, length 3.45m) --- */}
        <group position={[-0.68, 0, 0]}>
          {/* Cargo Floor */}
          <mesh position={[0, 0.62, 0]} receiveShadow={preset.shadows} material={materials.darkMetalMat}>
            <boxGeometry args={[3.45, 0.08, 2.02]} />
          </mesh>
          {/* Cargo Roof */}
          <mesh position={[0, 2.48, 0]} castShadow={preset.shadows} material={materials.cargoMat}>
            <boxGeometry args={[3.45, 0.08, 2.04]} />
          </mesh>
          {/* Front Bulkhead */}
          <mesh position={[1.69, 1.55, 0]} castShadow={preset.shadows} material={materials.cargoMat}>
            <boxGeometry args={[0.08, 1.82, 2.02]} />
          </mesh>
          {/* Left Side Wall (Camera-facing +Z) */}
          <mesh position={[0, 1.55, 0.98]} castShadow={preset.shadows} material={materials.cargoMat}>
            <boxGeometry args={[3.45, 1.82, 0.07]} />
          </mesh>
          {/* Right Side Wall (-Z) */}
          <mesh position={[0, 1.55, -0.98]} castShadow={preset.shadows} material={materials.cargoMat}>
            <boxGeometry args={[3.45, 1.82, 0.07]} />
          </mesh>
          {/* Subtle Warm Golden Interior Glow inside bay */}
          <pointLight position={[0, 2.25, 0]} intensity={1.8} distance={4.5} color="#FFD77A" />
          {/* Champagne Gold Horizontal Moulding Strip */}
          <mesh position={[0, 0.72, 1.02]} material={materials.trimGoldMat}>
            <boxGeometry args={[3.45, 0.045, 0.02]} />
          </mesh>
          <mesh position={[0, 2.38, 1.02]} material={materials.trimGoldMat}>
            <boxGeometry args={[3.45, 0.045, 0.02]} />
          </mesh>

          {/* --- Authentic Mahadev P.V.C Furniture Brand Logo Plaque on Cargo Side --- */}
          <mesh position={[0.1, 1.56, 1.032]} material={materials.logoPlateMat}>
            <planeGeometry args={[1.38, 1.38]} />
          </mesh>
          <mesh position={[0.1, 1.56, 1.026]} material={materials.trimGoldMat}>
            <planeGeometry args={[1.45, 1.45]} />
          </mesh>

          {/* --- Animated Twin Rear Cargo Doors (-X rear end at x = -1.72) --- */}
          <group ref={leftDoorRef} position={[-1.72, 1.55, 0.96]}>
            <mesh position={[0, 0, -0.47]} material={materials.cargoMat}>
              <boxGeometry args={[0.06, 1.78, 0.94]} />
            </mesh>
            <mesh position={[-0.035, 0, -0.82]} material={materials.trimGoldMat}>
              <boxGeometry args={[0.02, 1.35, 0.04]} />
            </mesh>
          </group>

          <group ref={rightDoorRef} position={[-1.72, 1.55, -0.96]}>
            <mesh position={[0, 0, 0.47]} material={materials.cargoMat}>
              <boxGeometry args={[0.06, 1.78, 0.94]} />
            </mesh>
            <mesh position={[-0.035, 0, 0.82]} material={materials.trimGoldMat}>
              <boxGeometry args={[0.02, 1.35, 0.04]} />
            </mesh>
          </group>
        </group>

        {/* --- Hydraulic Conveyor Ramp / Loading Track --- */}
        <group ref={rampGroupRef} position={[-3.35, 0.38, 0]}>
          <mesh rotation={[0, 0, 0.09]} receiveShadow={preset.shadows} material={materials.trackMat}>
            <boxGeometry args={[2.3, 0.08, 1.42]} />
          </mesh>
          <mesh position={[0, 0.055, 0.68]} rotation={[0, 0, 0.09]} material={materials.trimGoldMat}>
            <boxGeometry args={[2.3, 0.03, 0.04]} />
          </mesh>
          <mesh position={[0, 0.055, -0.68]} rotation={[0, 0, 0.09]} material={materials.trimGoldMat}>
            <boxGeometry args={[2.3, 0.03, 0.04]} />
          </mesh>
        </group>

        {/* --- Six Precision Alloy Wheels --- */}
        {wheelPositions.map((pos, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              wheelRefs.current[idx] = el;
            }}
            position={pos}
            rotation={[Math.PI / 2, 0, 0]}
            castShadow={preset.shadows}
            material={materials.rubberMat}
          >
            <cylinderGeometry args={[0.42, 0.42, 0.28, quality === "performance" ? 16 : 24]} />
            <mesh material={materials.chromeMat}>
              <cylinderGeometry args={[0.24, 0.24, 0.3, quality === "performance" ? 12 : 18]} />
            </mesh>
          </mesh>
        ))}
      </group>

      {/* ===================== 6 LUXURY FURNITURE ITEMS (NO SOFAS) ===================== */}
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <group
          key={index}
          ref={(el) => {
            itemRefs.current[index] = el;
          }}
          visible={false}
        >
          <FurnitureItemModel index={index} darkMetalMat={materials.darkMetalMat} />
        </group>
      ))}
    </>
  );
}

export function SplashStage3D(props: SplashStage3DProps) {
  const preset = QUALITY_PRESETS[props.quality];

  return (
    <Canvas
      shadows={preset.shadows ? { type: THREE.PCFShadowMap } : false}
      dpr={[1, preset.maxDpr]}
      camera={{ position: [1.2, 2.2, props.isMobileViewport ? 9.8 : 7.2], fov: props.isMobileViewport ? 48 : 38, near: 0.1, far: 45 }}
      gl={{
        antialias: preset.antialias,
        powerPreference: "high-performance",
        alpha: false,
      }}
      className="h-full w-full"
    >
      <Suspense fallback={null}>
        <DeliveryChoreography {...props} />
      </Suspense>
    </Canvas>
  );
}
