import { useEffect, useMemo } from "react";
import * as THREE from "three";

export interface MercedesAmgGtProps {
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
  castShadow?: boolean;
}

function createLicensePlateTexture(text: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Crisp white reflective plate base
    ctx.fillStyle = "#f2f3f5";
    ctx.fillRect(0, 0, 256, 64);

    // Subtle dark border
    ctx.strokeStyle = "#181a1d";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 252, 60);

    // EU blue left strip
    ctx.fillStyle = "#003399";
    ctx.fillRect(4, 4, 28, 56);
    ctx.fillStyle = "#f6f7f9";
    ctx.font = "bold 16px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText("D", 18, 56);

    // Subtle yellow dot ring at top of blue strip
    ctx.strokeStyle = "#ffd700";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(18, 19, 7, 0, Math.PI * 2);
    ctx.stroke();

    // Registration characters
    ctx.fillStyle = "#111316";
    ctx.font = "bold 34px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 144, 34);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Sculpted 3D Mercedes-AMG GT Roadster (pearl-white open-top convertible)
 * matching the uploaded reference photo: Panamericana vertical-slat grille,
 * 3-pointed star emblem, raked windshield, open cockpit with roll hoops,
 * black multi-spoke forged wheels, side fender vents, and S MB 8698 plate.
 * Rests with y = 0 directly on the parking pad surface.
 */
export function MercedesAmgGt({
  position = [8.2, -0.205, 12.6],
  rotationY = -0.38,
  scale = 1,
  castShadow = true,
}: MercedesAmgGtProps) {
  const plateTex = useMemo(() => createLicensePlateTexture("S MB 8698"), []);

  const geometries = useMemo(() => {
    // Low-slung GT Roadster side silhouette (+X = front -> rotated to +Z)
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.12, 0.24); // Rear diffuser bottom
    bodyShape.lineTo(-2.22, 0.56); // Rear bumper lip
    bodyShape.quadraticCurveTo(-2.26, 0.84, -1.96, 0.94); // Rounded rear tail
    bodyShape.quadraticCurveTo(-1.45, 0.98, -0.96, 0.92); // Rear decklid toward cockpit
    bodyShape.lineTo(-0.82, 0.72); // Open cockpit rear dip
    bodyShape.lineTo(0.28, 0.74); // Cockpit beltline
    bodyShape.quadraticCurveTo(0.68, 0.88, 1.48, 0.82); // Long sweeping AMG hood
    bodyShape.quadraticCurveTo(2.08, 0.75, 2.26, 0.58); // Shark-nose hood tip
    bodyShape.lineTo(2.3, 0.28); // Front bumper face
    bodyShape.lineTo(2.14, 0.17); // Lower splitter edge
    bodyShape.lineTo(-2.06, 0.18); // Flat underbody
    bodyShape.closePath();

    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 1.78,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 5,
      curveSegments: 16,
    });
    bodyGeo.translate(0, 0, -0.89);
    bodyGeo.rotateY(-Math.PI / 2);
    bodyGeo.computeVertexNormals();

    // Sculpted rear haunch flare shoulders
    const haunchShape = new THREE.Shape();
    haunchShape.moveTo(-1.98, 0.5);
    haunchShape.quadraticCurveTo(-1.38, 1.0, -0.68, 0.88);
    haunchShape.lineTo(-0.68, 0.42);
    haunchShape.lineTo(-1.98, 0.42);
    haunchShape.closePath();

    const haunchGeo = new THREE.ExtrudeGeometry(haunchShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 3,
      curveSegments: 12,
    });
    haunchGeo.translate(0, 0, -0.07);
    haunchGeo.rotateY(-Math.PI / 2);
    haunchGeo.computeVertexNormals();

    // Wheel arch cutout trim
    const archGeo = new THREE.TorusGeometry(0.39, 0.042, 8, 26, Math.PI * 1.06);
    archGeo.rotateY(Math.PI / 2);

    return { bodyGeo, haunchGeo, archGeo };
  }, []);

  useEffect(() => {
    return () => {
      plateTex.dispose();
      geometries.bodyGeo.dispose();
      geometries.haunchGeo.dispose();
      geometries.archGeo.dispose();
    };
  }, [plateTex, geometries]);

  const wheels: readonly { pos: [number, number, number]; width: number; radius: number }[] = [
    { pos: [-0.89, 0.34, 1.32], width: 0.25, radius: 0.34 }, // Front left
    { pos: [0.89, 0.34, 1.32], width: 0.25, radius: 0.34 }, // Front right
    { pos: [-0.92, 0.36, -1.32], width: 0.29, radius: 0.36 }, // Rear left (wider staggered)
    { pos: [0.92, 0.36, -1.32], width: 0.29, radius: 0.36 }, // Rear right
  ];

  // Vertical chrome Panamericana slats across grille width
  const grilleSlats = useMemo(() => {
    const arr: number[] = [];
    const count = 15;
    for (let i = 0; i < count; i++) {
      arr.push(-0.49 + (i / (count - 1)) * 0.98);
    }
    return arr;
  }, []);

  return (
    <group
      position={position}
      rotation={[0, rotationY, 0]}
      scale={scale}
      name="mercedes-amg-gt-roadster"
    >
      {/* Main Pearl-White Sculpted Roadster Body */}
      <mesh geometry={geometries.bodyGeo} castShadow={castShadow} receiveShadow>
        <meshPhysicalMaterial
          color="#f2f4f6"
          roughness={0.15}
          metalness={0.22}
          clearcoat={1.0}
          clearcoatRoughness={0.07}
        />
      </mesh>

      {/* Flared Muscular Rear Haunches */}
      {[-0.91, 0.91].map((hx) => (
        <mesh
          key={hx}
          geometry={geometries.haunchGeo}
          position={[hx, 0, 0]}
          castShadow={castShadow}
          receiveShadow
        >
          <meshPhysicalMaterial
            color="#f2f4f6"
            roughness={0.15}
            metalness={0.22}
            clearcoat={1.0}
            clearcoatRoughness={0.07}
          />
        </mesh>
      ))}

      {/* Twin AMG Hood Power Domes */}
      {[-0.31, 0.31].map((dx) => (
        <mesh key={dx} position={[dx, 0.89, 1.18]} rotation={[0.055, 0, 0]} castShadow={castShadow}>
          <boxGeometry args={[0.26, 0.042, 1.18]} />
          <meshPhysicalMaterial
            color="#f2f4f6"
            roughness={0.15}
            metalness={0.22}
            clearcoat={1.0}
            clearcoatRoughness={0.07}
          />
        </mesh>
      ))}

      {/* Dark Hood Louver Accent + Subtle Hood Emblem */}
      <mesh position={[0, 0.835, 2.02]} rotation={[0.16, 0, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 0.012, 18]} />
        <meshStandardMaterial color="#cfd5dc" metalness={0.92} roughness={0.18} />
      </mesh>

      {/* Gloss-Black Front Splitter & Aerodynamic Lip */}
      <mesh position={[0, 0.19, 2.18]} castShadow={castShadow}>
        <boxGeometry args={[1.82, 0.045, 0.32]} />
        <meshStandardMaterial color="#121417" roughness={0.26} metalness={0.45} />
      </mesh>

      {/* Side Skirts (Gloss Black lower sills) */}
      {[-0.93, 0.93].map((sx) => (
        <mesh key={sx} position={[sx, 0.2, 0.0]} castShadow={castShadow}>
          <boxGeometry args={[0.08, 0.06, 2.18]} />
          <meshStandardMaterial color="#121417" roughness={0.32} metalness={0.35} />
        </mesh>
      ))}

      {/* ================= SIGNATURE PANAMERICANA GRILLE & 3-POINTED STAR ================= */}
      <group position={[0, 0.49, 2.265]}>
        {/* Deep Gloss-Black Shark-Nose Grille Recess */}
        <mesh>
          <boxGeometry args={[1.08, 0.3, 0.08]} />
          <meshStandardMaterial color="#0d0f12" roughness={0.38} metalness={0.3} />
        </mesh>
        {/* Outer Chrome Surround Lip */}
        <mesh position={[0, 0.155, 0.02]}>
          <boxGeometry args={[1.08, 0.024, 0.06]} />
          <meshStandardMaterial color="#17191d" roughness={0.25} metalness={0.6} />
        </mesh>
        <mesh position={[0, -0.155, 0.02]}>
          <boxGeometry args={[1.12, 0.024, 0.06]} />
          <meshStandardMaterial color="#17191d" roughness={0.25} metalness={0.6} />
        </mesh>
        {/* 15 Vertical Chrome Panamericana Slats */}
        {grilleSlats.map((sx) => (
          <mesh key={sx} position={[sx, 0, 0.036]}>
            <boxGeometry args={[0.018, 0.275, 0.032]} />
            <meshStandardMaterial color="#dfe4ea" metalness={0.94} roughness={0.14} />
          </mesh>
        ))}

        {/* Prominent Mercedes-Benz 3-Pointed Star Emblem */}
        <group position={[0, 0.005, 0.062]}>
          {/* Dark backing disc */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.105, 0.105, 0.018, 28]} />
            <meshStandardMaterial color="#111316" roughness={0.25} metalness={0.45} />
          </mesh>
          {/* Chrome Outer Ring */}
          <mesh>
            <torusGeometry args={[0.105, 0.013, 12, 32]} />
            <meshStandardMaterial color="#eef2f6" metalness={0.96} roughness={0.1} />
          </mesh>
          {/* 3 Radial Star Spokes */}
          {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((ang) => (
            <group key={ang} rotation={[0, 0, ang]}>
              <mesh position={[0, 0.048, 0.008]}>
                <boxGeometry args={[0.02, 0.095, 0.014]} />
                <meshStandardMaterial color="#eef2f6" metalness={0.96} roughness={0.1} />
              </mesh>
            </group>
          ))}
        </group>

        {/* German Front License Plate: S MB 8698 */}
        <mesh position={[0, -0.205, 0.062]}>
          <planeGeometry args={[0.56, 0.125]} />
          <meshStandardMaterial map={plateTex} roughness={0.35} metalness={0.08} />
        </mesh>
      </group>

      {/* Wide Gloss-Black Lower Side Air Intakes */}
      {[-0.68, 0.68].map((ax) => (
        <group key={ax} position={[ax, 0.3, 2.235]}>
          <mesh>
            <boxGeometry args={[0.48, 0.16, 0.08]} />
            <meshStandardMaterial color="#0d0f12" roughness={0.4} metalness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.036]}>
            <boxGeometry args={[0.44, 0.018, 0.02]} />
            <meshStandardMaterial color="#1f2329" roughness={0.25} metalness={0.5} />
          </mesh>
        </group>
      ))}

      {/* Swept-Back AMG LED Headlights with Eyebrow DRLs */}
      {[-0.72, 0.72].map((hx) => {
        const s = Math.sign(hx);
        return (
          <group key={hx} position={[hx, 0.65, 2.02]} rotation={[0.16, s * -0.26, s * 0.08]}>
            <mesh>
              <boxGeometry args={[0.38, 0.12, 0.24]} />
              <meshPhysicalMaterial
                color="#14181f"
                roughness={0.08}
                metalness={0.45}
                clearcoat={1}
              />
            </mesh>
            {/* Projector LED lenses */}
            <mesh position={[s * -0.05, -0.01, 0.118]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.032, 0.032, 0.02, 14]} />
              <meshStandardMaterial color="#eaf4ff" emissive="#d8ecff" emissiveIntensity={1.6} />
            </mesh>
            <mesh position={[s * 0.06, -0.015, 0.118]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.024, 0.024, 0.02, 14]} />
              <meshStandardMaterial color="#eaf4ff" emissive="#d8ecff" emissiveIntensity={1.3} />
            </mesh>
            {/* Signature Crisp White L-Shaped Eyebrow DRL */}
            <mesh position={[0, 0.036, 0.122]}>
              <boxGeometry args={[0.34, 0.022, 0.018]} />
              <meshStandardMaterial color="#ffffff" emissive="#e8f3ff" emissiveIntensity={2.0} />
            </mesh>
          </group>
        );
      })}

      {/* ================= OPEN-TOP CONVERTIBLE COCKPIT, WINDSHIELD & ROLL HOOPS ================= */}
      <group>
        {/* Dark Interior Tub */}
        <mesh position={[0, 0.66, -0.28]}>
          <boxGeometry args={[1.48, 0.28, 1.38]} />
          <meshStandardMaterial color="#16171a" roughness={0.78} />
        </mesh>

        {/* Dashboard & Center Console Tunnel */}
        <mesh position={[0, 0.84, 0.24]}>
          <boxGeometry args={[1.46, 0.16, 0.36]} />
          <meshStandardMaterial color="#1d1f23" roughness={0.62} />
        </mesh>
        <mesh position={[0, 0.78, -0.22]}>
          <boxGeometry args={[0.24, 0.18, 0.96]} />
          <meshStandardMaterial color="#23252a" roughness={0.45} metalness={0.25} />
        </mesh>

        {/* Sport Steering Wheel (Left-Hand Drive matching German plate) */}
        <group position={[-0.36, 0.9, 0.08]} rotation={[-0.35, 0, 0]}>
          <mesh>
            <torusGeometry args={[0.135, 0.018, 10, 24]} />
            <meshStandardMaterial color="#17191d" roughness={0.65} />
          </mesh>
        </group>

        {/* Twin Sculpted Dark Leather AMG Sport Seats & Headrests */}
        {[-0.38, 0.38].map((sx) => (
          <group key={sx} position={[sx, 0.74, -0.45]}>
            {/* Seat bottom */}
            <mesh position={[0, 0.02, 0.2]}>
              <boxGeometry args={[0.42, 0.1, 0.44]} />
              <meshStandardMaterial color="#1b1c20" roughness={0.7} />
            </mesh>
            {/* Seat back */}
            <mesh position={[0, 0.24, -0.02]} rotation={[-0.22, 0, 0]} castShadow={castShadow}>
              <boxGeometry args={[0.4, 0.46, 0.12]} />
              <meshStandardMaterial color="#1b1c20" roughness={0.68} />
            </mesh>
            {/* Integrated Sport Headrest */}
            <mesh position={[0, 0.52, -0.08]} rotation={[-0.18, 0, 0]} castShadow={castShadow}>
              <boxGeometry args={[0.22, 0.16, 0.1]} />
              <meshStandardMaterial color="#1f2126" roughness={0.65} />
            </mesh>
          </group>
        ))}

        {/* Twin Convertible Safety Roll Hoops Behind Seats */}
        {[-0.38, 0.38].map((rx) => (
          <mesh key={rx} position={[rx, 0.99, -0.76]} castShadow={castShadow}>
            <torusGeometry args={[0.13, 0.022, 10, 20, Math.PI]} />
            <meshStandardMaterial color="#25282e" metalness={0.75} roughness={0.28} />
          </mesh>
        ))}

        {/* Heavily Raked Tinted Windshield & Gloss-Black Frame */}
        <group position={[0, 1.01, 0.32]} rotation={[-0.64, 0, 0]}>
          <mesh>
            <boxGeometry args={[1.44, 0.56, 0.03]} />
            <meshPhysicalMaterial
              color="#1c2732"
              transparent
              opacity={0.58}
              roughness={0.05}
              metalness={0.2}
              clearcoat={1}
            />
          </mesh>
          {/* Windshield Header & A-Pillars */}
          <mesh position={[0, 0.285, 0]}>
            <boxGeometry args={[1.5, 0.045, 0.05]} />
            <meshStandardMaterial color="#121417" roughness={0.22} metalness={0.5} />
          </mesh>
          {[-0.73, 0.73].map((px) => (
            <mesh key={px} position={[px, 0, 0]} castShadow={castShadow}>
              <boxGeometry args={[0.055, 0.6, 0.055]} />
              <meshStandardMaterial color="#121417" roughness={0.22} metalness={0.5} />
            </mesh>
          ))}
        </group>

        {/* Gloss-Black Wing Mirrors & Side Fender Vents with Chrome Fins */}
        {[-1, 1].map((side) => (
          <group key={side}>
            {/* Wing Mirror */}
            <mesh
              position={[side * 0.99, 0.92, 0.28]}
              rotation={[0, side * -0.18, 0]}
              castShadow={castShadow}
            >
              <boxGeometry args={[0.19, 0.09, 0.13]} />
              <meshPhysicalMaterial
                color="#121417"
                roughness={0.14}
                metalness={0.45}
                clearcoat={1}
              />
            </mesh>
            {/* Side Fender Air Vent & Chrome Fin */}
            <mesh position={[side * 0.955, 0.62, 0.84]}>
              <boxGeometry args={[0.035, 0.12, 0.28]} />
              <meshStandardMaterial color="#111316" roughness={0.35} metalness={0.4} />
            </mesh>
            <mesh position={[side * 0.972, 0.62, 0.84]}>
              <boxGeometry args={[0.02, 0.022, 0.25]} />
              <meshStandardMaterial color="#dfe4ea" metalness={0.94} roughness={0.16} />
            </mesh>
            {/* Flush Chrome-Trimmed Door Handle */}
            <mesh position={[side * 0.952, 0.78, -0.34]}>
              <boxGeometry args={[0.022, 0.028, 0.16]} />
              <meshStandardMaterial color="#d8dde3" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Rear Slim LED Taillights, Diffuser & Quad Chrome Exhausts */}
      {[-0.64, 0.64].map((tx) => (
        <mesh key={tx} position={[tx, 0.72, -2.23]}>
          <boxGeometry args={[0.42, 0.065, 0.05]} />
          <meshStandardMaterial color="#9e1414" emissive="#ff2a2a" emissiveIntensity={1.1} />
        </mesh>
      ))}
      <mesh position={[0, 0.26, -2.18]}>
        <boxGeometry args={[1.48, 0.16, 0.12]} />
        <meshStandardMaterial color="#121417" roughness={0.45} metalness={0.3} />
      </mesh>
      {[-0.58, -0.44, 0.44, 0.58].map((ex) => (
        <mesh key={ex} position={[ex, 0.25, -2.245]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.06, 14]} />
          <meshStandardMaterial color="#dfe4ea" metalness={0.94} roughness={0.16} />
        </mesh>
      ))}

      {/* ================= 4 BLACK MULTI-SPOKE FORGED ALLOY WHEELS ================= */}
      {wheels.map((w, idx) => (
        <group key={idx}>
          {/* Sculpted Arch Lip */}
          <mesh position={[w.pos[0] * 1.03, w.pos[1], w.pos[2]]} geometry={geometries.archGeo}>
            <meshStandardMaterial color="#14161a" roughness={0.55} />
          </mesh>
          <group position={w.pos} rotation={[0, 0, Math.PI / 2]}>
            {/* Low-Profile Performance Tire */}
            <mesh castShadow={castShadow} receiveShadow>
              <cylinderGeometry args={[w.radius, w.radius, w.width, 32]} />
              <meshStandardMaterial color="#16171a" roughness={0.85} metalness={0.08} />
            </mesh>
            {/* Outer Forged Black Rim Lip */}
            <mesh>
              <cylinderGeometry args={[w.radius * 0.72, w.radius * 0.72, w.width + 0.012, 24]} />
              <meshStandardMaterial color="#101114" metalness={0.82} roughness={0.22} />
            </mesh>
            {/* Thin Machined Rim Edge (outer wheel face) */}
            <mesh
              position={[0, w.pos[0] > 0 ? -(w.width / 2 + 0.004) : w.width / 2 + 0.004, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <torusGeometry args={[w.radius * 0.71, 0.008, 8, 28]} />
              <meshStandardMaterial color="#cfd5dc" metalness={0.9} roughness={0.2} />
            </mesh>
            {/* Drilled Silver Brake Rotor behind spokes */}
            <mesh>
              <cylinderGeometry args={[w.radius * 0.56, w.radius * 0.56, w.width - 0.04, 20]} />
              <meshStandardMaterial color="#8f969e" metalness={0.85} roughness={0.32} />
            </mesh>
            {/* 5 Twin Cross-Spokes (10-spoke AMG style) */}
            {[0, 1, 2, 3, 4].map((sp) => (
              <mesh key={sp} rotation={[0, (sp * Math.PI) / 5, 0]}>
                <boxGeometry args={[0.026, w.width + 0.018, w.radius * 1.4]} />
                <meshStandardMaterial color="#181a1f" metalness={0.85} roughness={0.24} />
              </mesh>
            ))}
            {/* Silver Center Lock Cap */}
            <mesh>
              <cylinderGeometry args={[0.055, 0.055, w.width + 0.024, 16]} />
              <meshStandardMaterial color="#d8dde3" metalness={0.92} roughness={0.18} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
