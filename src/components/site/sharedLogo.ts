// Shared cached logo loader so every poster & entrance sign reuses ONE lightweight image download
// Kept in its own pure module so React Fast Refresh & Vite HMR stay clean across 3D scene edits.
let sharedLogoImg: HTMLImageElement | null = null;
let sharedLogoPromise: Promise<HTMLImageElement | null> | null = null;

export function loadSharedMahadevLogo(): Promise<HTMLImageElement | null> {
  if (sharedLogoImg) return Promise.resolve(sharedLogoImg);
  if (typeof window === "undefined") return Promise.resolve(null);
  if (!sharedLogoPromise) {
    sharedLogoPromise = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        sharedLogoImg = img;
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = "/images/mahadev_pvc_furniture_logo_splash.webp";
    });
  }
  return sharedLogoPromise;
}
