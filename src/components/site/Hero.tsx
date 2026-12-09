import { useCallback, useEffect, type CSSProperties } from "react";
import { useHomeReadingState } from "./HomeReadingState";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BRAND, featuredSlides as heroSlides, entryHref } from "@/data/content";
import { cn } from "@/lib/utils";
import { usePosterTint } from "@/hooks/use-poster-tint";
import { WinterBackdrop } from "./WinterBackdrop";

const pad = (n: number) => String(n).padStart(2, "0");

export function Hero() {
  const { heroSlide: index, setHeroSlide: setIndex } = useHomeReadingState();
  const total = heroSlides.length;
  const slide = heroSlides[index] ?? heroSlides[0];

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + total) % total),
    [total, setIndex],
  );

  useEffect(() => {
    if (!total) return;
    const t = setTimeout(() => go(1), 7000);
    return () => clearTimeout(t);
  }, [index, go, total]);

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
      <div className="hero-layout">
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
            <a className="hero-caption" href={entryHref(slide)} key={slide.slug}>
              <img
                className="hero-caption-cover"
                src={slide.image}
                alt=""
                width={108}
                height={145}
              />
              <div className="hero-caption-meta">
                <p>{slide.eyebrow}</p>
                <h1>{slide.title}</h1>
              </div>
            </a>
            <div className="hero-controls" aria-label="精选内容切换">
              <button type="button" onClick={() => go(-1)} aria-label="Previous slide">
                <ArrowLeft aria-hidden="true" />
              </button>
              <div className="hero-indicator">
                <span>{pad(index + 1)}</span>
                <span className="hero-indicator-track" aria-hidden="true">
                  <i style={{ width: `${((index + 1) / total) * 100}%` }} />
                </span>
                <span>{pad(total)}</span>
              </div>
              <button type="button" onClick={() => go(1)} aria-label="Next slide">
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
            <span
              key={`p${index}`}
              className="hero-autoplay-progress animate-progress"
              aria-hidden="true"
            />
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
    </section>
  );
}
