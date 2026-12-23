import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { getRealisticPBRTextures } from "./pbrMaterialTextures";
import { loadSharedMahadevLogo } from "./sharedLogo";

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
  // Balanced HD (768x1024) — razor-sharp via meshBasicMaterial without stalling GPU memory
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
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
    ctx.font = "italic 600 54px Georgia, 'Times New Roman', serif";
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
    ctx.font = "600 20px system-ui, -apple-system, sans-serif";
    ctx.fillText(caption, 384, 838);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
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
      {/* Pure razor-sharp HD artwork face — zero washed-out glare, haze, or fog */}
      <mesh position={[0, 0, 0.025]}>
        <planeGeometry args={[width - 0.14, height - 0.14]} />
        <meshBasicMaterial map={posterTex} toneMapped={false} fog={false} />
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
 * Generates a high-craft luxury brand advertisement poster texture for
 * Mahadev P.V.C. Furniture with embedded 4K brand logo.
 */
function createBrandAdTexture({
  variant,
  eyebrow,
  logoImg,
}: {
  variant: "walnut" | "emerald" | "ivory";
  eyebrow: string;
  logoImg?: HTMLImageElement | null;
}): THREE.CanvasTexture {
  const isWalnut = variant === "walnut";
  const isEmerald = variant === "emerald";
  const isDark = isWalnut || isEmerald;
  const canvas = document.createElement("canvas");
  // Balanced crisp HD (1024x1280) — 4x less VRAM than 2K with instant GPU upload
  canvas.width = 1024;
  canvas.height = 1280;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    // Deep rich museum-grade velvet base tones (rendered true 1:1 via meshBasicMaterial)
    const bgHex = isEmerald ? "#0d2419" : isWalnut ? "#1c110a" : "#dfd1ba";
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 1024, 1280);

    // Rich radial centerpiece spotlight gradient for luxurious depth
    const glow = ctx.createRadialGradient(512, 310, 40, 512, 380, 580);
    if (isEmerald) {
      glow.addColorStop(0, "rgba(236, 198, 114, 0.22)");
      glow.addColorStop(0.45, "rgba(28, 70, 48, 0.26)");
      glow.addColorStop(1, "rgba(6, 18, 12, 0.52)");
    } else if (isWalnut) {
      glow.addColorStop(0, "rgba(232, 188, 104, 0.24)");
      glow.addColorStop(0.5, "rgba(56, 32, 18, 0.22)");
      glow.addColorStop(1, "rgba(10, 5, 3, 0.55)");
    } else {
      glow.addColorStop(0, "rgba(255, 248, 232, 0.35)");
      glow.addColorStop(1, "rgba(223, 209, 186, 0)");
    }
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1024, 1280);

    // Subtle woven linen / museum silk texture
    for (let y = 0; y < 1280; y += 6) {
      ctx.fillStyle = isDark ? "rgba(255,244,224,0.018)" : "rgba(34,20,10,0.025)";
      ctx.fillRect(0, y, 1024, 2);
    }

    // Subtle diagonal glass gallery reflection sheen (keeps print looking rich, never flat)
    if (isDark) {
      const sheen = ctx.createLinearGradient(0, 0, 1024, 1280);
      sheen.addColorStop(0, "rgba(255, 246, 224, 0.06)");
      sheen.addColorStop(0.35, "rgba(255, 246, 224, 0.0)");
      sheen.addColorStop(0.55, "rgba(255, 246, 224, 0.03)");
      sheen.addColorStop(1, "rgba(0, 0, 0, 0.14)");
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, 1024, 1280);
    }

    const gold = isDark ? "#e2b963" : "#8a5c16";
    const goldBright = isDark ? "#f6dc99" : "#6e460d";
    const ink = isDark ? "#fffaf0" : "#1c120b";
    const muted = isDark ? "#e8d9bc" : "#443224";
    const crimson = "#cf4729";

    ctx.strokeStyle = gold;
    ctx.lineWidth = 6;
    ctx.strokeRect(42, 42, 940, 1196);
    ctx.lineWidth = 2.5;
    ctx.strokeRect(64, 64, 896, 1152);

    const corners: readonly [number, number, number, number][] = [
      [42, 42, 1, 1],
      [982, 42, -1, 1],
      [42, 1238, 1, -1],
      [982, 1238, -1, -1],
    ];
    ctx.strokeStyle = goldBright;
    ctx.lineWidth = 6;
    for (const [cx, cy, dx, dy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx, cy + dy * 50);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + dx * 50, cy);
      ctx.stroke();
    }

    ctx.fillStyle = goldBright;
    ctx.font = "700 28px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(eyebrow, 512, 120);

    // Subtle double gold halo ring framing the Mahadev 4K logo crest
    ctx.beginPath();
    ctx.arc(512, 272, 124, 0, Math.PI * 2);
    ctx.strokeStyle = isDark ? "rgba(244, 216, 150, 0.52)" : "rgba(138, 92, 22, 0.45)";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Real Mahadev P.V.C. Furniture 4K Logo Crest
    ctx.save();
    ctx.beginPath();
    ctx.arc(512, 272, 114, 0, Math.PI * 2);
    ctx.fillStyle = "#fbf7f0";
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = gold;
    ctx.stroke();
    ctx.clip();
    if (logoImg) {
      ctx.drawImage(logoImg, 404, 164, 216, 216);
    } else {
      ctx.fillStyle = "#4b2e1b";
      ctx.font = "bold 54px Georgia, serif";
      ctx.fillText("M", 512, 276);
    }
    ctx.restore();

    ctx.save();
    if (isDark) {
      ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 3;
    }
    ctx.fillStyle = ink;
    ctx.font = "700 62px Georgia, 'Times New Roman', serif";
    ctx.fillText("MAHADEV", 512, 450);
    ctx.fillStyle = goldBright;
    ctx.font = "700 45px Georgia, 'Times New Roman', serif";
    ctx.fillText("P.V.C. FURNITURE", 512, 514);
    ctx.restore();

    ctx.strokeStyle = gold;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(212, 566);
    ctx.lineTo(484, 566);
    ctx.moveTo(540, 566);
    ctx.lineTo(812, 566);
    ctx.stroke();
    ctx.fillStyle = crimson;
    ctx.beginPath();
    ctx.moveTo(512, 548);
    ctx.lineTo(530, 566);
    ctx.lineTo(512, 584);
    ctx.lineTo(494, 566);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = ink;
    ctx.font = "600 28px Georgia, 'Times New Roman', serif";
    ctx.fillText("Kitchen Point & Aluminium Furniture", 512, 620);
    ctx.fillStyle = muted;
    ctx.font = "600 22px system-ui, -apple-system, sans-serif";
    ctx.fillText("WOODEN FURNITURE  \u2022  ALL FABRICATION WORKS", 512, 666);

    const leftServices = ["PVC Modular Kitchen", "Wooden Furniture", "PVC & Flush Doors"];
    const rightServices = [
      "Aluminium Doors & Windows",
      "CNC Jali Partitions",
      "Steel & Fabrication Works",
    ];

    ctx.fillStyle = isEmerald
      ? "rgba(8, 18, 12, 0.34)"
      : isWalnut
        ? "rgba(10, 6, 4, 0.32)"
        : "rgba(38, 24, 14, 0.08)";
    ctx.fillRect(112, 718, 800, 224);
    ctx.strokeStyle = isDark ? "rgba(223, 185, 104, 0.55)" : "rgba(138, 92, 22, 0.45)";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(112, 718, 800, 224);

    ctx.textAlign = "left";
    ctx.font = "600 24px system-ui, -apple-system, sans-serif";
    leftServices.forEach((s, i) => {
      const y = 774 + i * 58;
      ctx.fillStyle = goldBright;
      ctx.fillText("\u25C6", 150, y);
      ctx.fillStyle = ink;
      ctx.fillText(s, 186, y);
    });
    rightServices.forEach((s, i) => {
      const y = 774 + i * 58;
      ctx.fillStyle = goldBright;
      ctx.fillText("\u25C6", 522, y);
      ctx.fillStyle = ink;
      ctx.fillText(s, 558, y);
    });

    ctx.textAlign = "center";
    // Contrasting ribbon badge matching the opposite luxury brand tone
    ctx.fillStyle = isEmerald ? "#3a2517" : "#24432e";
    ctx.fillRect(166, 982, 692, 58);
    ctx.strokeStyle = gold;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(166, 982, 692, 58);
    ctx.fillStyle = "#fbf5ea";
    ctx.font = "700 22px system-ui, -apple-system, sans-serif";
    ctx.fillText("KAKA PVC PROFILE  \u2022  WATERPROOF & TERMITE-PROOF", 512, 1012);

    ctx.fillStyle = goldBright;
    ctx.font = "700 32px Georgia, 'Times New Roman', serif";
    ctx.fillText("Shivlal Gurjar  \u2022  +91 99987 52458", 512, 1106);

    ctx.fillStyle = muted;
    ctx.font = "600 22px system-ui, -apple-system, sans-serif";
    ctx.fillText("MANJALPUR, VADODARA  \u2022  GUJARAT, INDIA", 512, 1156);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Museum-framed luxury brand advertisement wall panel embedding the real
 * Mahadev P.V.C. Furniture logo, services, partner badge, and contact info.
 */
function BrandAdWallPanel({
  position,
  rotationY = 0,
  width = 2.48,
  height = 3.06,
  variant = "walnut",
  eyebrow = "OFFICIAL SHOWROOM",
  castShadow = true,
}: {
  position: [number, number, number];
  rotationY?: number;
  width?: number;
  height?: number;
  variant?: "walnut" | "emerald" | "ivory";
  eyebrow?: string;
  castShadow?: boolean;
}) {
  const posterTex = useMemo(() => createBrandAdTexture({ variant, eyebrow }), [variant, eyebrow]);

  useEffect(() => {
    let active = true;
    void loadSharedMahadevLogo().then((img) => {
      if (!active || !img) return;
      const updated = createBrandAdTexture({ variant, eyebrow, logoImg: img });
      const canvas = updated.image as HTMLCanvasElement;
      const targetCanvas = posterTex.image as HTMLCanvasElement;
      const ctx = targetCanvas.getContext("2d");
      if (ctx) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, targetCanvas.width, targetCanvas.height);
        ctx.drawImage(canvas, 0, 0, targetCanvas.width, targetCanvas.height);
        ctx.restore();
        posterTex.needsUpdate = true;
      }
      updated.dispose();
    });
    return () => {
      active = false;
      posterTex.dispose();
    };
  }, [posterTex, variant, eyebrow]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0, 0.025]}>
        <planeGeometry args={[width - 0.14, height - 0.14]} />
        <meshBasicMaterial map={posterTex} toneMapped={false} fog={false} />
      </mesh>
      <mesh position={[0, height / 2, 0.04]} castShadow={castShadow}>
        <boxGeometry args={[width, 0.09, 0.075]} />
        <meshStandardMaterial color={INT.walnutDark} roughness={0.42} />
      </mesh>
      <mesh position={[0, -height / 2, 0.04]} castShadow={castShadow}>
        <boxGeometry args={[width, 0.09, 0.075]} />
        <meshStandardMaterial color={INT.walnutDark} roughness={0.42} />
      </mesh>
      {[-width / 2, width / 2].map((fx) => (
        <mesh key={fx} position={[fx, 0, 0.04]} castShadow={castShadow}>
          <boxGeometry args={[0.09, height + 0.09, 0.075]} />
          <meshStandardMaterial color={INT.walnutDark} roughness={0.42} />
        </mesh>
      ))}
      {[-height / 2 + 0.06, height / 2 - 0.06].map((by) => (
        <mesh key={by} position={[0, by, 0.062]}>
          <boxGeometry args={[width - 0.11, 0.022, 0.02]} />
          <meshStandardMaterial color={INT.brass} metalness={0.92} roughness={0.18} />
        </mesh>
      ))}
      <mesh position={[0, height / 2 + 0.16, 0.14]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.022, 0.022, Math.min(1.15, width * 0.56), 12]} />
        <meshStandardMaterial color={INT.brass} metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, height / 2 + 0.146, 0.14]}>
        <boxGeometry args={[Math.min(1.04, width * 0.48), 0.015, 0.02]} />
        <meshStandardMaterial color={INT.led} emissive={INT.ledEmissive} emissiveIntensity={1.7} />
      </mesh>
      {[-0.3, 0.3].map((ax) => (
        <mesh key={ax} position={[ax, height / 2 + 0.16, 0.065]}>
          <boxGeometry args={[0.022, 0.022, 0.16]} />
          <meshStandardMaterial color={INT.brass} metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Interior Hall Wall Molding, Slatted TV Feature Wall, Brand Ad Walls,
 * Brass Sconces, Warm Cove LEDs, Baseboards & Layered Foot/Area Carpets.
 */
export function InteriorHallDecor({
  teakLouverTex: _teakLouverTex,
  castShadow = true,
}: {
  teakLouverTex: THREE.CanvasTexture;
  castShadow?: boolean;
}) {
  const rugTex = useMemo(() => createAreaRugTexture(), []);
  const runnerTex = useMemo(() => createBorderedCarpetTexture(1, 2), []);
  const pbr = useMemo(() => getRealisticPBRTextures(), []);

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
        <meshStandardMaterial map={runnerTex} color="#E6DAC8" roughness={0.94} />
      </mesh>
      {/* Main Living Room Plush Bordered Area Carpet */}
      <mesh position={[-0.35, 0.053, -10.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6.9, 6.4]} />
        <meshStandardMaterial map={rugTex} color="#E5D9C7" roughness={0.96} />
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

      {/* Front-Left Foyer Wall: High-Contrast Espresso Walnut Mahadev P.V.C. Furniture Welcome Advertisement */}
      <BrandAdWallPanel
        position={[-5.85, 2.38, -2.5]}
        rotationY={Math.PI / 2}
        width={1.62}
        height={2.12}
        variant="walnut"
        eyebrow="WELCOME HOME"
        castShadow={castShadow}
      />
      <QuoteWallArtPanel
        position={[-5.85, 2.4, -8.5]}
        rotationY={Math.PI / 2}
        width={1.92}
        height={2.48}
        eyebrow="MAHADEV P.V.C. FURNITURE"
        lines={["\u201CGood furniture", "turns a house", "into a timeless", "home.\u201D"]}
        caption="CRAFTED FOR COMFORT \u2022 BUILT TO LAST"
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
        lines={["\u201CEvery corner", "deserves", "craftsmanship.\u201D"]}
        caption="PRECISION \u2022 GRACE"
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

      {/* Recessed dark espresso backing behind TV slats for real architectural shadow depth */}
      <mesh position={[5.755, 2.34, -12.5]} receiveShadow>
        <boxGeometry args={[0.04, 4.38, 5.18]} />
        <meshStandardMaterial color="#251810" roughness={0.76} />
      </mesh>
      {/* Real American Walnut Wood-Grain Vertical Louver Slats flanking the OLED TV Wall (z = -10.0..-15.0) */}
      {Array.from({ length: 22 }).map((_, i) => {
        const zPos = -10.05 - i * 0.23;
        return (
          <mesh key={i} position={[5.715, 2.34, zPos]} castShadow={castShadow} receiveShadow>
            <boxGeometry args={[0.062, 4.35, 0.072]} />
            <meshStandardMaterial
              map={pbr.walnutMap}
              bumpMap={pbr.walnutBump}
              bumpScale={0.018}
              color={i % 2 === 0 ? "#D4BEAA" : "#B0967C"}
              roughness={0.44}
              metalness={0.04}
            />
          </mesh>
        );
      })}
      {/* Brushed-brass horizontal accent rails & warm backlit TV wash */}
      {[0.65, 3.92].map((by) => (
        <mesh key={by} position={[5.685, by, -12.5]}>
          <boxGeometry args={[0.032, 0.038, 5.15]} />
          <meshStandardMaterial
            color={INT.brass}
            bumpMap={pbr.brassBump}
            bumpScale={0.003}
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>
      ))}
      {[-1.36, 1.36].map((oz) => (
        <mesh key={oz} position={[5.705, 1.68, -12.5 + oz]}>
          <boxGeometry args={[0.02, 1.48, 0.03]} />
          <meshStandardMaterial
            color={INT.led}
            emissive={INT.ledEmissive}
            emissiveIntensity={1.55}
            toneMapped={false}
          />
        </mesh>
      ))}
      <pointLight position={[5.15, 2.0, -12.5]} intensity={1.8} color="#FFDBA0" distance={6.5} />

      {/* ================= BACK WALL FLANKING STAIRCASE: VEINED TRAVERTINE BAYS + WELCOME & OFFICIAL BRAND BOARDS ================= */}
      {/* Honed veined travertine stone feature backing behind BOTH rear brand posters */}
      {([-4.05, 4.05] as const).map((bx) => (
        <group key={bx}>
          <mesh position={[bx, 2.32, -15.72]} receiveShadow>
            <boxGeometry args={[3.48, 4.38, 0.04]} />
            <meshPhysicalMaterial
              map={pbr.travertineMap}
              bumpMap={pbr.travertineBump}
              bumpScale={0.014}
              color="#EAE0D1"
              roughness={0.38}
              clearcoat={0.22}
              clearcoatRoughness={0.35}
            />
          </mesh>
          <pointLight position={[bx, 3.65, -14.7]} intensity={1.7} color="#FFDFAA" distance={5.8} />
        </group>
      ))}

      {/* Left Back Wall (centered inside 3.7m bay with generous margin): Deep Royal Emerald Welcome Ad */}
      <BrandAdWallPanel
        position={[-4.05, 2.32, -15.66]}
        width={2.22}
        height={2.76}
        variant="emerald"
        eyebrow="WELCOME TO"
        castShadow={castShadow}
      />
      <InteriorWallSconce position={[-5.48, 2.55, -15.64]} />
      <InteriorWallSconce position={[-2.62, 2.55, -15.64]} />

      {/* Right Back Wall flanking staircase (symmetrical pair, zero edge clipping): Deep Espresso Walnut Official Brand Ad */}
      <BrandAdWallPanel
        position={[4.05, 2.32, -15.66]}
        width={2.22}
        height={2.76}
        variant="walnut"
        eyebrow="OFFICIAL SHOWROOM"
        castShadow={castShadow}
      />
      <InteriorWallSconce position={[2.62, 2.55, -15.64]} />
      <InteriorWallSconce position={[5.48, 2.55, -15.64]} />

      {/* Warm Ceiling Cove LED Accent Strips + Soft Overhead Warm Hall Lighting */}
      {[-3.2, -6.5, -9.8, -13.1].map((bz) => (
        <mesh key={bz} position={[0, 4.39, bz]}>
          <boxGeometry args={[11.2, 0.022, 0.04]} />
          <meshStandardMaterial
            color={INT.led}
            emissive={INT.ledEmissive}
            emissiveIntensity={1.3}
            toneMapped={false}
          />
        </mesh>
      ))}
      <pointLight position={[0, 3.85, -10.5]} intensity={2.0} color="#FFE4B5" distance={10} />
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
  teakLouverTex: _teakLouverTex,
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
  const pbr = useMemo(() => getRealisticPBRTextures(), []);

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
            {/* Real American Walnut wood-grain solid riser */}
            <mesh position={[0, stepY - 0.02, stepZ + 0.01]} castShadow={castShadow} receiveShadow>
              <boxGeometry args={[4.42, 0.24, 0.58]} />
              <meshStandardMaterial
                map={pbr.walnutMap}
                bumpMap={pbr.walnutBump}
                bumpScale={0.014}
                color="#B59B82"
                roughness={0.46}
              />
            </mesh>
            {/* Thick beveled-style Natural Oak bullnose tread */}
            <mesh position={[0, stepY + 0.11, stepZ]} castShadow={castShadow} receiveShadow>
              <boxGeometry args={[4.52, 0.055, 0.64]} />
              <meshStandardMaterial map={oakTex} color="#D8BA92" roughness={0.44} />
            </mesh>
            {/* Rich Woven Champagne-Ivory Wool Carpet Runner wrapping Tread & Riser */}
            <mesh position={[0, stepY + 0.142, stepZ + 0.01]} receiveShadow>
              <boxGeometry args={[2.08, 0.018, 0.645]} />
              <meshStandardMaterial map={stepCarpetTex} color="#E6D9C7" roughness={0.95} />
            </mesh>
            <mesh position={[0, stepY - 0.005, stepZ + 0.305]} receiveShadow>
              <boxGeometry args={[2.08, 0.265, 0.018]} />
              <meshStandardMaterial map={stepCarpetTex} color="#E6D9C7" roughness={0.95} />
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
        <meshStandardMaterial color="#2C1D13" roughness={0.72} />
      </mesh>
      {/* Real American Walnut wood-grain vertical slats climbing along the right stairwell accent wall */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh key={i} position={[2.33, 4.1, -15.6 - i * 0.48]} receiveShadow>
          <boxGeometry args={[0.06, 7.8, 0.075]} />
          <meshStandardMaterial
            map={pbr.walnutMap}
            bumpMap={pbr.walnutBump}
            bumpScale={0.016}
            color={i % 2 === 0 ? "#D4BEAA" : "#B0967C"}
            roughness={0.46}
          />
        </mesh>
      ))}
      <pointLight position={[0, 3.8, -19.2]} intensity={1.8} color="#FFE0A6" distance={8} />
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
  marbleTex: _marbleTex,
  teakLouverTex: _teakLouverTex,
  castShadow = true,
}: {
  marbleTex: THREE.CanvasTexture;
  teakLouverTex: THREE.CanvasTexture;
  castShadow?: boolean;
}) {
  const suiteRugTex = useMemo(() => createAreaRugTexture(), []);
  const pbr = useMemo(() => getRealisticPBRTextures(), []);

  useEffect(() => {
    return () => {
      suiteRugTex.dispose();
    };
  }, [suiteRugTex]);

  return (
    <group name="upper-suite-feature-wall">
      {/* Center Honed Veined Travertine Architectural Slab */}
      <mesh position={[0, 2.28, -39.55]} receiveShadow>
        <boxGeometry args={[4.6, 4.38, 0.08]} />
        <meshPhysicalMaterial
          map={pbr.travertineMap}
          bumpMap={pbr.travertineBump}
          bumpScale={0.015}
          color="#EDE3D5"
          roughness={0.34}
          metalness={0.04}
          clearcoat={0.28}
          clearcoatRoughness={0.32}
        />
      </mesh>
      {/* Brushed Champagne-Brass Perimeter Channels & Concealed Vertical Halo LEDs */}
      {[-2.32, 2.32].map((bx) => (
        <group key={bx}>
          <mesh position={[bx, 2.28, -39.49]}>
            <boxGeometry args={[0.045, 4.42, 0.05]} />
            <meshStandardMaterial
              color={INT.brass}
              bumpMap={pbr.brassBump}
              bumpScale={0.003}
              metalness={0.92}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[bx + (bx < 0 ? -0.04 : 0.04), 2.28, -39.53]}>
            <boxGeometry args={[0.026, 4.34, 0.03]} />
            <meshStandardMaterial
              color={INT.led}
              emissive={INT.ledEmissive}
              emissiveIntensity={1.45}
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

      {/* Flagship Dead-Center Mahadev P.V.C. Furniture Information Poster on Marble Focal Wall */}
      <BrandAdWallPanel
        position={[0, 2.55, -39.48]}
        width={2.28}
        height={2.82}
        variant="walnut"
        eyebrow="OFFICIAL SHOWROOM"
        castShadow={castShadow}
      />

      {/* Warm Architectural Sconces + Real Soft Golden Wall-Wash Light Pools */}
      <InteriorWallSconce position={[-1.95, 2.75, -39.49]} />
      <InteriorWallSconce position={[1.95, 2.75, -39.49]} />
      <pointLight position={[0, 3.65, -38.45]} intensity={2.2} color="#FFE0A6" distance={6.5} />

      {/* Left & Right Real Walnut-Grain Fluted Louver Wings with Travertine Display Niches */}
      {[-4.15, 4.15].map((wx) => (
        <group key={wx}>
          {/* Deep recessed espresso backing behind walnut slats for crisp architectural contrast */}
          <mesh position={[wx, 2.28, -39.54]} receiveShadow>
            <boxGeometry args={[3.45, 4.38, 0.06]} />
            <meshStandardMaterial color="#2C1D13" roughness={0.72} />
          </mesh>
          {/* Real American Walnut Wood-Grain Vertical Louver Slats */}
          {Array.from({ length: 15 }).map((_, i) => {
            const sx = wx - 1.54 + i * 0.22;
            return (
              <mesh key={i} position={[sx, 2.28, -39.47]} castShadow={castShadow} receiveShadow>
                <boxGeometry args={[0.068, 4.32, 0.092]} />
                <meshStandardMaterial
                  map={pbr.walnutMap}
                  bumpMap={pbr.walnutBump}
                  bumpScale={0.018}
                  color={i % 2 === 0 ? "#D6C1AA" : "#B59C84"}
                  roughness={0.44}
                  metalness={0.04}
                />
              </mesh>
            );
          })}
          {/* Horizontal brushed-brass reveal trims */}
          {[0.88, 3.88].map((by) => (
            <mesh key={by} position={[wx, by, -39.415]}>
              <boxGeometry args={[3.46, 0.036, 0.042]} />
              <meshStandardMaterial
                color={INT.brass}
                bumpMap={pbr.brassBump}
                bumpScale={0.003}
                metalness={0.92}
                roughness={0.2}
              />
            </mesh>
          ))}
          {/* Realistic Honed Travertine Recessed Display Niche & Styled Editorial Decor */}
          <group position={[wx, 2.38, -39.41]}>
            <mesh>
              <boxGeometry args={[1.55, 1.48, 0.08]} />
              <meshStandardMaterial
                map={pbr.walnutMap}
                bumpMap={pbr.walnutBump}
                bumpScale={0.014}
                color="#8A725B"
                roughness={0.48}
              />
            </mesh>
            <mesh position={[0, 0, 0.042]}>
              <planeGeometry args={[1.38, 1.32]} />
              <meshStandardMaterial
                map={pbr.travertineMap}
                bumpMap={pbr.travertineBump}
                bumpScale={0.01}
                color="#DFD3C2"
                roughness={0.56}
              />
            </mesh>
            {/* Middle floating walnut shelf with warm recessed LED down-wash */}
            <mesh position={[0, -0.02, 0.095]} castShadow={castShadow}>
              <boxGeometry args={[1.42, 0.048, 0.22]} />
              <meshStandardMaterial
                map={pbr.walnutMap}
                bumpMap={pbr.walnutBump}
                bumpScale={0.014}
                color="#B59C84"
                roughness={0.42}
              />
            </mesh>
            <mesh position={[0, 0.63, 0.09]}>
              <boxGeometry args={[1.36, 0.02, 0.028]} />
              <meshStandardMaterial
                color={INT.led}
                emissive={INT.ledEmissive}
                emissiveIntensity={1.6}
                toneMapped={false}
              />
            </mesh>
            <pointLight
              position={[0, 0.45, 0.28]}
              intensity={0.95}
              color="#FFDBA0"
              distance={2.6}
            />
            {/* Upper Shelf: Ceramic vase with real alpha-cutout olive sprig + brass sculpture */}
            <mesh position={[-0.3, 0.14, 0.12]} castShadow={castShadow}>
              <cylinderGeometry args={[0.055, 0.088, 0.28, 22]} />
              <meshStandardMaterial color="#EFE7DA" roughness={0.28} />
            </mesh>
            <mesh position={[-0.3, 0.36, 0.12]} rotation={[0, 0.22, -0.1]}>
              <planeGeometry args={[0.28, 0.32]} />
              <meshStandardMaterial
                map={pbr.oliveBranchMap}
                alphaTest={0.35}
                side={THREE.DoubleSide}
                roughness={0.72}
              />
            </mesh>
            <mesh position={[0.28, 0.09, 0.12]} castShadow={castShadow}>
              <cylinderGeometry args={[0.11, 0.085, 0.16, 22]} />
              <meshStandardMaterial
                color={INT.brass}
                bumpMap={pbr.brassBump}
                bumpScale={0.002}
                metalness={0.9}
                roughness={0.2}
              />
            </mesh>
            {/* Lower Shelf: Stacked hardcover linen design books + ribbed stone vessel */}
            <mesh position={[-0.24, -0.58, 0.12]} castShadow={castShadow}>
              <boxGeometry args={[0.38, 0.055, 0.2]} />
              <meshStandardMaterial color="#2F4E37" roughness={0.76} />
            </mesh>
            <mesh position={[-0.22, -0.528, 0.12]} castShadow={castShadow}>
              <boxGeometry args={[0.32, 0.048, 0.18]} />
              <meshStandardMaterial color="#E5D8C5" roughness={0.74} />
            </mesh>
            <mesh position={[0.28, -0.46, 0.12]} castShadow={castShadow}>
              <cylinderGeometry args={[0.068, 0.095, 0.32, 22]} />
              <meshStandardMaterial color="#D5C4AE" roughness={0.36} />
            </mesh>
          </group>
        </group>
      ))}

      {/* Full-Width Dark Walnut Baseboard & Upper Warm Cove LED */}
      <mesh position={[0, 0.09, -39.46]}>
        <boxGeometry args={[12.0, 0.18, 0.08]} />
        <meshStandardMaterial
          map={pbr.walnutMap}
          bumpMap={pbr.walnutBump}
          bumpScale={0.01}
          color="#6B523E"
          roughness={0.46}
        />
      </mesh>
      <mesh position={[0, 4.42, -39.42]}>
        <boxGeometry args={[11.6, 0.032, 0.06]} />
        <meshStandardMaterial
          color={INT.led}
          emissive={INT.ledEmissive}
          emissiveIntensity={1.4}
          toneMapped={false}
        />
      </mesh>

      {/* Enriched Side Walls: Recessed Travertine Panels, Walnut Pilasters & Brass Sconces */}
      {([-5.86, 5.86] as const).map((sideX) => {
        const inward = sideX < 0 ? 1 : -1;
        const rotY = sideX < 0 ? Math.PI / 2 : -Math.PI / 2;
        return (
          <group key={sideX}>
            <WallMoldingPanel position={[sideX, 2.28, -37.8]} rotationY={rotY} width={2.3} height={3.2} />
            <mesh position={[sideX + inward * 0.015, 2.28, -37.8]} rotation={[0, rotY, 0]} receiveShadow>
              <planeGeometry args={[2.02, 2.94]} />
              <meshStandardMaterial
                map={pbr.travertineMap}
                bumpMap={pbr.travertineBump}
                bumpScale={0.01}
                color="#E5DACB"
                roughness={0.55}
              />
            </mesh>
            {[-1.32, 1.32].map((dz) => (
              <mesh key={dz} position={[sideX + inward * 0.03, 2.28, -37.8 + dz]} rotation={[0, rotY, 0]}>
                <boxGeometry args={[0.14, 4.38, 0.05]} />
                <meshStandardMaterial
                  map={pbr.walnutMap}
                  bumpMap={pbr.walnutBump}
                  bumpScale={0.014}
                  color="#967B62"
                  roughness={0.46}
                />
              </mesh>
            ))}
            <InteriorWallSconce position={[sideX + inward * 0.04, 2.6, -37.8]} rotationY={rotY} />
          </group>
        );
      })}

      {/* Richer Luxury Bordered Cream/Walnut/Gold Wool Lounge Carpet */}
      <mesh position={[0, 0.014, -35.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6.4, 5.4]} />
        <meshStandardMaterial map={suiteRugTex} color="#E6DDD0" roughness={0.96} />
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
      {/* Warm natural woven linen drum shade with brushed-brass trim rings */}
      <mesh position={[0, 1.56, 0]} castShadow={castShadow}>
        <cylinderGeometry args={[0.195, 0.245, 0.34, 28]} />
        <meshStandardMaterial
          color="#EDE0CB"
          emissive="#E8B464"
          emissiveIntensity={0.48}
          roughness={0.88}
        />
      </mesh>
      <mesh position={[0, 1.73, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.196, 0.008, 10, 28]} />
        <meshStandardMaterial color={INT.brass} metalness={0.92} roughness={0.18} />
      </mesh>
      <mesh position={[0, 1.39, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.246, 0.008, 10, 28]} />
        <meshStandardMaterial color={INT.brass} metalness={0.92} roughness={0.18} />
      </mesh>
      <pointLight position={[0, 1.36, 0]} intensity={0.85} color="#FFD696" distance={3.8} />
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
