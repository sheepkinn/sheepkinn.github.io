import { useEffect, useRef, type CSSProperties } from "react";
import { contactPanel } from "@/data/content";

// Measured in the reference's CSS pixels. Each group repeats spatially, never
// on a clock: scrolling 100px moves its track 60px, 80px or 120px.
const groups = [
  {
    period: 2125,
    speed: 0.6,
    phase: 812,
    shapes: [
      [74, 0, 62, 122, 14],
      [26.5, 669.5, 83, 180, 14],
      [0, 1397, 42, 180, 14],
    ],
  },
  {
    period: 2386,
    speed: 0.8,
    phase: 1977,
    shapes: [
      [8, 0, 112, 180, 14],
      [15, 586, 106, 180, 14],
      [47, 1123, 89, 180, 21],
      [0, 1660, 96, 178, 14],
    ],
  },
  {
    period: 1428,
    speed: 0.6,
    phase: 778,
    shapes: [
      [53, 0, 83, 172, 14],
      [26.5, 411.67, 83, 133, 14],
      [50.5, 784.33, 35, 68, 14],
      [0, 1092, 83, 136, 14],
    ],
  },
  {
    period: 2151,
    speed: 1.2,
    phase: 1460,
    shapes: [
      [43, 0, 50, 139, 14],
      [53, 525, 83, 122, 14],
      [0, 1033, 83, 180, 14],
      [26.5, 1599, 83, 180, 14],
    ],
  },
];
// Nine staggered lanes preserve the reference's broad/narrow rhythm.
const lanes = [
  [0, 0],
  [0.12, 3],
  [0.245, 2],
  [0.365, 1],
  [0.5, 0],
  [0.635, 3],
  [0.755, 2],
  [0.88, 1],
  [1, 0],
];
const blockScale = 1.35;

export function ContactPanel() {
  const section = useRef<HTMLElement>(null);
  const tracks = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      target = 0,
      current = 0,
      previous = 0,
      sectionTop = 0,
      scale = 1;
    const paint = () => {
      lanes.forEach((lane, index) => {
        const group = groups[lane[1]!]!;
        const offset =
          (((group.phase + index * 137 + current * group.speed) % group.period) + group.period) %
          group.period;
        tracks.current[index]?.style.setProperty(
          "transform",
          `translate3d(0, ${(-offset).toFixed(3)}px, 0)`,
        );
      });
      element.dataset["scrollPosition"] = current.toFixed(3);
    };
    const tick = (now: number) => {
      const dt = previous ? Math.min(now - previous, 40) : 16.67;
      previous = now;
      current += (target - current) * (1 - Math.exp(-dt / 30));
      if (Math.abs(target - current) < 0.02) current = target;
      paint();
      if (current !== target) frame = requestAnimationFrame(tick);
      else {
        frame = 0;
        previous = 0;
      }
    };
    const update = () => {
      target = reduced.matches ? 0 : (scrollY - sectionTop) / scale;
      if (reduced.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        current = 0;
        paint();
      } else if (!frame) frame = requestAnimationFrame(tick);
    };
    // Geometry is cached outside the scroll path: frame updates only write
    // compositor transforms, avoiding read/write layout work on each wheel event.
    const measure = () => {
      sectionTop = element.getBoundingClientRect().top + scrollY;
      scale = Number(getComputedStyle(document.documentElement).zoom) || 1;
      update();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", measure);
    reduced.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("scroll", update);
      removeEventListener("resize", measure);
      reduced.removeEventListener("change", measure);
    };
  }, []);

  return (
    <section ref={section} id="contact-panel" className="contact-panel" aria-label="关于 Sheepkinn">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+Antique:wght@500&display=swap"
        precedence="contact"
      />
      <div className="contact-scene" aria-hidden="true">
        <img
          className="contact-word-wall"
          src={contactPanel.wordWall}
          alt=""
          width={1440}
          height={780}
        />
        <div className="contact-blocks">
          {lanes.map(([left, groupIndex], index) => {
            const group = groups[groupIndex!]!;
            return (
              <div
                className="contact-block-column"
                key={index}
                style={{ "--lane-position": left } as CSSProperties}
              >
                <div
                  className="contact-block-track"
                  ref={(node) => {
                    tracks.current[index] = node;
                  }}
                >
                  {[-1, 0, 1].map((copy) => (
                    <div
                      className="contact-block-cycle"
                      key={copy}
                      style={{ top: copy * group.period }}
                    >
                      {group.shapes.map(([x, y, width, height, radius], block) => (
                        <i
                          key={block}
                          style={{
                            left: x! * blockScale,
                            top: y,
                            width: width! * blockScale,
                            height: height! * blockScale,
                            borderRadius: radius! * blockScale,
                          }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="contact-card-position">
        <a className="contact-card" href={contactPanel.href} aria-disabled={!contactPanel.href}>
          <h2>{contactPanel.title}</h2>
          <p>{contactPanel.description}</p>
          <span className="contact-card-button">{contactPanel.button}</span>
        </a>
      </div>
    </section>
  );
}
