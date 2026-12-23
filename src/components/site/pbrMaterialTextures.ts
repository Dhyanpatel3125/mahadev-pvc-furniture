import * as THREE from "three";

export interface RealisticPBRSet {
  walnutMap: THREE.CanvasTexture;
  walnutBump: THREE.CanvasTexture;
  travertineMap: THREE.CanvasTexture;
  travertineBump: THREE.CanvasTexture;
  brassBump: THREE.CanvasTexture;
  flutedBeigeMap: THREE.CanvasTexture;
  flutedBeigeBump: THREE.CanvasTexture;
  backdropMap: THREE.CanvasTexture;
  oliveBranchMap: THREE.CanvasTexture;
}

let cachedSet: RealisticPBRSet | null = null;

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function configureRepeat(tex: THREE.CanvasTexture, rx = 1, ry = 1, srgb = true) {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 4;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function buildWalnutTextures(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const w = 512;
  const h = 512;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = w;
  colorCanvas.height = h;
  const cctx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bctx = bumpCanvas.getContext("2d")!;

  const rand = mulberry32(4217);
  const cData = cctx.createImageData(w, h);
  const bData = bctx.createImageData(w, h);

  // Rich American Walnut base with flowing vertical wood fibers & subtle dark pores
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const warp =
        Math.sin(v * Math.PI * 2.0 + Math.sin(u * Math.PI * 6) * 0.45) * 0.045 +
        Math.sin(v * Math.PI * 5.0 + u * 8.0) * 0.018;
      const rings = Math.sin((u * 14.0 + warp * 18.0) * Math.PI * 2) * 0.5 + 0.5;
      const fine = Math.sin((u * 92.0 + warp * 50.0) * Math.PI) * 0.5 + 0.5;
      const pore = rand() > 0.992 ? -0.28 : (rand() - 0.5) * 0.06;

      const t = Math.max(0, Math.min(1, rings * 0.58 + fine * 0.34 + 0.08 + pore));
      const idx = (y * w + x) * 4;

      // Warm dark walnut palette (#3E2517 -> #7C5135)
      cData.data[idx] = Math.round(62 + t * 62);
      cData.data[idx + 1] = Math.round(37 + t * 44);
      cData.data[idx + 2] = Math.round(23 + t * 30);
      cData.data[idx + 3] = 255;

      const bv = Math.max(0, Math.min(255, Math.round(95 + t * 145 + pore * 120)));
      bData.data[idx] = bv;
      bData.data[idx + 1] = bv;
      bData.data[idx + 2] = bv;
      bData.data[idx + 3] = 255;
    }
  }

  cctx.putImageData(cData, 0, 0);
  bctx.putImageData(bData, 0, 0);

  return {
    map: configureRepeat(new THREE.CanvasTexture(colorCanvas), 1, 1, true),
    bump: configureRepeat(new THREE.CanvasTexture(bumpCanvas), 1, 1, false),
  };
}

function buildTravertineTextures(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const w = 512;
  const h = 512;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = w;
  colorCanvas.height = h;
  const cctx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bctx = bumpCanvas.getContext("2d")!;

  const rand = mulberry32(9901);
  cctx.fillStyle = "#EAE1D4";
  cctx.fillRect(0, 0, w, h);
  bctx.fillStyle = "#C8C8C8";
  bctx.fillRect(0, 0, w, h);

  // Organic horizontal travertine sedimentary veins
  for (let i = 0; i < 160; i++) {
    const y = rand() * h;
    const thickness = 1 + rand() * 8;
    const alpha = 0.04 + rand() * 0.14;
    const light = rand() > 0.45;
    cctx.fillStyle = light
      ? `rgba(252, 248, 240, ${alpha})`
      : `rgba(176, 154, 128, ${alpha * 1.1})`;
    cctx.beginPath();
    cctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 64) {
      cctx.lineTo(x, y + Math.sin(x * 0.018 + i) * (2 + rand() * 4));
    }
    cctx.lineTo(w, y + thickness);
    cctx.lineTo(0, y + thickness);
    cctx.closePath();
    cctx.fill();

    bctx.fillStyle = light ? `rgba(235,235,235,${alpha})` : `rgba(115,115,115,${alpha * 1.3})`;
    bctx.fillRect(0, y, w, thickness * 0.55);
  }

  // Fine stone pores & speckles
  for (let i = 0; i < 900; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const rw = 1 + rand() * 6;
    const rh = 0.8 + rand() * 1.8;
    cctx.fillStyle = `rgba(148, 128, 106, ${0.08 + rand() * 0.14})`;
    cctx.fillRect(x, y, rw, rh);
    bctx.fillStyle = `rgba(75, 75, 75, ${0.22 + rand() * 0.25})`;
    bctx.fillRect(x, y, rw, rh);
  }

  return {
    map: configureRepeat(new THREE.CanvasTexture(colorCanvas), 1, 1, true),
    bump: configureRepeat(new THREE.CanvasTexture(bumpCanvas), 1, 1, false),
  };
}

function buildBrushedBrassBump(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const rand = mulberry32(3105);

  ctx.fillStyle = "#888888";
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y++) {
    const v = Math.round(112 + rand() * 38);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, size, 1);
  }
  return configureRepeat(new THREE.CanvasTexture(canvas), 2, 2, false);
}

function buildFlutedBeigeTextures(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const size = 256;
  const cCanvas = document.createElement("canvas");
  cCanvas.width = size;
  cCanvas.height = size;
  const cctx = cCanvas.getContext("2d")!;

  const bCanvas = document.createElement("canvas");
  bCanvas.width = size;
  bCanvas.height = size;
  const bctx = bCanvas.getContext("2d")!;

  // Subtle architectural champagne-beige matte PVC micro-fluting
  const flutes = 16;
  const fw = size / flutes;
  for (let i = 0; i < flutes; i++) {
    const x = i * fw;
    const cg = cctx.createLinearGradient(x, 0, x + fw, 0);
    cg.addColorStop(0, "#CBBBA7");
    cg.addColorStop(0.22, "#E4D8C7");
    cg.addColorStop(0.55, "#ECE2D3");
    cg.addColorStop(0.88, "#D8C9B5");
    cg.addColorStop(1, "#C2B19C");
    cctx.fillStyle = cg;
    cctx.fillRect(x, 0, fw, size);

    const bg = bctx.createLinearGradient(x, 0, x + fw, 0);
    bg.addColorStop(0, "#383838");
    bg.addColorStop(0.25, "#D8D8D8");
    bg.addColorStop(0.5, "#FFFFFF");
    bg.addColorStop(0.75, "#D8D8D8");
    bg.addColorStop(1, "#383838");
    bctx.fillStyle = bg;
    bctx.fillRect(x, 0, fw, size);
  }

  return {
    map: configureRepeat(new THREE.CanvasTexture(cCanvas), 1, 1, true),
    bump: configureRepeat(new THREE.CanvasTexture(bCanvas), 1, 1, false),
  };
}

function buildStudioBackdropTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Soft sunlit architectural studio cyclorama gradient
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.44, 40, w * 0.5, h * 0.5, w * 0.65);
  grad.addColorStop(0, "#FCF9F4");
  grad.addColorStop(0.45, "#F3ECE2");
  grad.addColorStop(0.8, "#E7DBCA");
  grad.addColorStop(1, "#D8C7B1");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function buildOliveBranchTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, w, h);

  // Delicate curved woody twig stem
  ctx.strokeStyle = "#5B4A38";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(w * 0.5, h * 0.96);
  ctx.quadraticCurveTo(w * 0.44, h * 0.52, w * 0.56, h * 0.08);
  ctx.stroke();

  // Natural narrow silver-sage olive leaves (zero cartoon circles!)
  const leaves: Array<[number, number, number, number, string]> = [
    [0.44, 0.72, -0.85, 36, "#4D6249"],
    [0.54, 0.68, 0.8, 34, "#5E7358"],
    [0.42, 0.54, -0.92, 38, "#566C51"],
    [0.55, 0.48, 0.75, 35, "#667A60"],
    [0.46, 0.34, -0.78, 32, "#4F654B"],
    [0.59, 0.28, 0.68, 30, "#6D8166"],
    [0.53, 0.14, -0.25, 28, "#5F7459"],
  ];

  for (const [lx, ly, angle, len, col] of leaves) {
    ctx.save();
    ctx.translate(lx * w, ly * h);
    ctx.rotate(angle);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.24, -len * 0.48, 0, -len);
    ctx.quadraticCurveTo(-len * 0.24, -len * 0.48, 0, 0);
    ctx.closePath();
    ctx.fill();
    // Subtle silver-green center midrib vein
    ctx.strokeStyle = "rgba(218, 226, 210, 0.45)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.lineTo(0, -len + 4);
    ctx.stroke();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function getRealisticPBRTextures(): RealisticPBRSet {
  if (cachedSet) return cachedSet;
  const walnut = buildWalnutTextures();
  const travertine = buildTravertineTextures();
  const fluted = buildFlutedBeigeTextures();
  cachedSet = {
    walnutMap: walnut.map,
    walnutBump: walnut.bump,
    travertineMap: travertine.map,
    travertineBump: travertine.bump,
    brassBump: buildBrushedBrassBump(),
    flutedBeigeMap: fluted.map,
    flutedBeigeBump: fluted.bump,
    backdropMap: buildStudioBackdropTexture(),
    oliveBranchMap: buildOliveBranchTexture(),
  };
  return cachedSet;
}
