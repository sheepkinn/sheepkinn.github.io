import { useEffect, useState } from "react";

const paletteCache = new Map<string, string>();

/** Sample a tiny local image; favor recurring chromatic pixels over paper/ink. */
export function usePosterTint(src: string, fallback: string) {
  const [sample, setSample] = useState<{ src: string; color: string } | null>(null);
  useEffect(() => {
    let disposed = false;
    if (paletteCache.has(src)) return;
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 32;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) return;
        context.drawImage(image, 0, 0, 32, 32);
        const pixels = context.getImageData(0, 0, 32, 32).data;
        const bins = new Map<string, { weight: number; r: number; g: number; b: number }>();
        for (let i = 0; i < pixels.length; i += 4) {
          const r = pixels[i]!,
            g = pixels[i + 1]!,
            b = pixels[i + 2]!;
          const high = Math.max(r, g, b),
            low = Math.min(r, g, b),
            saturation = high ? (high - low) / high : 0;
          if (pixels[i + 3]! < 200 || high < 40 || low > 235 || saturation < 0.13) continue;
          const key = `${r >> 5},${g >> 5},${b >> 5}`;
          const weight = 0.25 + saturation;
          const bin = bins.get(key) ?? { weight: 0, r: 0, g: 0, b: 0 };
          bin.weight += weight;
          bin.r += r * weight;
          bin.g += g * weight;
          bin.b += b * weight;
          bins.set(key, bin);
        }
        const dominant = [...bins.values()].sort((a, b) => b.weight - a.weight)[0];
        const color = dominant
          ? `rgb(${Math.round(dominant.r / dominant.weight)} ${Math.round(dominant.g / dominant.weight)} ${Math.round(dominant.b / dominant.weight)})`
          : fallback;
        paletteCache.set(src, color);
        if (!disposed) setSample({ src, color });
      } catch {
        /* Cross-origin posters use the configured theme color. */
      }
    };
    image.src = src;
    return () => {
      disposed = true;
      image.onload = null;
    };
  }, [src, fallback]);
  return paletteCache.get(src) ?? (sample?.src === src ? sample.color : fallback);
}
