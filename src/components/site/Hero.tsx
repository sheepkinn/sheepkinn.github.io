import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useHomeReadingState } from "./HomeReadingState";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BRAND, featuredSlides as heroSlides, entryHref } from "@/data/content";
import { cn } from "@/lib/utils";
import { usePosterTint } from "@/hooks/use-poster-tint";
import { WinterBackdrop } from "./WinterBackdrop";

const pad = (n: number) => String(n).padStart(2, "0");
const AUTOPLAY_MS = 7000;

export function Hero() {
  const { heroSlide: index, setHeroSlide: setIndex } = useHomeReadingState();
  const total = heroSlides.length;
  const slide = heroSlides[index] ?? heroSlides[0];

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + total) % total),
    [total, setIndex],
  );

  const [paused, setPaused] = useState(false);
  const [waitingEntrance, setWaitingEntrance] = useState(
    () => typeof document !== "undefined" && document.documentElement.dataset.entrance === "play",
  );
  const remainingRef = useRef(AUTOPLAY_MS);
  const startedAtRef = useRef(0);

  useEffect(() => {
    heroSlides.forEach((item) => {
      const img = new Image();
      img.decoding = "async";
      img.src = item.image;
      img.decode?.().catch(() => {});
    });
  }, []);

  useEffect(() => {
    const onEntranceStart = () => setWaitingEntrance(true);
    const onEntranceEnd = () => {
      remainingRef.current = AUTOPLAY_MS;
      setIndex(0);
      setWaitingEntrance(false);
    };
    if (document.documentElement.dataset.entrance !== "play") {
      setWaitingEntrance(false);
    }
    window.addEventListener("entrance-start", onEntranceStart);
    window.addEventListener("entrance-end", onEntranceEnd);
    return () => {
      window.removeEventListener("entrance-start", onEntranceStart);
      window.removeEventListener("entrance-end", onEntranceEnd);
    };
  }, [setIndex]);

  useEffect(() => {
    remainingRef.current = AUTOPLAY_MS;
  }, [index]);

  useEffect(() => {
    if (!total || paused || waitingEntrance) return;
    const wait = Math.max(0, remainingRef.current);
    startedAtRef.current = performance.now();
    const timer = window.setTimeout(() => {
      remainingRef.current = AUTOPLAY_MS;
      go(1);
    }, wait);
    return () => {
      window.clearTimeout(timer);
      remainingRef.current = Math.max(0, wait - (performance.now() - startedAtRef.current));
    };
  }, [index, go, total, paused, waitingEntrance]);

  const tint = usePosterTint(slide?.image ?? "", "#82928f");
  if (!slide) return null;

  return (
    <section
      id="featured"
      aria-label="FEATURED · 精选"
      className="hero-masthead"
      style={{ "--poster-tint": tint } as CSSProperties}
      data-poster-tint={tint}
    >
      <WinterBackdrop />
      <div
        className="hero-layout"
        data-paused={paused || waitingEntrance ? "true" : undefined}
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") setPaused(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== "touch") setPaused(false);
        }}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
        }}
      >
        <div className="hero-stage">
          <div className="hero-frame">
            <div className="hero-poster">
              {heroSlides.map((s, i) => (
                <img
                  key={s.slug}
                  src={s.image}
                  alt={s.imageAlt ?? s.title}
                  width={1920}
                  height={1088}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  decoding="async"
                  className={cn("hero-poster-image", i === index && "is-active")}
                  style={
                    s.framing &&
                    ({
                      "--hero-image-fit": s.framing.fit,
                      "--hero-image-position": s.framing.position,
                      "--hero-image-mobile-position": s.framing.mobilePosition,
                      "--hero-image-zoom": s.framing.zoom,
                      "--hero-image-mobile-zoom": s.framing.mobileZoom,
                    } as CSSProperties)
                  }
                />
              ))}
              <div className="hero-caption-shade" aria-hidden="true" />
              <div className="hero-label">
                <a className="hero-caption" href={entryHref(slide)} key={slide.slug}>
                  <span className="hero-caption-cover">
                    <img src={slide.image} alt="" width={160} height={214} decoding="async" />
                    <span className="hero-thumb-bar" aria-hidden="true">
                      <i key={`p${index}`} className="hero-autoplay-progress animate-progress" />
                    </span>
                  </span>
                  <p className="hero-caption-kicker">
                    <span className="hero-caption-no">{pad(index + 1)}</span>
                    <span>{slide.eyebrow}</span>
                  </p>
                  <h1>{slide.title}</h1>
                  <span className="hero-caption-more">
                    阅读作品
                    <ArrowRight aria-hidden="true" />
                  </span>
                </a>
                <div className="hero-controls" role="group" aria-label="精选内容切换">
                  <button
                    type="button"
                    className="hero-step"
                    onClick={() => go(-1)}
                    aria-label="Previous slide"
                  >
                    <ArrowLeft aria-hidden="true" />
                  </button>
                  <span className="hero-count">
                    <b>{pad(index + 1)}</b>
                    <i aria-hidden="true">/</i>
                    <span>{pad(total)}</span>
                  </span>
                  <button
                    type="button"
                    className="hero-step"
                    onClick={() => go(1)}
                    aria-label="Next slide"
                  >
                    <ArrowRight aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-brand">
            <svg
              className="hero-wordmark text-[clamp(4.15rem,14.5vw,12.25rem)]"
              viewBox="0 0 1776 324"
              role="img"
              aria-label={BRAND}
            >
              <text
                x="22"
                y="288"
                textLength="1732"
                lengthAdjust="spacingAndGlyphs"
                fontFamily='"Hero Archivo Black", "Arial Black", sans-serif'
                fontSize="375"
                fontWeight="900"
                fill="#f5f1e8"
              >
                {BRAND}
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
