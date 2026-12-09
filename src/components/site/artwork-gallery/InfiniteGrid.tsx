import { useEffect, useRef, useState } from "react";
import { ARTWORKS, artworkIndexAt } from "@/data/artwork-gallery";

export type ArtworkOrigin = { index: number; rect: DOMRect; element: HTMLElement };

type Size = {
  w: number;
  h: number;
  cardW: number;
  cardH: number;
  gap: number;
  zoom: number;
  cols: number;
  rows: number;
};

function ease(current: number, target: number, blend: number) {
  return Math.abs(target - current) < 0.001 ? target : current + (target - current) * blend;
}

// A single camera views every print. Its focal distance comes from a 45° vertical field of view.
const cameraFov = Math.PI / 4;
const focalLength = (height: number) => height / (2 * Math.tan(cameraFov / 2));

function facePoint(dx: number, dy: number, depth: number) {
  // Keep the horizontal axis level in world space, then derive the vertical axis
  // from the plane normal. Perspective foreshortens both axes on screen.
  const planarLength = Math.hypot(dx, depth);
  const length = Math.hypot(planarLength, dy);
  const rightX = depth / planarLength;
  const rightZ = dx / planarLength;
  const normalX = -dx / length;
  const normalY = -dy / length;
  const normalZ = depth / length;
  const downX = normalY * rightZ;
  const downY = planarLength / length;
  const downZ = -normalY * rightX;
  return { rightX, rightZ, downX, downY, downZ, normalX, normalY, normalZ };
}

type ArtworkTarget = Pick<ArtworkOrigin, "element" | "index">;
type PaintedTile = ReturnType<typeof facePoint> & { x: number; y: number; index: number };

function intersectTile(tile: PaintedTile, rayX: number, rayY: number, camera: number) {
  const { normalX, normalY, normalZ } = tile;
  const denominator = normalX * rayX + normalY * rayY - normalZ * camera;
  if (Math.abs(denominator) < 0.001) return null;
  const distance = (normalX * tile.x + normalY * tile.y - normalZ * camera) / denominator;
  if (distance <= 0) return null;
  const x = rayX * distance - tile.x;
  const y = rayY * distance - tile.y;
  const z = camera * (1 - distance);
  return {
    distance,
    x: x * tile.rightX + z * tile.rightZ,
    y: x * tile.downX + y * tile.downY + z * tile.downZ,
  };
}

// Keep additional artwork beyond every edge so a tilted tile can still enter the viewport.
const overscan = 2;

function measure(root: HTMLElement): Size {
  const w = root.clientWidth;
  const h = root.clientHeight;
  const zoom = root.getBoundingClientRect().width / w || 1;
  const cardW = Math.max(w * 0.2, h * 0.25);
  const cardH = (cardW * 4) / 3;
  const gap = 16 / zoom;
  const cols = Math.ceil(w / (cardW + gap)) + overscan * 2 + 1;
  const rows = Math.ceil(h / (cardH + gap)) + overscan * 2 + 1;
  return { w, h, cardW, cardH, gap, zoom, cols, rows };
}

/**
 * Endless, draggable wall of artworks. Positions are written straight to the DOM each
 * animation frame (no React re-render per frame); React only re-renders on resize.
 */
export function InfiniteGrid({
  active,
  onOpen,
}: {
  active: boolean;
  onOpen: (origin: ArtworkOrigin) => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);
  const paintedTiles = useRef(new WeakMap<HTMLDivElement, PaintedTile>());
  const pointer = useRef({
    x: 0,
    y: 0,
    inside: false,
  });
  const [size, setSize] = useState<Size | null>(null);
  const activeRef = useRef(active);
  activeRef.current = active;
  const onOpenRef = useRef(onOpen);
  onOpenRef.current = onOpen;

  const motion = useRef({ x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0 });
  const previousSize = useRef<Size | null>(null);

  useEffect(() => {
    const root = rootRef.current!;
    const update = () => {
      const next = measure(root);
      setSize((current) =>
        current?.w === next.w && current.h === next.h && current.zoom === next.zoom ? current : next,
      );
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Frame loop
  useEffect(() => {
    if (!size) return;
    const m = motion.current;
    const cellW = size.cardW + size.gap;
    const cellH = size.cardH + size.gap;
    const old = previousSize.current;
    const col = old ? Math.round(((old.w - old.cardW) / 2 - m.x) / (old.cardW + old.gap)) : 1;
    const row = old ? Math.round(((old.h - old.cardH) / 2 - m.y) / (old.cardH + old.gap)) : 1;
    m.x = m.tx = (size.w - size.cardW) / 2 - col * cellW;
    m.y = m.ty = (size.h - size.cardH) / 2 - row * cellH;
    m.vx = m.vy = 0;
    previousSize.current = size;
    let raf = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const transforms = new WeakMap<HTMLDivElement, string>();
    const root = rootRef.current!;
    const lookDepth = focalLength(size.h) / 2;
    let centeredArtwork = -1;
    let previousTime: number | undefined;
    let gazeX = 0;
    let gazeY = 0;
    const tick = (time: number) => {
      const dt = Math.min(time - (previousTime ?? time - 16.7), 40);
      previousTime = time;
      if (activeRef.current) {
        if (reducedMotion) {
          m.x = m.tx;
          m.y = m.ty;
          m.vx = m.vy = 0;
        } else {
          // Integrate a damped spring in small steps so the response stays stable on slower frames.
          const steps = Math.max(1, Math.ceil(dt / 8));
          const seconds = dt / (steps * 1000);
          for (let step = 0; step < steps; step++) {
            m.vx += ((m.tx - m.x) * 50 - m.vx * 8) * seconds;
            m.vy += ((m.ty - m.y) * 50 - m.vy * 8) * seconds;
            m.x += m.vx * seconds;
            m.y += m.vy * seconds;
          }
          if (Math.abs(m.tx - m.x) < 0.04 && Math.abs(m.vx) < 0.3) m.x = m.tx;
          if (Math.abs(m.ty - m.y) < 0.04 && Math.abs(m.vy) < 0.3) m.y = m.ty;
        }
      }
      const p = pointer.current;
      const halfW = size.w / 2;
      const halfH = size.h / 2;
      const followPointer = !reducedMotion && activeRef.current && p.inside;
      const turnBlend = reducedMotion ? 1 : 1 - Math.exp(-dt / 180);
      if (activeRef.current) {
        gazeX = ease(gazeX, followPointer ? p.x - halfW : 0, turnBlend);
        gazeY = ease(gazeY, followPointer ? p.y - halfH : 0, turnBlend);
      }
      const wallX = m.x;
      const wallY = m.y;
      const centerCol = Math.round((halfW - wallX - size.cardW / 2) / cellW);
      const centerRow = Math.round((halfH - wallY - size.cardH / 2) / cellH);
      const centerIndex = artworkIndexAt(centerCol, centerRow);
      if (centerIndex !== centeredArtwork) {
        centeredArtwork = centerIndex;
        const theme = ARTWORKS[centerIndex]?.theme;
        if (theme) root.style.setProperty("--gallery-paper-backdrop", theme);
      }
      const startCol = Math.floor(-wallX / cellW) - overscan;
      const startRow = Math.floor(-wallY / cellH) - overscan;
      for (let j = 0; j < size.rows; j++) {
        for (let i = 0; i < size.cols; i++) {
          const c = startCol + i;
          const r = startRow + j;
          // Keep the same DOM node for a tile until it wraps to the opposite edge.
          const slot =
            (((r % size.rows) + size.rows) % size.rows) * size.cols +
            (((c % size.cols) + size.cols) % size.cols);
          const el = cellRefs.current[slot];
          if (!el) continue;
          const tabIndex = c === centerCol && r === centerRow ? 0 : -1;
          if (el.tabIndex !== tabIndex) el.tabIndex = tabIndex;
          const px = c * cellW + wallX;
          const py = r * cellH + wallY;
          const x = px + size.cardW / 2 - halfW;
          const y = py + size.cardH / 2 - halfH;
          const plane = facePoint(x - gazeX, y - gazeY, lookDepth);
          const { rightX, rightZ, downX, downY, downZ, normalX, normalY, normalZ } = plane;
          const transform = `translate3d(${px}px, ${py}px, 0) matrix3d(${rightX},0,${rightZ},0,${downX},${downY},${downZ},0,${normalX},${normalY},${normalZ},0,0,0,0,1)`;
          const idx = artworkIndexAt(c, r);
          if (transforms.get(el) !== transform) {
            transforms.set(el, transform);
            el.style.transform = transform;
            paintedTiles.current.set(el, { ...plane, x, y, index: idx });
          }
          if (el.getAttribute("data-idx") !== String(idx)) {
            el.setAttribute("data-idx", String(idx));
            const img = el.querySelector("img");
            const art = ARTWORKS[idx];
            if (art) {
              el.setAttribute("aria-label", `查看 ${art.title}`);
              el.style.setProperty("--gallery-print-color", art.theme);
            }
            if (img && art) {
              img.src = art.image;
              img.alt = art.title;
              img.width = art.width;
              img.height = art.height;
            }
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry?.isIntersecting) {
        previousTime = undefined;
        raf = requestAnimationFrame(tick);
      }
    });
    visibility.observe(root);
    return () => {
      visibility.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [size]);

  // Input: drag, wheel, keyboard
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !size) return;
    const m = motion.current;
    const cellW = size.cardW + size.gap;
    const cellH = size.cardH + size.gap;
    const dragThreshold = 6;
    let press: {
      pointerId: number;
      x: number;
      y: number;
      dragging: boolean;
      artwork: ArtworkTarget | null;
    } | null = null;
    let wheelDistance = 0;
    let wheelAxis: "x" | "y" | undefined;
    const centerX = (size.w - size.cardW) / 2;
    const centerY = (size.h - size.cardH) / 2;
    const snap = () => {
      m.tx = centerX + Math.round((m.tx - centerX) / cellW) * cellW;
      m.ty = centerY + Math.round((m.ty - centerY) / cellH) * cellH;
    };
    const updatePointer = (e: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      pointer.current.x = ((e.clientX - rect.left) / rect.width) * size.w;
      pointer.current.y = ((e.clientY - rect.top) / rect.height) * size.h;
      pointer.current.inside = e.pointerType !== "touch";
    };
    const camera = focalLength(size.h);
    const hitPadding = 15 / size.zoom;
    const findArtwork = () => {
      // Pick the frontmost print where the pointer ray crosses its actual plane.
      const rayX = pointer.current.x - size.w / 2;
      const rayY = pointer.current.y - size.h / 2;
      let match: ArtworkTarget | null = null;
      let nearestEdge = Infinity;
      let nearestDepth = Infinity;
      for (const element of cellRefs.current) {
        if (!element) continue;
        const tile = paintedTiles.current.get(element);
        if (!tile) continue;
        const hit = intersectTile(tile, rayX, rayY, camera);
        if (!hit) continue;
        const edge = Math.max(0, Math.abs(hit.x) - size.cardW / 2, Math.abs(hit.y) - size.cardH / 2);
        if (
          edge > hitPadding || edge > nearestEdge ||
          (edge === nearestEdge && hit.distance >= nearestDepth)
        ) continue;
        match = { element, index: tile.index };
        nearestEdge = edge;
        nearestDepth = hit.distance;
      }
      return match;
    };
    const down = (e: PointerEvent) => {
      if (!activeRef.current || !e.isPrimary || e.button !== 0 || press) return;
      updatePointer(e);
      press = {
        pointerId: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        dragging: false,
        artwork: findArtwork(),
      };
      root.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!e.isPrimary) return;
      updatePointer(e);
      if (!press) {
        root.toggleAttribute("data-over-artwork", pointer.current.inside && Boolean(findArtwork()));
        return;
      }
      if (e.pointerId !== press.pointerId) return;
      const dx = e.clientX - press.x;
      const dy = e.clientY - press.y;
      if (!press.dragging) {
        if (Math.hypot(dx, dy) < dragThreshold) return;
        press.dragging = true;
        root.setAttribute("data-dragging", "true");
      }
      const gain = e.pointerType === "touch" ? 1.55 : 2.6;
      m.tx += (dx * gain) / size.zoom;
      m.ty += (dy * gain) / size.zoom;
      press.x = e.clientX;
      press.y = e.clientY;
    };
    const up = (e: PointerEvent) => {
      if (!press || e.pointerId !== press.pointerId) return;
      const { x, y, dragging, artwork } = press;
      press = null;
      root.removeAttribute("data-dragging");
      if (root.hasPointerCapture(e.pointerId)) root.releasePointerCapture(e.pointerId);
      if (dragging) {
        snap();
      } else if (
        artwork && e.type === "pointerup" && activeRef.current &&
        Math.hypot(e.clientX - x, e.clientY - y) < dragThreshold
      ) {
        onOpenRef.current({ ...artwork, rect: artwork.element.getBoundingClientRect() });
      }
    };
    const leave = () => {
      pointer.current.inside = false;
      root.removeAttribute("data-over-artwork");
    };
    const wheel = (e: WheelEvent) => {
      if (!activeRef.current || e.ctrlKey) return;
      e.preventDefault();
      const deltaX = e.shiftKey ? e.deltaX || e.deltaY : e.deltaX;
      const deltaY = e.shiftKey ? 0 : e.deltaY;
      const axis = Math.abs(deltaX) > Math.abs(deltaY) ? "x" : "y";
      const delta = (axis === "x" ? deltaX : deltaY) * (e.deltaMode === 1 ? 40 : 1);
      if (axis !== wheelAxis || Math.sign(wheelDistance) !== Math.sign(delta)) wheelDistance = 0;
      wheelAxis = axis;
      wheelDistance += delta;
      if (Math.abs(wheelDistance) < 320 && e.deltaMode !== 2) return;
      if (axis === "x") m.tx -= Math.sign(wheelDistance) * cellW;
      else m.ty -= Math.sign(wheelDistance) * cellH;
      wheelDistance = 0;
    };
    const key = (e: KeyboardEvent) => {
      if (!activeRef.current) return;
      if (e.key === "ArrowLeft") m.tx += cellW;
      else if (e.key === "ArrowRight") m.tx -= cellW;
      else if (e.key === "ArrowUp") m.ty += cellH;
      else if (e.key === "ArrowDown") m.ty -= cellH;
      else return;
      e.preventDefault();
    };

    root.addEventListener("pointerdown", down);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    root.addEventListener("pointerup", up);
    root.addEventListener("pointercancel", up);
    root.addEventListener("lostpointercapture", up);
    root.addEventListener("wheel", wheel, { passive: false });
    root.addEventListener("keydown", key);
    return () => {
      root.removeEventListener("pointerdown", down);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("pointerup", up);
      root.removeEventListener("pointercancel", up);
      root.removeEventListener("lostpointercapture", up);
      root.removeAttribute("data-dragging");
      if (press && root.hasPointerCapture(press.pointerId)) root.releasePointerCapture(press.pointerId);
      root.removeEventListener("wheel", wheel);
      root.removeEventListener("keydown", key);
    };
  }, [size]);

  const count = size ? size.cols * size.rows : 0;

  return (
    <div
      ref={rootRef}
      className="artwork-gallery-wall relative h-full touch-pinch-zoom select-none"
      role="region"
      aria-label="互动作品墙"
      aria-describedby="artwork-gallery-instructions"
      data-lenis-prevent
      tabIndex={0}
      inert={!active}
      style={{ perspective: size ? `${focalLength(size.h)}px` : "900px" }}
    >
      <div className="artwork-gallery-stage pointer-events-none absolute inset-0">
        {Array.from({ length: count }, (_, k) => (
          <div
            key={k}
            role="button"
            tabIndex={-1}
            onKeyDown={(e) => {
              if (e.key !== "Enter" && e.key !== " ") return;
              e.preventDefault();
              const element = e.currentTarget;
              const index = Number(element.dataset["idx"]);
              if (activeRef.current && Number.isInteger(index))
                onOpenRef.current({ index, rect: element.getBoundingClientRect(), element });
            }}
            ref={(el) => {
              cellRefs.current[k] = el;
            }}
            className="artwork-gallery-tile absolute left-0 top-0 will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            style={{ width: size?.cardW, height: size?.cardH }}
          >
            <img
              draggable={false}
              alt=""
              decoding="async"
              className="h-full w-full object-contain artwork-gallery-tile-image"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
