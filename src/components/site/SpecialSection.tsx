import useEmblaCarousel from "embla-carousel-react";
import { ArrowUpRight, Watch } from "lucide-react";
import { BRAND, referenceSections, specialFeatures } from "@/data/content";
import { Wordmark } from "./Wordmark";
import { Notch } from "./Notch";
import { SectionHeading } from "./SectionHeading";

export function SpecialSection() {
  const copy = referenceSections.special;
  // Extra rendered slides keep the narrow banner loop continuous on wide tablets.
  const slides = [...specialFeatures, ...specialFeatures];
  const [viewport, carousel] = useEmblaCarousel({
    loop: true,
    align: "center",
    breakpoints: { "(min-width: 1024px)": { active: false } },
  });

  return (
    <section id="special" className="reference-section reference-special" aria-label={copy.en}>
      <div className="reference-wrapper">
        <div className="reference-heading">
          <SectionHeading en={copy.en} ja={copy.ja} />
        </div>
      </div>
      <div
        className="reference-wrapper special-viewport"
        ref={viewport}
        role="region"
        aria-label="特設サイト"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            carousel?.scrollNext();
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            carousel?.scrollPrev();
          }
        }}
      >
        <div className="special-track">
          {slides.map((item, index) => (
            <a
              className={`special-banner special-banner-${item.kind}`}
              href={item.href}
              key={`${item.id}-${index}`}
              aria-hidden={index >= specialFeatures.length ? true : undefined}
              tabIndex={index >= specialFeatures.length ? -1 : 0}
              aria-label={`${BRAND} ${item.title}`}
            >
              {item.kind === "feature" && (
                <>
                  <img
                    className="special-feature-image"
                    src={item.image}
                    alt={item.alt}
                    width={816}
                    height={816}
                    loading="lazy"
                  />
                  <div className="special-feature-copy">
                    <Wordmark />
                    <span>{item.kicker}</span>
                    <strong>{item.title}</strong>
                    <small>{item.subtitle}</small>
                  </div>
                </>
              )}
              {item.kind === "map" && (
                <>
                  <img
                    className="special-map-background"
                    src={item.image}
                    alt=""
                    width={816}
                    height={816}
                    loading="lazy"
                  />
                  <div className="special-map-sheet">
                    <div className="special-map-phone" aria-hidden="true">
                      <svg viewBox="0 0 100 160" fill="none">
                        <path
                          d="M3 42 99 24M-4 112 106 78M27 0 60 161M72 0 44 163M0 74 100 141"
                          stroke="#c3c5bb"
                          strokeWidth="6"
                        />
                        <path d="M0 136Q37 67 98 55" stroke="#9ec3d5" strokeWidth="14" />
                        {[
                          [23, 40],
                          [68, 26],
                          [73, 92],
                          [30, 122],
                          [45, 70],
                          [75, 138],
                        ].map(([x, y], i) => (
                          <circle
                            key={i}
                            cx={x}
                            cy={y}
                            r="5"
                            fill={i % 2 ? "#db9b56" : "#7a9d72"}
                          />
                        ))}
                      </svg>
                    </div>
                    <div className="special-map-copy">
                      <Wordmark />
                      <strong>{item.kicker}</strong>
                      <small>
                        {item.title}
                        <br />
                        {item.subtitle}
                      </small>
                    </div>
                  </div>
                </>
              )}
              {item.kind === "watch" && (
                <>
                  <span className="special-watch-kicker">{item.kicker}</span>
                  <Wordmark />
                  <strong className="special-watch-title">{item.title}</strong>
                  <Watch className="special-watch-drawing" strokeWidth={1} aria-hidden="true" />
                  <span className="special-watch-link">
                    {item.subtitle}
                    <ArrowUpRight size={13} />
                  </span>
                </>
              )}
            </a>
          ))}
        </div>
      </div>
      <Notch className="fill-background" />
    </section>
  );
}
