export type QualityTier = "high" | "balanced" | "performance";

export interface QualityPreset {
  tier: QualityTier;
  maxDpr: number;
  antialias: boolean;
  shadows: boolean;
  shadowMapSize: number;
  contactShadows: boolean;
  envResolution: number;
  sparklesCount: number;
  textureSize: 256 | 512;
  anisotropy: number;
}

export const QUALITY_PRESETS: Record<QualityTier, QualityPreset> = {
  high: {
    tier: "high",
    maxDpr: 1.5,
    antialias: true,
    shadows: true,
    shadowMapSize: 2048,
    contactShadows: true,
    envResolution: 128,
    sparklesCount: 70,
    textureSize: 512,
    anisotropy: 8,
  },
  balanced: {
    tier: "balanced",
    maxDpr: 1.25,
    antialias: true,
    shadows: true,
    shadowMapSize: 1024,
    contactShadows: true,
    envResolution: 64,
    sparklesCount: 36,
    textureSize: 256,
    anisotropy: 4,
  },
  performance: {
    tier: "performance",
    maxDpr: 1.0,
    antialias: false,
    shadows: false,
    shadowMapSize: 512,
    contactShadows: false,
    envResolution: 32,
    sparklesCount: 0,
    textureSize: 256,
    anisotropy: 1,
  },
};

let cachedWebGLSupport: boolean | null = null;
let cachedQualityTier: QualityTier | null = null;

function releaseTempContext(gl: WebGLRenderingContext | WebGL2RenderingContext | null) {
  try {
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    // Ignore extension unavailability
  }
}

export function checkWebGLSupport(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  if (!("WebGLRenderingContext" in window)) {
    cachedWebGLSupport = false;
    return false;
  }
  let gl: WebGLRenderingContext | WebGL2RenderingContext | null = null;
  try {
    const canvas = document.createElement("canvas");
    gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    cachedWebGLSupport = Boolean(gl);
    return cachedWebGLSupport;
  } catch {
    cachedWebGLSupport = false;
    return false;
  } finally {
    releaseTempContext(gl);
  }
}

/**
 * Selects the initial rendering tier based on viewport, CPU cores, device memory,
 * and WebGL2 availability while preserving full high quality on capable desktops.
 */
export function detectInitialQuality(): QualityTier {
  if (typeof window === "undefined") return "high";
  if (cachedQualityTier !== null) return cachedQualityTier;

  const isSmallScreen = window.matchMedia("(max-width: 767px)").matches;
  const isTablet = window.matchMedia("(min-width: 768px) and (max-width: 1024px)").matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as { deviceMemory?: number }).deviceMemory;

  let hasWebGL2 = false;
  let isSoftwareRenderer = false;
  if ("WebGLRenderingContext" in window) {
    let gl: WebGLRenderingContext | WebGL2RenderingContext | null = null;
    try {
      const canvas = document.createElement("canvas");
      const gl2 = canvas.getContext("webgl2");
      hasWebGL2 = Boolean(gl2);
      gl = gl2 ?? canvas.getContext("webgl");
      if (gl) {
        const dbg = gl.getExtension("WEBGL_debug_renderer_info");
        if (dbg) {
          const renderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? "").toLowerCase();
          isSoftwareRenderer =
            renderer.includes("swiftshader") ||
            renderer.includes("llvmpipe") ||
            renderer.includes("software");
        }
      }
    } catch {
      hasWebGL2 = false;
    } finally {
      releaseTempContext(gl);
    }
  }

  let tier: QualityTier = "high";
  if (isSoftwareRenderer || !hasWebGL2 || (memory !== undefined && memory <= 2) || cores <= 2) {
    tier = "performance";
  } else if (isSmallScreen) {
    tier = (memory !== undefined && memory <= 3) || cores <= 4 ? "performance" : "balanced";
  } else if (isTablet || cores <= 4) {
    tier = "balanced";
  }

  cachedQualityTier = tier;
  return tier;
}

export function downgradeQualityTier(current: QualityTier): QualityTier {
  if (current === "high") return "balanced";
  if (current === "balanced") return "performance";
  return "performance";
}
