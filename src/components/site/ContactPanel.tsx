import { useEffect, useRef, type CSSProperties } from "react";
import { contactPanel } from "@/data/content";

// Measured in the reference's CSS pixels. Each group repeats spatially, never
// on a clock: scrolling 100px moves its track 60px, 80px or 120px.
const groups = [
  {
    period: 2480,
    speed: 0.45,
    phase: 620,
    shapes: [
      [20, 0, 126, 210, 16],
      [54, 1180, 112, 188, 16],
    ],
  },
  {
    period: 2760,
    speed: 0.82,
    phase: 1440,
    shapes: [
      [10, 0, 148, 236, 18],
      [44, 960, 118, 196, 16],
      [0, 1880, 132, 216, 18],
    ],
  },
  {
    period: 2180,
    speed: 0.58,
    phase: 980,
    shapes: [
      [32, 0, 108, 178, 14],
      [12, 1060, 124, 206, 16],
    ],
  },
  {
    period: 2620,
    speed: 0.72,
    phase: 1820,
    shapes: [
      [18, 0, 136, 224, 18],
      [48, 920, 106, 174, 14],
      [8, 1760, 128, 210, 16],
    ],
  },
];
// Six architectural monolith lanes frame the centered About Me card.
const lanes = [
  [0, 0],
  [0.18, 1],
  [0.35, 2],
  [0.65, 2],
  [0.82, 3],
  [1, 0],
];
const blockScale = 1.95;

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
