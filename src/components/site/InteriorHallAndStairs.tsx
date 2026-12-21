import { useEffect, useMemo } from "react";
import * as THREE from "three";

const INT = {
  brass: "#c8a462",
  walnut: "#5c3b26",
  walnutDark: "#3e2718",
  teak: "#8a5b3b",
  oak: "#d2b48e",
  cream: "#f2eadc",
  charcoal: "#24201c",
  led: "#ffe4b5",
  ledEmissive: "#ffbf66",
} as const;

/**
 * Generates a high-craft bordered wool carpet texture in cream, espresso walnut & brushed gold.
 */
function createBorderedCarpetTexture(repeatX = 1, repeatY = 1): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Rich warm woven ivory field
    ctx.fillStyle = "#ece2d2";
    ctx.fillRect(0, 0, 512, 512);

    // Subtle wool weave striations
    for (let y = 0; y < 512; y += 3) {
      ctx.fillStyle = y % 6 === 0 ? "rgba(182, 162, 134, 0.22)" : "rgba(255, 250, 242, 0.28)";
      ctx.fillRect(0, y, 512, 2);
    }

    // Soft geometric diamond jacquard field pattern
    ctx.strokeStyle = "rgba(180, 155, 122, 0.16)";
    ctx.lineWidth = 2;
    for (let y = 64; y < 448; y += 64) {
      for (let x = 64; x < 448; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, y - 22);
        ctx.lineTo(x + 22, y);
        ctx.lineTo(x, y + 22);
        ctx.lineTo(x - 22, y);
        ctx.closePath();
        ctx.stroke();
      }
    }

    // Side espresso-walnut runner borders
    ctx.fillStyle = "#4d3322";
    ctx.fillRect(0, 0, 34, 512);
    ctx.fillRect(478, 0, 34, 512);

    // Inner champagne-gold double pinstripes
    ctx.fillStyle = "#c8a462";
    ctx.fillRect(44, 0, 6, 512);
    ctx.fillRect(462, 0, 6, 512);
    ctx.fillRect(58, 0, 2, 512);
    ctx.fillRect(452, 0, 2, 512);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  return tex;
}

/**
 * Generates a full 4-sided bordered luxury area rug texture for the main hall.
 */
function createAreaRugTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Soft ivory-cream wool base
    ctx.fillStyle = "#ede4d6";
    ctx.fillRect(0, 0, 512, 512);

    for (let y = 0; y < 512; y += 3) {
      ctx.fillStyle = y % 6 === 0 ? "rgba(176, 154, 126, 0.22)" : "rgba(255, 250, 242, 0.26)";
      ctx.fillRect(0, y, 512, 2);
    }

    // Outer walnut border
    ctx.strokeStyle = "#4f3625";
    ctx.lineWidth = 28;
    ctx.strokeRect(14, 14, 484, 484);

    // Champagne-gold inner pinstripe border
    ctx.strokeStyle = "#c8a462";
    ctx.lineWidth = 5;
    ctx.strokeRect(40, 40, 432, 432);

    ctx.strokeStyle = "rgba(125, 96, 68, 0.42)";
    ctx.lineWidth = 2;
    ctx.strokeRect(52, 52, 408, 408);

    // Subtle luxury architectural medallion motif
    ctx.strokeStyle = "rgba(166, 138, 102, 0.22)";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(116, 116, 280, 280);
    ctx.beginPath();
    ctx.arc(256, 256, 86, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Interior warm brushed-brass up/down architectural wall sconce.
 */
function InteriorWallSconce({
  position,
  rotationY = 0,
}: {
  position: [number, number, number];
  rotationY?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0, 0.015]}>
        <boxGeometry args={[0.08, 0.3, 0.03]} />
        <meshStandardMaterial color={INT.walnutDark} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0, 0.055]}>
        <cylinderGeometry args={[0.036, 0.036, 0.28, 12]} />
        <meshStandardMaterial color={INT.brass} metalness={0.88} roughness={0.22} />
      </mesh>
      {[-0.145, 0.145].map((ly) => (
        <mesh key={ly} position={[0, ly, 0.055]}>
          <cylinderGeometry args={[0.032, 0.032, 0.014, 12]} />
          <meshStandardMaterial
            color="#fff7e6"
            emissive={INT.ledEmissive}
            emissiveIntensity={1.9}
          />
        </mesh>
      ))}
      <mesh position={[0, 0.34, 0.008]}>
        <coneGeometry args={[0.2, 0.46, 10, 1, true]} />
        <meshBasicMaterial color="#ffe0a6" transparent opacity={0.14} depthWrite={false} />
      </mesh>
      <mesh position={[0, -0.34, 0.008]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.2, 0.46, 10, 1, true]} />
        <meshBasicMaterial color="#ffe0a6" transparent opacity={0.14} depthWrite={false} />
      </mesh>
    </group>
  );
}

/**
 * Raised picture-frame wall molding bay with subtle champagne-brass corner trim.
 */
function WallMoldingPanel({
  position,
  rotationY = 0,
  width = 1.6,
  height = 2.6,
}: {
  position: [number, number, number];
  rotationY?: number;
  width?: number;
  height?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Outer raised molding frame */}
      <mesh position={[0, height / 2, 0.018]}>
        <boxGeometry args={[width, 0.05, 0.032]} />
        <meshStandardMaterial color="#dfd4c2" roughness={0.68} />
      </mesh>
      <mesh position={[0, -height / 2, 0.018]}>
        <boxGeometry args={[width, 0.05, 0.032]} />
        <meshStandardMaterial color="#dfd4c2" roughness={0.68} />
      </mesh>
      {[-width / 2, width / 2].map((fx) => (
        <mesh key={fx} position={[fx, 0, 0.018]}>
          <boxGeometry args={[0.05, height + 0.05, 0.032]} />
          <meshStandardMaterial color="#dfd4c2" roughness={0.68} />
        </mesh>
      ))}
      {/* Inner champagne-brass pinstripe inlay */}
      <mesh position={[0, height / 2 - 0.09, 0.02]}>
        <boxGeometry args={[width - 0.18, 0.016, 0.018]} />
        <meshStandardMaterial color={INT.brass} metalness={0.88} roughness={0.22} />
      </mesh>
      <mesh position={[0, -height / 2 + 0.09, 0.02]}>
        <boxGeometry args={[width - 0.18, 0.016, 0.018]} />
        <meshStandardMaterial color={INT.brass} metalness={0.88} roughness={0.22} />
      </mesh>
    </group>
  );
}

/**
 * Generates a crisp high-resolution framed typography artwork texture
 * for luxury furniture motivational quotes on the living hall wall.
 */
function createQuotePosterTexture({
  eyebrow,
  lines,
  caption,
  bgColor,
  textColor,
  accentColor,
}: {
  eyebrow: string;
  lines: readonly string[];
  caption: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
}): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Rich matte fine-art paper / velvet background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, 768, 1024);

    // Subtle linen grain
    for (let y = 0; y < 1024; y += 6) {
      ctx.fillStyle = y % 12 === 0 ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.025)";
      ctx.fillRect(0, y, 768, 2);
    }

    // Outer double champagne-gold architectural frame border
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 4;
    ctx.strokeRect(42, 42, 684, 940);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(60, 60, 648, 904);

    // Top eyebrow label
    ctx.fillStyle = accentColor;
    ctx.font = "600 22px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(eyebrow, 384, 178);

    // Decorative top diamond divider
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(254, 224);
    ctx.lineTo(360, 224);
    ctx.moveTo(408, 224);
    ctx.lineTo(514, 224);
    ctx.stroke();

    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.moveTo(384, 212);
    ctx.lineTo(396, 224);
    ctx.lineTo(384, 236);
    ctx.lineTo(372, 224);
    ctx.closePath();
    ctx.fill();

    // Main serif quote lines
    ctx.fillStyle = textColor;
    ctx.font = "italic 500 54px Georgia, 'Times New Roman', serif";
    const lineHeight = 82;
    const totalH = (lines.length - 1) * lineHeight;
    const startY = 515 - totalH / 2;
    lines.forEach((line, idx) => {
      ctx.fillText(line, 384, startY + idx * lineHeight);
    });

    // Bottom horizontal accent bar
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(314, 780);
    ctx.lineTo(454, 780);
    ctx.stroke();

    // Bottom sub-caption
    ctx.fillStyle = accentColor;
    ctx.font = "500 20px system-ui, -apple-system, sans-serif";
    ctx.fillText(caption, 384, 838);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Framed luxury motivational furniture quote wall art panel with
 * deep dark-walnut frame, brass inner bezel & warm overhead gallery light.
 */
function QuoteWallArtPanel({
  position,
  rotationY = 0,
  width = 1.9,
  height = 2.5,
  eyebrow,
  lines,
  caption,
  bgColor,
  textColor,
  accentColor,
  castShadow = true,
}: {
  position: [number, number, number];
  rotationY?: number;
  width?: number;
  height?: number;
  eyebrow: string;
  lines: readonly string[];
  caption: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
  castShadow?: boolean;
}) {
  const linesKey = lines.join("|");
  const posterTex = useMemo(
    () =>
      createQuotePosterTexture({
        eyebrow,
        lines: linesKey.split("|"),
        caption,
        bgColor,
        textColor,
        accentColor,
      }),
    [eyebrow, linesKey, caption, bgColor, textColor, accentColor],
  );

  useEffect(() => {
    return () => {
      posterTex.dispose();
    };
  }, [posterTex]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Crisp high-resolution artwork face */}
      <mesh position={[0, 0, 0.025]}>
        <planeGeometry args={[width - 0.14, height - 0.14]} />
        <meshStandardMaterial map={posterTex} roughness={0.62} />
      </mesh>
      {/* Deep dark-walnut architectural gallery frame */}
      <mesh position={[0, height / 2, 0.036]} castShadow={castShadow}>
        <boxGeometry args={[width, 0.08, 0.068]} />
        <meshStandardMaterial color={INT.walnutDark} roughness={0.42} />
      </mesh>
      <mesh position={[0, -height / 2, 0.036]} castShadow={castShadow}>
        <boxGeometry args={[width, 0.08, 0.068]} />
        <meshStandardMaterial color={INT.walnutDark} roughness={0.42} />
      </mesh>
      {[-width / 2, width / 2].map((fx) => (
        <mesh key={fx} position={[fx, 0, 0.036]} castShadow={castShadow}>
          <boxGeometry args={[0.08, height + 0.08, 0.068]} />
          <meshStandardMaterial color={INT.walnutDark} roughness={0.42} />
        </mesh>
      ))}
      {/* Inner brushed champagne-brass bezel */}
      {[-height / 2 + 0.055, height / 2 - 0.055].map((by) => (
        <mesh key={by} position={[0, by, 0.056]}>
          <boxGeometry args={[width - 0.11, 0.018, 0.018]} />
          <meshStandardMaterial color={INT.brass} metalness={0.92} roughness={0.18} />
        </mesh>
      ))}
      {/* Overhead brushed-brass gallery picture light bar */}
      <mesh position={[0, height / 2 + 0.15, 0.13]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, Math.min(0.95, width * 0.55), 12]} />
        <meshStandardMaterial color={INT.brass} metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, height / 2 + 0.136, 0.13]}>
        <boxGeometry args={[Math.min(0.86, width * 0.48), 0.014, 0.018]} />
        <meshStandardMaterial color={INT.led} emissive={INT.ledEmissive} emissiveIntensity={1.65} />
      </mesh>
      {[-0.24, 0.24].map((ax) => (
        <mesh key={ax} position={[ax, height / 2 + 0.15, 0.058]}>
          <boxGeometry args={[0.022, 0.022, 0.15]} />
          <meshStandardMaterial color={INT.brass} metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Interior Hall Wall Molding, Slatted TV Feature Wall, CNC Art Wall,
 * Brass Sconces, Warm Cove LEDs, Baseboards & Layered Foot/Area Carpets.
 */
export function InteriorHallDecor({
  teakLouverTex,
  castShadow = true,
}: {
  teakLouverTex: THREE.CanvasTexture;
  castShadow?: boolean;
}) {
  const rugTex = useMemo(() => createAreaRugTexture(), []);
  const runnerTex = useMemo(() => createBorderedCarpetTexture(1, 2), []);

  useEffect(() => {
    return () => {
      rugTex.dispose();
      runnerTex.dispose();
    };
  }, [rugTex, runnerTex]);

  return (
    <group name="interior-hall-decor">
      {/* ================= LAYERED FLOOR CARPETS (ENTRANCE RUNNER + MAIN HALL RUG) ================= */}
      {/* Entrance Foyer Runner Carpet welcoming feet right inside the double doors */}
      <mesh position={[0, 0.051, -3.55]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.35, 6.2]} />
        <meshStandardMaterial map={runnerTex} roughness={0.94} />
      </mesh>
      {/* Main Living Room Plush Bordered Area Carpet */}
      <mesh position={[-0.35, 0.053, -10.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6.9, 6.4]} />
        <meshStandardMaterial map={rugTex} roughness={0.96} />
      </mesh>

      {/* ================= LEFT WALL: WAINSCOTING, MOTIVATIONAL FURNITURE QUOTES & TRIM (x = -5.88) ================= */}
      <WallMoldingPanel
        position={[-5.88, 2.28, -2.5]}
        rotationY={Math.PI / 2}
        width={1.9}
        height={3.2}
      />
      <WallMoldingPanel
        position={[-5.88, 2.28, -8.5]}
        rotationY={Math.PI / 2}
        width={2.3}
        height={3.2}
      />
      <WallMoldingPanel
        position={[-5.88, 2.28, -14.7]}
        rotationY={Math.PI / 2}
        width={1.4}
        height={3.2}
      />

      {/* Curated Motivational Furniture Quote Gallery Wall Panels */}
      <QuoteWallArtPanel
        position={[-5.85, 2.38, -2.5]}
        rotationY={Math.PI / 2}
        width={1.58}
        height={2.12}
        eyebrow="ART OF LIVING"
        lines={["â€œDesign with", "purpose.", "Craft with", "passion.â€"]}
        caption="TIMELESS JOINERY"
        bgColor="#f4ece0"
        textColor="#2a1a10"
        accentColor="#a97b2c"
        castShadow={castShadow}
      />
      <QuoteWallArtPanel
        position={[-5.85, 2.4, -8.5]}
        rotationY={Math.PI / 2}
        width={1.92}
        height={2.48}
        eyebrow="MAHADEV P.V.C. FURNITURE"
        lines={["â€œGood furniture", "turns a house", "into a timeless", "home.â€"]}
        caption="CRAFTED FOR COMFORT â€¢ BUILT TO LAST"
        bgColor="#2a1d14"
        textColor="#f5ecdd"
        accentColor="#d4ae66"
        castShadow={castShadow}
      />
      <QuoteWallArtPanel
        position={[-5.85, 2.38, -14.7]}
        rotationY={Math.PI / 2}
        width={1.26}
        height={1.82}
        eyebrow="TIMELESS QUALITY"
        lines={["â€œEvery corner", "deserves", "craftsmanship.â€"]}
        caption="PRECISION â€¢ GRACE"
        bgColor="#243c2b"
        textColor="#f4ece0"
        accentColor="#d4ae66"
        castShadow={castShadow}
      />

      {/* Walnut dado rail segmented ONLY under solid wall bays (never crossing glass windows) */}
      {[
        { z: -1.8, w: 2.9 },
        { z: -8.5, w: 2.6 },
        { z: -14.8, w: 1.9 },
      ].map((seg) => (
        <mesh key={seg.z} position={[-5.86, 0.92, seg.z]}>
          <boxGeometry args={[0.04, 0.055, seg.w]} />
          <meshStandardMaterial color={INT.walnut} roughness={0.48} />
        </mesh>
      ))}
      <mesh position={[-5.86, 0.12, -8.1]}>
        <boxGeometry args={[0.05, 0.16, 16.2]} />
        <meshStandardMaterial color={INT.walnutDark} roughness={0.46} />
      </mesh>

      {/* ================= RIGHT WALL: FRONT MOLDINGS & 3D FLUTED TV FEATURE WALL (x = +5.76) ================= */}
      <WallMoldingPanel
        position={[5.76, 2.28, -2.2]}
        rotationY={-Math.PI / 2}
        width={2.1}
        height={3.2}
      />
      <WallMoldingPanel
        position={[5.76, 2.28, -5.4]}
        rotationY={-Math.PI / 2}
        width={2.1}
        height={3.2}
      />
      <InteriorWallSconce position={[5.74, 2.55, -3.8]} rotationY={-Math.PI / 2} />
      <mesh position={[5.75, 0.12, -3.7]}>
        <boxGeometry args={[0.05, 0.16, 7.2]} />
        <meshStandardMaterial color={INT.walnutDark} roughness={0.46} />
      </mesh>

      {/* Real 3D Protruding Vertical Walnut Louver Slats flanking the OLED TV Wall (z = -10.0..-15.0) */}
      {Array.from({ length: 22 }).map((_, i) => {
        const zPos = -10.05 - i * 0.23;
        return (
          <mesh key={i} position={[5.72, 2.34, zPos]} castShadow={castShadow} receiveShadow>
            <boxGeometry args={[0.05, 4.35, 0.06]} />
            <meshStandardMaterial
              map={teakLouverTex}
              color={i % 2 === 0 ? "#8a5a3a" : "#6c452c"}
              roughness={0.48}
            />
          </mesh>
        );
      })}
      {/* Brushed-brass horizontal accent rails & soft backlit TV glow perimeter */}
      {[0.65, 3.92].map((by) => (
        <mesh key={by} position={[5.69, by, -12.5]}>
          <boxGeometry args={[0.03, 0.038, 5.15]} />
          <meshStandardMaterial color={INT.brass} metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
      {[-1.36, 1.36].map((oz) => (
        <mesh key={oz} position={[5.71, 1.68, -12.5 + oz]}>
          <boxGeometry args={[0.02, 1.48, 0.03]} />
          <meshStandardMaterial
            color={INT.led}
            emissive={INT.ledEmissive}
            emissiveIntensity={1.25}
          />
        </mesh>
      ))}

      {/* ================= BACK WALL FLANKING STAIRCASE: FRAMED ART & BACKLIT CNC JALI PANEL ================= */}
      {/* Walnut & brass architectural frame around left wall art */}
      <mesh position={[-4.05, 3.9, -15.65]}>
        <boxGeometry args={[2.98, 0.09, 0.08]} />
        <meshStandardMaterial color={INT.walnut} roughness={0.44} />
      </mesh>
      <mesh position={[-4.05, 0.6, -15.65]}>
        <boxGeometry args={[2.98, 0.09, 0.08]} />
        <meshStandardMaterial color={INT.walnut} roughness={0.44} />
      </mesh>
      {[-5.5, -2.6].map((fx) => (
        <mesh key={fx} position={[fx, 2.25, -15.65]}>
          <boxGeometry args={[0.09, 3.38, 0.08]} />
          <meshStandardMaterial color={INT.walnut} roughness={0.44} />
        </mesh>
      ))}
      {/* Framed Luxury Motivational Furniture Quote Panel on right back wall flanking staircase */}
      <QuoteWallArtPanel
        position={[4.05, 2.34, -15.66]}
        width={2.48}
        height={3.02}
        eyebrow="SIGNATURE CRAFTSMANSHIP"
        lines={["“Great spaces", "begin with", "furniture built", "to inspire.”"]}
        caption="MAHADEV P.V.C. FURNITURE • VADODARA"
        bgColor="#2a1d14"
        textColor="#f5ecdd"
        accentColor="#d4ae66"
        castShadow={castShadow}
      />
      <InteriorWallSconce position={[2.55, 2.6, -15.64]} />
      <InteriorWallSconce position={[5.45, 2.6, -15.64]} />

      {/* Warm Ceiling Cove LED Accent Strips along Living Room Beams */}
      {[-3.2, -6.5, -9.8, -13.1].map((bz) => (
        <mesh key={bz} position={[0, 4.39, bz]}>
          <boxGeometry args={[11.2, 0.022, 0.04]} />
          <meshStandardMaterial
            color={INT.led}
            emissive={INT.ledEmissive}
            emissiveIntensity={1.15}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * GRAND DESIGNER CARPETED STAIRCASE:
 * - Continuous bordered cream & walnut wool carpet runner across every tread and riser
 * - Brushed champagne-brass stair rods with finial caps in every inner step crease
 * - Thick natural oak side borders, walnut risers & warm under-tread LED strips
 * - Glass balustrades with matte-black spigots, brass collars & sculpted handrails
 * - 3D fluted walnut right stairwell wall & ascending warm brass sconces
 * - Matching upper landing carpet runner leading to the suite door
 */
export function DesignerStaircase({
  oakTex,
  plasterTex,
  teakLouverTex,
  castShadow = true,
  courtyardWindowSlot,
}: {
  oakTex: THREE.CanvasTexture;
  plasterTex: THREE.CanvasTexture;
  teakLouverTex: THREE.CanvasTexture;
  castShadow?: boolean;
  courtyardWindowSlot?: React.ReactNode;
}) {
  const stepCarpetTex = useMemo(() => createBorderedCarpetTexture(1, 0.45), []);
  const landingRunnerTex = useMemo(() => createBorderedCarpetTexture(1, 1.8), []);

  useEffect(() => {
    return () => {
      stepCarpetTex.dispose();
      landingRunnerTex.dispose();
    };
  }, [stepCarpetTex, landingRunnerTex]);

  return (
    <group name="designer-carpeted-staircase">
      {/* 14 Luxury Oak + Carpeted Steps climbing smoothly to Upper Floor (z=-23.6, y=3.92) */}
      {Array.from({ length: 14 }).map((_, i) => {
        const stepY = i * 0.28 + 0.14;
        const stepZ = -15.8 - i * 0.58;
        return (
          <group key={i}>
            {/* Dark walnut solid riser */}
            <mesh position={[0, stepY - 0.02, stepZ + 0.01]} castShadow={castShadow} receiveShadow>
              <boxGeometry args={[4.42, 0.24, 0.58]} />
              <meshStandardMaterial color={INT.walnut} roughness={0.48} />
            </mesh>
            {/* Thick beveled-style Natural Oak bullnose tread */}
            <mesh position={[0, stepY + 0.11, stepZ]} castShadow={castShadow} receiveShadow>
              <boxGeometry args={[4.52, 0.055, 0.64]} />
              <meshStandardMaterial map={oakTex} color="#dec09a" roughness={0.46} />
            </mesh>
            {/* Plush Bordered Carpet Runner wrapping the Tread */}
            <mesh position={[0, stepY + 0.142, stepZ + 0.01]} receiveShadow>
              <boxGeometry args={[2.08, 0.018, 0.645]} />
              <meshStandardMaterial map={stepCarpetTex} roughness={0.95} />
            </mesh>
            {/* Plush Bordered Carpet Runner wrapping the Riser */}
            <mesh position={[0, stepY - 0.005, stepZ + 0.305]} receiveShadow>
              <boxGeometry args={[2.08, 0.265, 0.018]} />
              <meshStandardMaterial map={stepCarpetTex} roughness={0.95} />
            </mesh>
            {/* Champagne-Brass Stair Rod with Finial End Caps holding the carpet in step crease */}
            <group position={[0, stepY + 0.155, stepZ - 0.275]}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.016, 0.016, 2.26, 12]} />
                <meshStandardMaterial color={INT.brass} metalness={0.92} roughness={0.18} />
              </mesh>
              {[-1.15, 1.15].map((fx) => (
                <mesh key={fx} position={[fx, 0, 0]}>
                  <sphereGeometry args={[0.028, 12, 12]} />
                  <meshStandardMaterial color={INT.brass} metalness={0.94} roughness={0.15} />
                </mesh>
              ))}
            </group>
            {/* Warm Concealed Under-Tread LED Accent Wash on outer oak wings */}
            {[-1.62, 1.62].map((lx) => (
              <mesh key={lx} position={[lx, stepY + 0.08, stepZ + 0.306]}>
                <boxGeometry args={[1.05, 0.016, 0.018]} />
                <meshStandardMaterial
                  color={INT.led}
                  emissive={INT.ledEmissive}
                  emissiveIntensity={1.1}
                />
              </mesh>
            ))}
          </group>
        );
      })}

      {/* Sculpted Walnut Closed Stringer Fascia Borders along both edges */}
      {[-2.2, 2.2].map((sx) => (
        <mesh
          key={sx}
          position={[sx, 2.08, -19.65]}
          rotation={[0.45, 0, 0]}
          castShadow={castShadow}
          receiveShadow
        >
          <boxGeometry args={[0.14, 0.42, 9.55]} />
          <meshStandardMaterial color={INT.walnutDark} roughness={0.44} />
        </mesh>
      ))}

      {/* Double-Height Stairwell Walls: Left Courtyard Window & Right 3D Fluted Walnut Gallery */}
      <mesh position={[-2.38, 4.1, -20.2]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10.4, 8.4]} />
        <meshStandardMaterial map={plasterTex} roughness={0.86} />
      </mesh>
      {courtyardWindowSlot}
      <mesh position={[2.38, 4.1, -20.2]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10.4, 8.4]} />
        <meshStandardMaterial map={teakLouverTex} color="#8c5c3c" roughness={0.5} />
      </mesh>
      {/* Real 3D vertical teak slats climbing along the right stairwell accent wall */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh key={i} position={[2.33, 4.1, -15.6 - i * 0.48]} receiveShadow>
          <boxGeometry args={[0.05, 7.8, 0.06]} />
          <meshStandardMaterial color={i % 2 === 0 ? INT.teak : INT.walnut} roughness={0.48} />
        </mesh>
      ))}
      {/* Ascending brushed-brass wall sconces guiding visitors upstairs */}
      {[
        { z: -17.2, y: 2.35 },
        { z: -19.8, y: 3.65 },
        { z: -22.4, y: 4.95 },
      ].map((s, idx) => (
        <InteriorWallSconce key={idx} position={[2.28, s.y, s.z]} rotationY={-Math.PI / 2} />
      ))}
      <mesh position={[0, 8.3, -20.2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.2, 10.6]} />
        <meshStandardMaterial map={plasterTex} roughness={0.92} />
      </mesh>

      {/* Transparent Tempered Glass Railings + Matte Black Spigots + Walnut/Brass Handrails */}
      {[-2.04, 2.04].map((rx) => (
        <group key={rx}>
          <mesh position={[rx, 2.55, -19.65]} rotation={[0.45, 0, 0]}>
            <boxGeometry args={[0.04, 1.12, 9.2]} />
            <meshPhysicalMaterial
              color="#dce6ee"
              transparent
              opacity={0.28}
              roughness={0.05}
              metalness={0.08}
              clearcoat={0.95}
            />
          </mesh>
          {/* Sculpted Walnut & Brass Top Handrail */}
          <mesh position={[rx, 3.09, -19.65]} rotation={[0.45, 0, 0]} castShadow={castShadow}>
            <boxGeometry args={[0.085, 0.065, 9.3]} />
            <meshStandardMaterial color={INT.walnutDark} roughness={0.36} metalness={0.2} />
          </mesh>
          <mesh position={[rx, 3.13, -19.65]} rotation={[0.45, 0, 0]}>
            <boxGeometry args={[0.025, 0.015, 9.3]} />
            <meshStandardMaterial color={INT.brass} metalness={0.92} roughness={0.18} />
          </mesh>
          {/* Vertical architectural balustrade posts with brass base collars */}
          {[0, 3, 6, 9, 13].map((stepIdx) => {
            const sy = stepIdx * 0.28 + 0.14;
            const sz = -15.8 - stepIdx * 0.58;
            return (
              <group key={stepIdx} position={[rx, sy + 0.14, sz]}>
                <mesh position={[0, 0.06, 0]}>
                  <cylinderGeometry args={[0.036, 0.038, 0.08, 12]} />
                  <meshStandardMaterial color={INT.brass} metalness={0.9} roughness={0.2} />
                </mesh>
                <mesh position={[0, 0.52, 0]} castShadow={castShadow}>
                  <boxGeometry args={[0.042, 0.96, 0.042]} />
                  <meshStandardMaterial color={INT.charcoal} metalness={0.78} roughness={0.26} />
                </mesh>
              </group>
            );
          })}
        </group>
      ))}

      {/* Upper Floor Oak Landing + Matching Bordered Carpet Runner to Suite Door */}
      <mesh position={[0, 3.92, -26.1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[5.2, 4.4]} />
        <meshStandardMaterial map={oakTex} roughness={0.5} />
      </mesh>
      <mesh position={[0, 3.936, -26.05]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.08, 4.15]} />
        <meshStandardMaterial map={landingRunnerTex} roughness={0.95} />
      </mesh>
      {[-2.04, 2.04].map((lx) => (
        <group key={lx} position={[lx, 4.48, -26.0]}>
          <mesh>
            <boxGeometry args={[0.04, 1.08, 4.0]} />
            <meshPhysicalMaterial
              color="#dce6ee"
              transparent
              opacity={0.28}
              roughness={0.05}
              clearcoat={0.95}
            />
          </mesh>
          <mesh position={[0, 0.55, 0]}>
            <boxGeometry args={[0.085, 0.065, 4.04]} />
            <meshStandardMaterial color={INT.walnutDark} roughness={0.36} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0.59, 0]}>
            <boxGeometry args={[0.025, 0.015, 4.04]} />
            <meshStandardMaterial color={INT.brass} metalness={0.92} roughness={0.18} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * LUXURY UPPER SUITE FEATURE WALL & BORDERED LOUNGE CARPET (Scene 09 & 10):
 * - Honed Carrara marble center panel framed by champagne-brass channels & vertical LED halos
 * - Deep walnut & brass museum frame around central artwork + overhead brass picture light
 * - Real 3D protruding fluted walnut louver wings with backlit display niches & vessels
 * - Full-width walnut baseboard, sconces, side wall moldings & matching bordered wool rug
 */
export function UpperSuiteFeatureWall({
  marbleTex,
  teakLouverTex,
  castShadow = true,
}: {
  marbleTex: THREE.CanvasTexture;
  teakLouverTex: THREE.CanvasTexture;
  castShadow?: boolean;
}) {
  const suiteRugTex = useMemo(() => createAreaRugTexture(), []);

  useEffect(() => {
    return () => {
      suiteRugTex.dispose();
    };
  }, [suiteRugTex]);

  return (
    <group name="upper-suite-feature-wall">
      {/* Center Honed Carrara Marble Architectural Slab */}
      <mesh position={[0, 2.28, -39.55]} receiveShadow>
        <boxGeometry args={[4.6, 4.38, 0.08]} />
        <meshPhysicalMaterial
          map={marbleTex}
          color="#f6f0e6"
          roughness={0.22}
          metalness={0.05}
          clearcoat={0.72}
        />
      </mesh>
      {/* Brushed Champagne-Brass Perimeter Channels & Concealed Vertical Halo LEDs */}
      {[-2.32, 2.32].map((bx) => (
        <group key={bx}>
          <mesh position={[bx, 2.28, -39.49]}>
            <boxGeometry args={[0.045, 4.42, 0.05]} />
            <meshStandardMaterial color={INT.brass} metalness={0.92} roughness={0.18} />
          </mesh>
          <mesh position={[bx + (bx < 0 ? -0.04 : 0.04), 2.28, -39.53]}>
            <boxGeometry args={[0.032, 4.34, 0.03]} />
            <meshStandardMaterial
              color={INT.led}
              emissive={INT.ledEmissive}
              emissiveIntensity={1.2}
            />
          </mesh>
        </group>
      ))}
      {/* Subtle geometric brass vertical inlay strips framing the center artwork */}
      {[-1.58, 1.58].map((ix) => (
        <mesh key={ix} position={[ix, 2.28, -39.505]}>
          <boxGeometry args={[0.022, 4.2, 0.018]} />
          <meshStandardMaterial color={INT.brass} metalness={0.9} roughness={0.22} />
        </mesh>
      ))}

      {/* Deep Walnut & Brass Museum Frame around Central Artwork + Overhead Picture Light */}
      <group position={[0, 2.75, -39.49]}>
        <mesh position={[0, 0.82, 0.025]} castShadow={castShadow}>
          <boxGeometry args={[2.38, 0.09, 0.075]} />
          <meshStandardMaterial color={INT.walnutDark} roughness={0.44} />
        </mesh>
        <mesh position={[0, -0.82, 0.025]} castShadow={castShadow}>
          <boxGeometry args={[2.38, 0.09, 0.075]} />
          <meshStandardMaterial color={INT.walnutDark} roughness={0.44} />
        </mesh>
        {[-1.145, 1.145].map((fx) => (
          <mesh key={fx} position={[fx, 0, 0.025]} castShadow={castShadow}>
            <boxGeometry args={[0.09, 1.72, 0.075]} />
            <meshStandardMaterial color={INT.walnutDark} roughness={0.44} />
          </mesh>
        ))}
        {/* Inner champagne-brass bezel */}
        {[-0.765, 0.765].map((by) => (
          <mesh key={by} position={[0, by, 0.055]}>
            <boxGeometry args={[2.22, 0.022, 0.02]} />
            <meshStandardMaterial color={INT.brass} metalness={0.92} roughness={0.18} />
          </mesh>
        ))}
        {/* Brushed-brass Gallery Picture Light above artwork */}
        <mesh position={[0, 1.0, 0.14]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.022, 0.022, 0.96, 12]} />
          <meshStandardMaterial color={INT.brass} metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.985, 0.14]}>
          <boxGeometry args={[0.88, 0.016, 0.02]} />
          <meshStandardMaterial
            color={INT.led}
            emissive={INT.ledEmissive}
            emissiveIntensity={1.65}
          />
        </mesh>
        {[-0.32, 0.32].map((ax) => (
          <mesh key={ax} position={[ax, 1.0, 0.06]}>
            <boxGeometry args={[0.025, 0.025, 0.16]} />
            <meshStandardMaterial color={INT.brass} metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Subtle architectural up/down sconces flanking the central marble slab */}
      <InteriorWallSconce position={[-1.95, 2.75, -39.49]} />
      <InteriorWallSconce position={[1.95, 2.75, -39.49]} />

      {/* Left & Right 3D Fluted Walnut Louver Wings with Backlit Recessed Display Niches */}
      {[-4.15, 4.15].map((wx) => (
        <group key={wx}>
          {/* Backing walnut panel */}
          <mesh position={[wx, 2.28, -39.54]} receiveShadow>
            <boxGeometry args={[3.45, 4.38, 0.06]} />
            <meshStandardMaterial map={teakLouverTex} color="#7c5236" roughness={0.5} />
          </mesh>
          {/* Real 3D protruding vertical louver slats */}
          {Array.from({ length: 15 }).map((_, i) => {
            const sx = wx - 1.54 + i * 0.22;
            return (
              <mesh key={i} position={[sx, 2.28, -39.47]} castShadow={castShadow} receiveShadow>
                <boxGeometry args={[0.055, 4.32, 0.085]} />
                <meshStandardMaterial
                  map={teakLouverTex}
                  color={i % 2 === 0 ? "#9c6a47" : "#6c452c"}
                  roughness={0.48}
                />
              </mesh>
            );
          })}
          {/* Horizontal brushed-brass reveal trims */}
          {[0.88, 3.88].map((by) => (
            <mesh key={by} position={[wx, by, -39.42]}>
              <boxGeometry args={[3.46, 0.036, 0.04]} />
              <meshStandardMaterial color={INT.brass} metalness={0.9} roughness={0.2} />
            </mesh>
          ))}
          {/* Backlit Recessed Floating Display Niche & Styled Ceramic/Brass Decor */}
          <group position={[wx, 2.38, -39.41]}>
            <mesh>
              <boxGeometry args={[1.55, 1.48, 0.08]} />
              <meshStandardMaterial color={INT.walnutDark} roughness={0.48} />
            </mesh>
            <mesh position={[0, 0, 0.042]}>
              <planeGeometry args={[1.38, 1.32]} />
              <meshStandardMaterial
                color="#f7ebd8"
                emissive={INT.ledEmissive}
                emissiveIntensity={0.42}
                roughness={0.62}
              />
            </mesh>
            {/* Middle floating shelf with warm LED strip */}
            <mesh position={[0, -0.02, 0.09]} castShadow={castShadow}>
              <boxGeometry args={[1.42, 0.045, 0.2]} />
              <meshStandardMaterial color={INT.walnut} roughness={0.44} />
            </mesh>
            <mesh position={[0, 0.63, 0.09]}>
              <boxGeometry args={[1.36, 0.022, 0.03]} />
              <meshStandardMaterial
                color={INT.led}
                emissive={INT.ledEmissive}
                emissiveIntensity={1.35}
              />
            </mesh>
            {/* Sculptural decorative vessels on niche shelves */}
            <mesh position={[-0.28, 0.16, 0.11]} castShadow={castShadow}>
              <cylinderGeometry args={[0.06, 0.09, 0.32, 16]} />
              <meshStandardMaterial color="#e8dfd2" roughness={0.55} />
            </mesh>
            <mesh position={[0.26, 0.12, 0.11]} castShadow={castShadow}>
              <sphereGeometry args={[0.1, 16, 14]} />
              <meshStandardMaterial color={INT.brass} metalness={0.88} roughness={0.22} />
            </mesh>
            <mesh position={[0, -0.44, 0.11]} castShadow={castShadow}>
              <cylinderGeometry args={[0.08, 0.11, 0.36, 16]} />
              <meshStandardMaterial color="#cbb9a0" roughness={0.6} />
            </mesh>
          </group>
        </group>
      ))}

      {/* Full-Width Dark Walnut Baseboard & Upper Warm Cove LED */}
      <mesh position={[0, 0.09, -39.46]}>
        <boxGeometry args={[12.0, 0.18, 0.08]} />
        <meshStandardMaterial color={INT.walnutDark} roughness={0.46} />
      </mesh>
      <mesh position={[0, 4.42, -39.42]}>
        <boxGeometry args={[11.6, 0.032, 0.06]} />
        <meshStandardMaterial color={INT.led} emissive={INT.ledEmissive} emissiveIntensity={1.2} />
      </mesh>

      {/* Side Wall Molding Framing */}
      <WallMoldingPanel
        position={[-5.86, 2.28, -37.8]}
        rotationY={Math.PI / 2}
        width={2.1}
        height={3.2}
      />
      <WallMoldingPanel
        position={[5.86, 2.28, -37.8]}
        rotationY={-Math.PI / 2}
        width={2.1}
        height={3.2}
      />

      {/* Matching Luxury Bordered Cream/Walnut/Gold Wool Lounge Carpet */}
      <mesh position={[0, 0.014, -35.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6.4, 5.4]} />
        <meshStandardMaterial map={suiteRugTex} roughness={0.96} />
      </mesh>
    </group>
  );
}

/**
 * Editorial walnut & brushed-brass serving tray styled with stacked design books
 * and a warm glowing candle for a cinematic luxury coffee table presentation.
 */
export function CinematicCoffeeTableTray({
  position = [0, 0, 0],
  rotationY = 0.22,
}: {
  position?: [number, number, number];
  rotationY?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Dark walnut tray base */}
      <mesh position={[0, 0.012, 0]} receiveShadow>
        <boxGeometry args={[0.46, 0.02, 0.34]} />
        <meshStandardMaterial color={INT.walnutDark} roughness={0.38} />
      </mesh>
      {/* Brushed champagne-brass tray rim */}
      {[-0.165, 0.165].map((rz) => (
        <mesh key={rz} position={[0, 0.026, rz]}>
          <boxGeometry args={[0.47, 0.016, 0.014]} />
          <meshStandardMaterial color={INT.brass} metalness={0.92} roughness={0.18} />
        </mesh>
      ))}
      {[-0.228, 0.228].map((rx) => (
        <mesh key={rx} position={[rx, 0.026, 0]}>
          <boxGeometry args={[0.014, 0.016, 0.34]} />
          <meshStandardMaterial color={INT.brass} metalness={0.92} roughness={0.18} />
        </mesh>
      ))}
      {/* Stacked luxury hardcover art books */}
      <mesh position={[-0.08, 0.036, 0.01]} rotation={[0, 0.06, 0]}>
        <boxGeometry args={[0.21, 0.028, 0.26]} />
        <meshStandardMaterial color="#f2eadc" roughness={0.62} />
      </mesh>
      <mesh position={[-0.08, 0.061, 0.01]} rotation={[0, -0.08, 0]}>
        <boxGeometry args={[0.18, 0.022, 0.22]} />
        <meshStandardMaterial color="#2f4e37" roughness={0.58} />
      </mesh>
      {/* Warm glowing brass & amber glass candle */}
      <mesh position={[0.12, 0.056, -0.04]}>
        <cylinderGeometry args={[0.046, 0.042, 0.072, 16]} />
        <meshStandardMaterial color={INT.brass} metalness={0.86} roughness={0.22} />
      </mesh>
      <mesh position={[0.12, 0.098, -0.04]}>
        <cylinderGeometry args={[0.038, 0.038, 0.018, 14]} />
        <meshStandardMaterial color="#fff4d6" emissive="#ffba52" emissiveIntensity={2.1} />
      </mesh>
    </group>
  );
}

/**
 * Sculpted champagne-brass & marble designer floor lamp casting warm rim light
 * across lounge chairs and carved timber silhouettes.
 */
export function BrassFloorLamp({
  position,
  castShadow = true,
}: {
  position: [number, number, number];
  castShadow?: boolean;
}) {
  return (
    <group position={position}>
      {/* Honed marble plinth base */}
      <mesh position={[0, 0.03, 0]} castShadow={castShadow} receiveShadow>
        <cylinderGeometry args={[0.19, 0.21, 0.06, 20]} />
        <meshStandardMaterial color="#e8dfd2" roughness={0.42} />
      </mesh>
      {/* Slender champagne-brass stem */}
      <mesh position={[0, 0.82, 0]} castShadow={castShadow}>
        <cylinderGeometry args={[0.014, 0.018, 1.56, 12]} />
        <meshStandardMaterial color={INT.brass} metalness={0.92} roughness={0.18} />
      </mesh>
      {/* Warm cream linen drum shade */}
      <mesh position={[0, 1.56, 0]} castShadow={castShadow}>
        <cylinderGeometry args={[0.2, 0.24, 0.34, 24]} />
        <meshStandardMaterial
          color="#fff6e6"
          emissive="#ffd48a"
          emissiveIntensity={0.92}
          roughness={0.82}
        />
      </mesh>
      {/* Brass top finial */}
      <mesh position={[0, 1.75, 0]}>
        <sphereGeometry args={[0.024, 12, 12]} />
        <meshStandardMaterial color={INT.brass} metalness={0.94} roughness={0.16} />
      </mesh>
    </group>
  );
}

/**
 * Generates a refined brushed-walnut & champagne-brass suite transom plaque texture.
 */
function createSuitePlaqueTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#241912";
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = "#d4ae66";
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, 492, 108);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(20, 20, 472, 88);

    ctx.fillStyle = "#d4ae66";
    ctx.font = "600 18px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("MAHADEV P.V.C. FURNITURE", 256, 48);

    ctx.fillStyle = "#f5ecdd";
    ctx.font = "500 30px Georgia, 'Times New Roman', serif";
    ctx.fillText("PRIVATE SUITE", 256, 86);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Grand Architectural Suite Entrance Portal Wall (Scene 07 & 08, top of staircase):
 * - Fluted walnut transom panel & brass nameplate plaque above the wooden door
 * - 3D protruding fluted walnut side pilasters & flanking brushed-brass sconces
 * - Raised molding wall bays with champagne-brass inlays on both wings
 * - Concealed ceiling cove LED strip, baseboard & landing ceiling closing the sky gap
 */
export function SuitePortalWallDesign({
  plasterTex,
  teakLouverTex,
  castShadow = true,
}: {
  plasterTex: THREE.CanvasTexture;
  teakLouverTex: THREE.CanvasTexture;
  castShadow?: boolean;
}) {
  const plaqueTex = useMemo(() => createSuitePlaqueTexture(), []);

  useEffect(() => {
    return () => {
      plaqueTex.dispose();
    };
  }, [plaqueTex]);

  return (
    <group name="suite-portal-wall-design">
      {/* Upper Landing Ceiling Soffit closing the sky sliver above the suite partition wall */}
      <mesh position={[0, 4.58, 2.0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12.0, 4.4]} />
        <meshStandardMaterial map={plasterTex} roughness={0.92} />
      </mesh>

      {/* Fluted Walnut Architectural Transom Panel rising above Door Lintel */}
      <mesh position={[0, 3.84, 0.13]} receiveShadow>
        <boxGeometry args={[1.9, 1.38, 0.04]} />
        <meshStandardMaterial map={teakLouverTex} color="#7c5236" roughness={0.48} />
      </mesh>
      {Array.from({ length: 11 }).map((_, i) => (
        <mesh key={i} position={[-0.8 + i * 0.16, 3.84, 0.165]} castShadow={castShadow}>
          <boxGeometry args={[0.045, 1.34, 0.045]} />
          <meshStandardMaterial
            map={teakLouverTex}
            color={i % 2 === 0 ? "#9c6a47" : "#6c452c"}
            roughness={0.46}
          />
        </mesh>
      ))}
      {/* Brushed Champagne-Brass Door Header Frame & Warm Downlight LED Strip */}
      <mesh position={[0, 3.165, 0.165]}>
        <boxGeometry args={[2.04, 0.042, 0.045]} />
        <meshStandardMaterial color={INT.brass} metalness={0.92} roughness={0.18} />
      </mesh>
      <mesh position={[0, 3.125, 0.175]}>
        <boxGeometry args={[1.82, 0.02, 0.03]} />
        <meshStandardMaterial color={INT.led} emissive={INT.ledEmissive} emissiveIntensity={1.5} />
      </mesh>
      {/* Signature Brushed-Brass & Walnut Nameplate Plaque centered above Door */}
      <mesh position={[0, 3.82, 0.2]} castShadow={castShadow}>
        <boxGeometry args={[1.38, 0.36, 0.04]} />
        <meshStandardMaterial color={INT.brass} metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 3.82, 0.222]}>
        <planeGeometry args={[1.3, 0.31]} />
        <meshStandardMaterial map={plaqueTex} roughness={0.42} />
      </mesh>

      {/* Left & Right 3D Fluted Walnut Portal Pilasters framing the Wooden Door */}
      {[-1.56, 1.56].map((px) => (
        <group key={px}>
          <mesh position={[px, 2.26, 0.13]} receiveShadow>
            <boxGeometry args={[1.18, 4.46, 0.04]} />
            <meshStandardMaterial map={teakLouverTex} color="#7c5236" roughness={0.5} />
          </mesh>
          {Array.from({ length: 6 }).map((_, i) => (
            <mesh
              key={i}
              position={[px - 0.45 + i * 0.18, 2.26, 0.165]}
              castShadow={castShadow}
              receiveShadow
            >
              <boxGeometry args={[0.05, 4.42, 0.06]} />
              <meshStandardMaterial
                map={teakLouverTex}
                color={i % 2 === 0 ? "#9c6a47" : "#6c452c"}
                roughness={0.48}
              />
            </mesh>
          ))}
          {/* Outer champagne-brass vertical accent trim framing the fluted portal */}
          <mesh position={[px + (px < 0 ? -0.61 : 0.61), 2.26, 0.165]}>
            <boxGeometry args={[0.036, 4.46, 0.04]} />
            <meshStandardMaterial color={INT.brass} metalness={0.92} roughness={0.18} />
          </mesh>
          {/* Warm architectural up/down brass wall sconce flanking doorway */}
          <InteriorWallSconce position={[px, 2.1, 0.19]} />
        </group>
      ))}

      {/* Flanking Raised Picture-Frame Wall Moldings & Brass Inlays on Both Wings */}
      <WallMoldingPanel position={[-3.65, 2.34, 0.13]} width={2.3} height={3.25} />
      <WallMoldingPanel position={[3.65, 2.34, 0.13]} width={2.3} height={3.25} />
      {[-3.65, 3.65].map((wx) => (
        <InteriorWallSconce key={wx} position={[wx, 2.55, 0.15]} />
      ))}

      {/* Concealed Ceiling Cove LED Strip & Continuous Dark Walnut Baseboards */}
      <mesh position={[0, 4.48, 0.19]}>
        <boxGeometry args={[10.8, 0.03, 0.05]} />
        <meshStandardMaterial color={INT.led} emissive={INT.ledEmissive} emissiveIntensity={1.35} />
      </mesh>
      {[-3.45, 3.45].map((bx) => (
        <mesh key={bx} position={[bx, 0.09, 0.14]}>
          <boxGeometry args={[5.15, 0.18, 0.05]} />
          <meshStandardMaterial color={INT.walnutDark} roughness={0.46} />
        </mesh>
      ))}
    </group>
  );
}
