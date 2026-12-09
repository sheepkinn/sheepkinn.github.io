import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { ArrowLeft, ArrowRight, ChevronDown, Download, Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ARTWORKS } from "@/data/artwork-gallery";
import type { ArtworkOrigin } from "./InfiniteGrid";
import { cn } from "@/lib/utils";

const N = ARTWORKS.length;
const mod = (n: number) => ((n % N) + N) % N;
const easing = "cubic-bezier(0.23, 0.75, 0.35, 1)";
const viewportZoom = () => Number(getComputedStyle(document.documentElement).zoom) || 1;
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function revealWords(text: string) {
  return text.split(/(\s+)/).map((part, index) =>
    /^\s+$/.test(part) ? (
      part
    ) : (
      <span
        key={index}
        className="artwork-gallery-story-word"
        style={{ "--word-delay": `${Math.round(100 * Math.sqrt(index / 2))}ms` } as CSSProperties}
      >
        {part}
      </span>
    ),
  );
}

function measure() {
  const { innerWidth: width, innerHeight: height } = window;
  const zoom = viewportZoom();
  const h = Math.max(80, Math.min(height - 200, ((width - 60) * 4) / 3));
  return {
    w: (h * 0.75) / zoom,
    h: h / zoom,
    gap: (width / height <= 0.75 ? 16 : 32) / zoom,
    top: (height - h) / (2 * zoom),
  };
}

export function DetailViewer({
  origin,
  onClose,
}: {
  origin: ArtworkOrigin | { index: number };
  onClose: () => void;
}) {
  const [pos, setPos] = useState(origin.index);
  const [flipped, setFlipped] = useState(false);
  const [storyPosition, setStoryPosition] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [size, setSize] = useState(measure);
  const rootRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLButtonElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const openingRef = useRef<Animation | null>(null);
  const closingRef = useRef(false);
  const swipe = useRef<{ x: number; y: number; pointerId: number; fromStory: boolean } | null>(null);
  const suppressClick = useRef(false);
  const index = mod(pos);
  const art = ARTWORKS[index]!;

  const toggleStory = useCallback(() => {
    setStoryPosition(pos);
    setFlipped((current) => !current);
    setMenuOpen(false);
  }, [pos]);

  useEffect(() => {
    const resize = () => setSize(measure());
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const go = useCallback((d: number) => {
    setFlipped(false);
    setMenuOpen(false);
    setPos((p) => p + d);
  }, []);
  const jump = (i: number) => go(((i - index + N + N / 2) % N) - N / 2);

  const close = useCallback(async () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    setFlipped(false);
    setMenuOpen(false);
    openingRef.current?.cancel();
    const duration = reduced() ? 0 : 640;
    const fade = rootRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration,
      easing,
      fill: "forwards",
    });
    const center = centerRef.current;
    if (center && "rect" in origin && index === origin.index) {
      const rect = origin.element.isConnected
        ? origin.element.getBoundingClientRect()
        : origin.rect;
      const current = center.getBoundingClientRect();
      const zoom = viewportZoom();
      const animation = center.animate(
        [
          { transform: "none" },
          {
            transform: `translate(${(rect.x - current.x) / zoom}px, ${(rect.y - current.y) / zoom}px) scale(${rect.width / current.width}, ${rect.height / current.height})`,
          },
        ],
        { duration, easing, fill: "forwards" },
      );
      await animation.finished.catch(() => {});
    } else await fade?.finished.catch(() => {});
    onClose();
    requestAnimationFrame(() => {
      if ("element" in origin && origin.element.isConnected)
        origin.element.focus({ preventScroll: true });
    });
  }, [index, onClose, origin]);

  useLayoutEffect(() => {
    const center = centerRef.current;
    if (!center || !("rect" in origin)) return;
    const destination = center.getBoundingClientRect();
    const rect = origin.rect;
    const zoom = viewportZoom();
    openingRef.current = center.animate(
      [
        {
          transform: `translate(${(rect.x - destination.x) / zoom}px, ${(rect.y - destination.y) / zoom}px) scale(${rect.width / destination.width}, ${rect.height / destination.height})`,
        },
        { transform: "none" },
      ],
      { duration: reduced() ? 0 : 680, easing },
    );
    return () => openingRef.current?.cancel();
  }, [origin]);

  useEffect(() => {
    if (flipped) {
      if (storyRef.current) storyRef.current.scrollTop = 0;
      storyRef.current?.focus({ preventScroll: true });
    } else {
      frontRef.current?.focus({ preventScroll: true });
    }
  }, [flipped, index]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (closing || menuOpen || e.defaultPrevented) return;
      if (e.key === "Tab") {
        const nodes = [
          ...(rootRef.current?.querySelectorAll<HTMLElement>(
            'button:not(:disabled), a[href], [tabindex="0"]',
          ) ?? []),
        ].filter((el) => el.tabIndex >= 0 && !el.closest("[inert]"));
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
        return;
      }
      if (e.key === "Escape") {
        if (flipped) {
          setFlipped(false);
          frontRef.current?.focus({ preventScroll: true });
        } else void close();
      } else if (!flipped && e.key === "ArrowRight") go(1);
      else if (!flipped && e.key === "ArrowLeft") go(-1);
      else if (e.key.toLowerCase() === "i") toggleStory();
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [close, closing, flipped, go, menuOpen, toggleStory]);

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      data-lenis-prevent=""
      aria-label={`${art.title} — artwork and story`}
      className={cn(
        "artwork-gallery-viewer fixed inset-0 z-[100] overflow-clip",
        flipped && "is-reading",
        closing && "is-closing",
      )}
      style={{ "--artwork-theme": art.theme } as CSSProperties}
      onPointerDownCapture={() => {
        suppressClick.current = false;
      }}
      onClick={(e) => {
        if (closing || menuOpen || (suppressClick.current && e.detail !== 0)) return;
        if (
          !(e.target instanceof Element) ||
          e.target.closest("button, a, article, [data-artwork-gallery-controls]")
        )
          return;
        if (flipped) setFlipped(false);
        else void close();
      }}
    >
      <div
        className="artwork-gallery-viewer-backdrop pointer-events-none absolute inset-0"
        aria-hidden
      />
      <div className="absolute inset-x-0 top-6 z-10 flex justify-center">
        <Button
          variant="secondary"
          size="lg"
          className="artwork-gallery-back px-5 text-[15px]"
          onClick={() => void close()}
          aria-label="返回作品墙"
        >
          <ArrowLeft />
          返回作品墙
        </Button>
      </div>
      <div
        className="artwork-gallery-viewer-stage absolute inset-x-0 touch-pan-y"
        style={{ top: size.top, height: size.h }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          swipe.current = {
            x: e.clientX,
            y: e.clientY,
            pointerId: e.pointerId,
            fromStory: e.target instanceof Element && Boolean(e.target.closest("article")),
          };
        }}
        onPointerMove={(e) => {
          const s = swipe.current;
          if (s && Math.hypot(e.clientX - s.x, e.clientY - s.y) > 8) suppressClick.current = true;
        }}
        onPointerCancel={() => {
          swipe.current = null;
          suppressClick.current = true;
        }}
        onPointerUp={(e) => {
          const s = swipe.current;
          swipe.current = null;
          if (!s || s.pointerId !== e.pointerId || s.fromStory) return;
          const dx = e.clientX - s.x;
          const dy = e.clientY - s.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
          else if (dy > 70 && Math.abs(dy) > Math.abs(dx)) {
            if (flipped) setFlipped(false);
            else void close();
          }
        }}
      >
        {Array.from({ length: N }, (_, i) => i - Math.floor(N / 2)).map((offset) => {
          const k = pos + offset;
          const a = ARTWORKS[mod(k)]!;
          const isCenter = offset === 0;
          const isStoryOpen = isCenter && flipped;
          return (
            <div
              key={k}
              className={cn(
                "artwork-gallery-viewer-slide absolute top-0 left-1/2",
                isCenter ? "artwork-gallery-current" : "artwork-gallery-neighbor",
              )}
              style={{
                width: size.w,
                height: size.h,
                transform: `translateX(${-size.w / 2 + offset * (size.w + size.gap)}px)`,
                perspective: "1600px",
              }}
            >
              <div
                ref={isCenter ? centerRef : undefined}
                className="artwork-gallery-zoom h-full w-full"
              >
                <div
                  className={cn(
                    "artwork-gallery-flipper relative h-full w-full",
                    isStoryOpen && "is-flipped",
                  )}
                >
                  <button
                    ref={isCenter ? frontRef : undefined}
                    type="button"
                    tabIndex={isCenter ? 0 : -1}
                    className="artwork-gallery-artwork absolute inset-0 h-full w-full rounded-[3px] backface-hidden"
                    aria-label={isCenter ? `阅读 ${a.title}` : `查看 ${a.title}`}
                    aria-expanded={isCenter ? flipped : undefined}
                    aria-controls={isCenter ? "artwork-story" : undefined}
                    inert={isStoryOpen}
                    onClick={(e) => {
                      if ((suppressClick.current && e.detail !== 0) || closing) return;
                      if (isCenter) toggleStory();
                      else go(offset);
                    }}
                  >
                    <img
                      src={a.image}
                      alt={a.title}
                      width={a.width}
                      height={a.height}
                      draggable={false}
                      className="pointer-events-none h-full w-full rounded-[3px] object-contain select-none"
                    />
                  </button>
                  {(isCenter || storyPosition === k) && (
                    <article
                      id={isCenter ? "artwork-story" : undefined}
                      ref={isCenter ? storyRef : undefined}
                      tabIndex={isStoryOpen ? 0 : -1}
                      aria-label={`Story of ${a.title}`}
                      aria-hidden={!isStoryOpen}
                      inert={!isStoryOpen}
                      className="artwork-gallery-story absolute inset-0 cursor-pointer overflow-y-auto backface-hidden"
                      onClick={(event) => {
                        if (
                          !isStoryOpen || closing || suppressClick.current ||
                          (event.target instanceof Element && event.target.closest("a"))
                        ) return;
                        const selection = document.getSelection();
                        if (
                          selection &&
                          !selection.isCollapsed &&
                          event.currentTarget.contains(selection.anchorNode)
                        ) return;
                        setFlipped(false);
                      }}
                      onKeyDown={(event) => {
                        if (!isStoryOpen || closing || event.target !== event.currentTarget) return;
                        if (event.key !== "Enter" && event.key !== " ") return;
                        event.preventDefault();
                        setFlipped(false);
                      }}
                    >
                      <h2 className="artwork-gallery-story-title">{revealWords(a.title)}</h2>
                      <div className="artwork-gallery-story-copy">
                        {a.story.map((p, i) => (
                          <p key={i}>{revealWords(p)}</p>
                        ))}
                      </div>
                      <p className="artwork-gallery-story-meta">
                        <time dateTime={a.date}>{a.date}</time>
                        {" · "}
                        <a className="underline" href={a.sourceUrl} target="_blank" rel="noreferrer">
                          查看 X 原帖 ↗
                        </a>
                      </p>
                    </article>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="artwork-gallery-viewer-bar absolute inset-x-0 bottom-0 flex h-[100px] items-center justify-center px-3">
        <div className="flex max-w-full items-center gap-2" data-artwork-gallery-controls>
          <Button
            variant="secondary"
            disabled={flipped || closing}
            onClick={() => go(-1)}
            aria-label="上一幅"
          >
            <ArrowLeft />
            <span className="hidden sm:inline">上一幅</span>
          </Button>
          <Popover open={menuOpen} onOpenChange={setMenuOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="secondary"
                disabled={flipped || closing}
                className="w-[38vw] max-w-[280px] min-w-0 justify-between"
                aria-label="选择作品"
              >
                <span className="truncate">{art.title}</span>
                <ChevronDown />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              side="top"
              sideOffset={8}
              className="artwork-gallery-artwork-menu z-[110] max-h-[65dvh] w-[280px] overflow-y-auto rounded-[3px] border-border bg-[#202722] text-white p-1 backdrop-blur-xl"
            >
              {ARTWORKS.map((a, i) => (
                <button
                  key={a.id}
                  onClick={() => {
                    jump(i);
                    setMenuOpen(false);
                  }}
                  aria-current={i === index ? "true" : undefined}
                  className={cn(
                    "flex w-full cursor-pointer rounded-sm px-2 py-1.5 text-left text-sm hover:bg-white/15 focus-visible:bg-white/15",
                    i === index && "bg-white/20",
                  )}
                >
                  {a.title}
                </button>
              ))}
            </PopoverContent>
          </Popover>
          <Button
            variant={flipped ? "default" : "secondary"}
            size="icon"
            onClick={toggleStory}
            disabled={closing}
            aria-label={flipped ? "返回画作" : "阅读作品文字"}
            aria-pressed={flipped}
            aria-controls="artwork-story"
          >
            {flipped ? <X /> : <Info />}
          </Button>
          <Button variant="secondary" size="icon" asChild>
            <a
              href={art.image}
              download={`sheepkinn-${art.id}.jpg`}
              aria-label={`Download '${art.title}'`}
            >
              <Download />
            </a>
          </Button>
          <Button
            variant="secondary"
            disabled={flipped || closing}
            onClick={() => go(1)}
            aria-label="下一幅"
          >
            <span className="hidden sm:inline">下一幅</span>
            <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
