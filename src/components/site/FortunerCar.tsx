import { useEffect, useMemo } from "react";
import * as THREE from "three";

export interface FortunerCarProps {
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
  castShadow?: boolean;
}

/**
 * Detailed 3D Toyota Fortuner SUV placed outside to the right of the home.
 * Coordinates are in meters with y = 0 resting directly on the ground plane.
 */
export function FortunerCar({
  position = [8.2, -0.3, 12.4],
  rotationY = -0.36,
  scale = 1,
  castShadow = true,
}: FortunerCarProps) {
  const geometries = useMemo(() => {
    // Side silhouette extruded along X (then centered on X=0)
    // In 2D shape: X = Z axis (+front, -rear), Y = height above ground
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.3, 0.42);
    bodyShape.lineTo(-2.36, 0.84);
    bodyShape.lineTo(-2.3, 1.08);
    bodyShape.lineTo(-2.12, 1.14);
    bodyShape.lineTo(-1.92, 1.66); // D-pillar / tailgate slope
    bodyShape.lineTo(-1.72, 1.76);
    bodyShape.lineTo(0.32, 1.78); // Roofline
    bodyShape.lineTo(1.06, 1.24); // Windshield slope
    bodyShape.lineTo(2.16, 1.16); // High muscular Fortuner hood
    bodyShape.lineTo(2.36, 0.96); // Grille upper edge
    bodyShape.lineTo(2.38, 0.48); // Front bumper lower edge
    bodyShape.lineTo(2.1, 0.36);
    bodyShape.lineTo(-2.1, 0.36);
    bodyShape.closePath();

    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 1.72,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.055,
      bevelSegments: 4,
      curveSegments: 8,
    });
    // Rotate so Shape X -> +Z (front), Shape Y -> +Y (up), Extrude depth -> centered on X
    bodyGeo.translate(0, 0, -0.86);
    bodyGeo.rotateY(-Math.PI / 2);
    bodyGeo.computeVertexNormals();

    // Greenhouse / cabin glass silhouette (slightly inset & taller window band)
    const cabinShape = new THREE.Shape();
    cabinShape.moveTo(-2.02, 1.14);
    cabinShape.lineTo(-1.82, 1.63);
    cabinShape.lineTo(-1.66, 1.71);
    cabinShape.lineTo(0.28, 1.72);
    cabinShape.lineTo(1.02, 1.21);
    cabinShape.lineTo(0.92, 1.14);
    cabinShape.closePath();

    const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, {
      depth: 1.56,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    cabinGeo.translate(0, 0, -0.78);
    cabinGeo.rotateY(-Math.PI / 2);
    cabinGeo.computeVertexNormals();

    // Wheel arch flare ring
    const archGeo = new THREE.TorusGeometry(0.45, 0.055, 8, 22, Math.PI * 1.06);
    archGeo.rotateY(Math.PI / 2);

    return { bodyGeo, cabinGeo, archGeo };
  }, []);

  useEffect(() => {
    return () => {
      geometries.bodyGeo.dispose();
      geometries.cabinGeo.dispose();
      geometries.archGeo.dispose();
    };
  }, [geometries]);

  const wheelPositions: readonly [number, number, number][] = [
    [-0.86, 0.39, 1.42],
    [0.86, 0.39, 1.42],
    [-0.86, 0.39, -1.33],
    [0.86, 0.39, -1.33],
  ];

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale} name="fortuner-suv">
      {/* Main Pearl-White Sculpted SUV Body */}
      <mesh geometry={geometries.bodyGeo} castShadow={castShadow} receiveShadow>
        <meshPhysicalMaterial
          color="#f3f1ec"
          roughness={0.18}
          metalness={0.16}
          clearcoat={0.95}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Gloss Black Roof Cap & Pillar Glasshouse */}
      <mesh geometry={geometries.cabinGeo} castShadow={castShadow}>
        <meshPhysicalMaterial
          color="#16181c"
          roughness={0.08}
          metalness={0.28}
          clearcoat={1}
          clearcoatRoughness={0.06}
        />
      </mesh>

      {/* Subtle Hood Power Bulge */}
      <mesh position={[0, 1.22, 1.6]} rotation={[0.04, 0, 0]} castShadow={castShadow}>
        <boxGeometry args={[1.18, 0.06, 1.05]} />
        <meshPhysicalMaterial color="#f3f1ec" roughness={0.18} metalness={0.16} clearcoat={0.95} />
      </mesh>

      {/* Black Roof Panel Accent + Silver Roof Rails */}
      <mesh position={[0, 1.83, -0.68]} castShadow={castShadow}>
        <boxGeometry args={[1.44, 0.035, 1.98]} />
        <meshStandardMaterial color="#18191c" roughness={0.28} metalness={0.35} />
      </mesh>
      {[-0.64, 0.64].map((rx) => (
        <group key={rx} position={[rx, 1.87, -0.72]}>
          <mesh castShadow={castShadow}>
            <boxGeometry args={[0.05, 0.045, 1.82]} />
            <meshStandardMaterial color="#cfd3d8" metalness={0.85} roughness={0.22} />
          </mesh>
          {[-0.78, 0, 0.78].map((rz) => (
            <mesh key={rz} position={[0, -0.025, rz]}>
              <boxGeometry args={[0.05, 0.04, 0.09]} />
              <meshStandardMaterial color="#232529" roughness={0.5} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Shark-Fin Roof Antenna & Rear Tailgate Spoiler */}
      <mesh position={[0, 1.88, -1.48]} rotation={[-0.25, 0, 0]}>
        <boxGeometry args={[0.05, 0.09, 0.16]} />
        <meshStandardMaterial color="#17181b" roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.79, -1.86]} rotation={[0.14, 0, 0]} castShadow={castShadow}>
        <boxGeometry args={[1.54, 0.06, 0.28]} />
        <meshPhysicalMaterial color="#f3f1ec" roughness={0.18} metalness={0.16} clearcoat={0.95} />
      </mesh>

      {/* Signature Fortuner Front Grille, Chrome Bar & Skid Plate (Z = +2.40) */}
      <mesh position={[0, 0.89, 2.39]}>
        <boxGeometry args={[1.08, 0.34, 0.06]} />
        <meshStandardMaterial color="#16171a" roughness={0.55} metalness={0.25} />
      </mesh>
      {[0.99, 0.9, 0.81].map((gy) => (
        <mesh key={gy} position={[0, gy, 2.42]}>
          <boxGeometry args={[1.04, 0.025, 0.03]} />
          <meshStandardMaterial color="#d9dde2" metalness={0.9} roughness={0.18} />
        </mesh>
      ))}
      {/* Chrome Grille Surround Wings */}
      {[-0.56, 0.56].map((gx) => (
        <mesh key={gx} position={[gx, 0.9, 2.4]} rotation={[0, 0, gx > 0 ? 0.16 : -0.16]}>
          <boxGeometry args={[0.045, 0.36, 0.06]} />
          <meshStandardMaterial color="#e1e4e8" metalness={0.92} roughness={0.16} />
        </mesh>
      ))}
      {/* Center Emblem */}
      <mesh position={[0, 0.94, 2.435]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.065, 0.065, 0.02, 20]} />
        <meshStandardMaterial color="#e6eaee" metalness={0.95} roughness={0.15} />
      </mesh>

      {/* Lower Front Bumper Air Dam & Silver Skid Plate */}
      <mesh position={[0, 0.56, 2.38]}>
        <boxGeometry args={[1.28, 0.22, 0.07]} />
        <meshStandardMaterial color="#18191c" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.42, 2.39]} rotation={[-0.18, 0, 0]}>
        <boxGeometry args={[1.02, 0.14, 0.08]} />
        <meshStandardMaterial color="#c4c9cf" metalness={0.78} roughness={0.28} />
      </mesh>

      {/* Bi-Beam LED Headlights + Crisp DRL Strips & Fog Lamps */}
      {[-0.7, 0.7].map((hx) => (
        <group key={hx} position={[hx, 0.95, 2.36]}>
          <mesh>
            <boxGeometry args={[0.34, 0.14, 0.12]} />
            <meshStandardMaterial color="#1c1f24" roughness={0.2} metalness={0.5} />
          </mesh>
          <mesh position={[0, -0.02, 0.062]}>
            <boxGeometry args={[0.3, 0.032, 0.02]} />
            <meshStandardMaterial color="#ffffff" emissive="#eef6ff" emissiveIntensity={1.8} />
          </mesh>
          <mesh position={[hx > 0 ? -0.04 : 0.04, 0.025, 0.062]}>
            <boxGeometry args={[0.14, 0.06, 0.02]} />
            <meshStandardMaterial color="#fff8eb" emissive="#fff3d6" emissiveIntensity={1.4} />
          </mesh>
          {/* Fog Lamp Housing */}
          <mesh position={[hx > 0 ? 0.06 : -0.06, -0.34, 0.02]}>
            <boxGeometry args={[0.18, 0.13, 0.08]} />
            <meshStandardMaterial color="#151619" roughness={0.55} />
          </mesh>
          <mesh position={[hx > 0 ? 0.06 : -0.06, -0.34, 0.062]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 0.02, 14]} />
            <meshStandardMaterial color="#ffffff" emissive="#fff6e0" emissiveIntensity={1.2} />
          </mesh>
        </group>
      ))}

      {/* Rear LED Tail Lights, Chrome Tailgate Garnish & Rear Skid Plate */}
      {[-0.68, 0.68].map((tx) => (
        <mesh key={tx} position={[tx, 1.04, -2.35]}>
          <boxGeometry args={[0.38, 0.12, 0.08]} />
          <meshStandardMaterial color="#8f1414" emissive="#ff2b2b" emissiveIntensity={0.85} />
        </mesh>
      ))}
      <mesh position={[0, 1.03, -2.36]}>
        <boxGeometry args={[0.96, 0.05, 0.05]} />
        <meshStandardMaterial color="#dcdfe4" metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0.45, -2.35]}>
        <boxGeometry args={[1.18, 0.14, 0.08]} />
        <meshStandardMaterial color="#bfc4ca" metalness={0.76} roughness={0.3} />
      </mesh>

      {/* Side Steps (Running Boards), Wing Mirrors & Chrome Door Handles */}
      {[-0.95, 0.95].map((sx) => {
        const sign = Math.sign(sx);
        return (
          <group key={sx}>
            {/* Side Step Running Board */}
            <mesh position={[sx * 0.98, 0.34, 0.05]} castShadow={castShadow}>
              <boxGeometry args={[0.16, 0.05, 1.95]} />
              <meshStandardMaterial color="#232529" roughness={0.55} metalness={0.4} />
            </mesh>
            <mesh position={[sx * 1.04, 0.34, 0.05]}>
              <boxGeometry args={[0.04, 0.035, 1.92]} />
              <meshStandardMaterial color="#d2d6dc" metalness={0.85} roughness={0.22} />
            </mesh>
            {/* Side Mirror */}
            <mesh position={[sign * 1.02, 1.24, 0.86]} castShadow={castShadow}>
              <boxGeometry args={[0.2, 0.12, 0.14]} />
              <meshPhysicalMaterial color="#f3f1ec" roughness={0.18} clearcoat={0.9} />
            </mesh>
            {/* Chrome Door Handles */}
            {[0.48, -0.44].map((hz) => (
              <mesh key={hz} position={[sign * 0.935, 1.04, hz]}>
                <boxGeometry args={[0.035, 0.04, 0.18]} />
                <meshStandardMaterial color="#e0e3e7" metalness={0.9} roughness={0.18} />
              </mesh>
            ))}
          </group>
        );
      })}

      {/* Black SUV Wheel-Arch Cladding + 4 Alloy Wheels */}
      {wheelPositions.map(([wx, wy, wz], idx) => (
        <group key={idx}>
          <mesh position={[wx * 1.03, wy, wz]} geometry={geometries.archGeo}>
            <meshStandardMaterial color="#18191c" roughness={0.62} />
          </mesh>
          <group position={[wx, wy, wz]} rotation={[0, 0, Math.PI / 2]}>
            {/* Chunky All-Terrain SUV Tire */}
            <mesh castShadow={castShadow} receiveShadow>
              <cylinderGeometry args={[0.39, 0.39, 0.27, 28]} />
              <meshStandardMaterial color="#1a1b1e" roughness={0.82} metalness={0.08} />
            </mesh>
            {/* Machined Silver 18" Alloy Rim */}
            <mesh>
              <cylinderGeometry args={[0.25, 0.25, 0.28, 20]} />
              <meshStandardMaterial color="#c9ced4" metalness={0.88} roughness={0.22} />
            </mesh>
            {/* Dark Inner Barrel */}
            <mesh>
              <cylinderGeometry args={[0.21, 0.21, 0.285, 18]} />
              <meshStandardMaterial color="#25282e" metalness={0.65} roughness={0.35} />
            </mesh>
            {/* 6 Alloy Spokes */}
            {[0, 1, 2, 3, 4, 5].map((sp) => (
              <mesh key={sp} rotation={[0, (sp * Math.PI) / 3, 0]}>
                <boxGeometry args={[0.045, 0.292, 0.44]} />
                <meshStandardMaterial color="#dce0e5" metalness={0.9} roughness={0.2} />
              </mesh>
            ))}
            {/* Center Hub Cap */}
            <mesh>
              <cylinderGeometry args={[0.065, 0.065, 0.298, 14]} />
              <meshStandardMaterial color="#1d1e22" metalness={0.7} roughness={0.3} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
