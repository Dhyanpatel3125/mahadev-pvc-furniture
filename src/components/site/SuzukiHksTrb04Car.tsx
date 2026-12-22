import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import * as THREE from "three";

export interface SuzukiHksTrb04CarProps {
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
  castShadow?: boolean;
}

const CAR_MODEL_URL = "/models/suzuki_hks_trb04.glb";

function createSoftCarShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 256, 512);
    ctx.save();
    ctx.scale(1, 2);
    const g = ctx.createRadialGradient(128, 128, 22, 128, 128, 122);
    g.addColorStop(0, "rgba(22, 15, 10, 0.56)");
    g.addColorStop(0.55, "rgba(22, 15, 10, 0.28)");
    g.addColorStop(1, "rgba(22, 15, 10, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * High-contrast patriotic INDIAN ARMY side-door emblem decal texture
 * designed to read razor-sharp on both left & right doors against any paint finish.
 */
function createIndianArmyDoorDecalTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 320;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, w, h);

    // Subtle rounded olive-charcoal backing plate with crisp gold border so text always pops
    const pad = 14;
    const rw = w - pad * 2;
    const rh = h - pad * 2;
    const r = 28;
    ctx.beginPath();
    ctx.moveTo(pad + r, pad);
    ctx.lineTo(pad + rw - r, pad);
    ctx.quadraticCurveTo(pad + rw, pad, pad + rw, pad + r);
    ctx.lineTo(pad + rw, pad + rh - r);
    ctx.quadraticCurveTo(pad + rw, pad + rh, pad + rw - r, pad + rh);
    ctx.lineTo(pad + r, pad + rh);
    ctx.quadraticCurveTo(pad, pad + rh, pad, pad + rh - r);
    ctx.lineTo(pad, pad + r);
    ctx.quadraticCurveTo(pad, pad, pad + r, pad);
    ctx.closePath();
    ctx.fillStyle = "rgba(38, 46, 30, 0.94)";
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#d9b566";
    ctx.stroke();

    // Inner hairline accent frame
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(245, 224, 166, 0.45)";
    ctx.strokeRect(pad + 14, pad + 14, rw - 28, rh - 28);

    // Crisp Indian Tricolor Accent Ribbon across top inside border
    const ribY = pad + 26;
    const ribH = 14;
    const ribW = rw - 88;
    const ribX = (w - ribW) / 2;
    ctx.fillStyle = "#FF9933";
    ctx.fillRect(ribX, ribY, ribW / 3, ribH);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(ribX + ribW / 3, ribY, ribW / 3, ribH);
    ctx.fillStyle = "#138808";
    ctx.fillRect(ribX + (ribW * 2) / 3, ribY, ribW / 3, ribH);

    // Small Ashoka-inspired navy chakra circle at center of white band
    ctx.beginPath();
    ctx.arc(w / 2, ribY + ribH / 2, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = "#000080";
    ctx.fill();

    // Main bold military typography: INDIAN ARMY
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    ctx.fillStyle = "#fbf5e4";
    ctx.font = "900 112px 'Arial Black', Impact, system-ui, sans-serif";
    ctx.fillText("INDIAN ARMY", w / 2, 164);
    ctx.restore();

    // Subtle flanking golden 5-point stars
    const drawStar = (sx: number, sy: number, outerR: number) => {
      ctx.save();
      ctx.fillStyle = "#f0c869";
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? outerR : outerR * 0.44;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const px = sx + Math.cos(a) * rad;
        const py = sy + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };
    drawStar(86, 164, 24);
    drawStar(w - 86, 164, 24);

    // Bottom motto line
    ctx.fillStyle = "#f0c869";
    ctx.font = "700 28px system-ui, -apple-system, sans-serif";
    ctx.fillText("\u2605  SERVICE BEFORE SELF  \u2605", w / 2, 248);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  return tex;
}

/**
 * 2019 Suzuki HKS TRB-04 GLB (`2.48 MB`) mounted on the driveway pad with
 * raycast-fitted crisp INDIAN ARMY side-door emblem plates on both left & right doors.
 */
export function SuzukiHksTrb04Car({
  position = [8.2, -0.205, 12.6],
  rotationY = -0.68,
  scale = 1.04,
  castShadow = true,
}: SuzukiHksTrb04CarProps) {
  const { scene } = useGLTF(CAR_MODEL_URL);

  const shadowTex = useMemo(() => createSoftCarShadowTexture(), []);
  const decalTex = useMemo(() => createIndianArmyDoorDecalTexture(), []);

  useEffect(() => {
    return () => {
      shadowTex.dispose();
      decalTex.dispose();
    };
  }, [shadowTex, decalTex]);

  const { carScene, rightDoorX, leftDoorX, doorY, doorZ } = useMemo(() => {
    const cloned = scene.clone(true);
    const bodyMeshes: THREE.Mesh[] = [];

    cloned.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const mat = obj.material;
      const mats = Array.isArray(mat) ? mat : [mat];
      const isGlass = mats.some((m) => /glass/i.test(m.name || ""));
      const isWheel = /FL_|FR_|RL_|RR_/i.test(obj.name || "");

      obj.castShadow = castShadow && !isGlass;
      obj.receiveShadow = !isGlass;
      if (!isGlass && !isWheel) bodyMeshes.push(obj);
    });

    cloned.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(cloned);
    const offsetY = Number.isFinite(box.min.y) ? -box.min.y : 0;
    cloned.position.y += offsetY;
    cloned.updateMatrixWorld(true);

    // Raycast onto actual outer left & right body door panels so INDIAN ARMY decals sit flush
    const targetZ = 0.08;
    const targetY = 0.62;
    const ray = new THREE.Raycaster();
    let rX = 0.92;
    let lX = -0.92;

    if (bodyMeshes.length > 0) {
      ray.set(new THREE.Vector3(2.4, targetY, targetZ), new THREE.Vector3(-1, 0, 0));
      const rightHits = ray.intersectObjects(bodyMeshes, false);
      if (rightHits[0]) rX = rightHits[0].point.x + 0.025;

      ray.set(new THREE.Vector3(-2.4, targetY, targetZ), new THREE.Vector3(1, 0, 0));
      const leftHits = ray.intersectObjects(bodyMeshes, false);
      if (leftHits[0]) lX = leftHits[0].point.x - 0.025;
    }

    return {
      carScene: cloned,
      rightDoorX: rX,
      leftDoorX: lX,
      doorY: targetY,
      doorZ: targetZ,
    };
  }, [scene, castShadow]);

  return (
    <group position={position} rotation={[0, rotationY, 0]} name="suzuki-hks-trb04-indian-army">
      {/* Soft radial contact shadow oval grounding chassis & tires */}
      <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.95 * scale, 5.2 * scale]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} />
      </mesh>

      <group scale={scale}>
        <primitive object={carScene} />

        {/* Right Side Door (+X): INDIAN ARMY Emblem Plate (reads cleanly left-to-right) */}
        <mesh
          position={[rightDoorX, doorY, doorZ]}
          rotation={[0, Math.PI / 2, 0]}
          name="indian-army-door-right"
        >
          <planeGeometry args={[0.98, 0.31]} />
          <meshBasicMaterial
            map={decalTex}
            transparent
            toneMapped={false}
            fog={false}
            polygonOffset
            polygonOffsetFactor={-2}
          />
        </mesh>

        {/* Left Side Door (-X): INDIAN ARMY Emblem Plate (reads cleanly left-to-right) */}
        <mesh
          position={[leftDoorX, doorY, doorZ]}
          rotation={[0, -Math.PI / 2, 0]}
          name="indian-army-door-left"
        >
          <planeGeometry args={[0.98, 0.31]} />
          <meshBasicMaterial
            map={decalTex}
            transparent
            toneMapped={false}
            fog={false}
            polygonOffset
            polygonOffsetFactor={-2}
          />
        </mesh>
      </group>
    </group>
  );
}
