import type { Feature } from "@/data/content";
import { cn } from "@/lib/utils";
import { CategoryTag } from "./CategoryTag";
import { Notch } from "./Notch";
import { SectionHeading } from "./SectionHeading";

interface Props {
  id: string;
  en: string;
  ja: string;
  main: Feature;
  side: Feature[];
  more: string;
  href: string;
  dark?: boolean | undefined;
}

export function FeatureSection({ id, en, ja, main, side, more, href, dark }: Props) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-20 py-24 md:py-28",
        dark ? "bg-ink text-ink-foreground" : "bg-background",
      )}
    >
      <div className="editorial-wrapper">
        <SectionHeading en={en} ja={ja} dark={dark} />
        <div className="fashion-layout mt-10">
          <article className="group cursor-pointer">
            <a
              href={href}
              className="fashion-main-image block overflow-hidden rounded-sm"
            >
              <img
                src={main.image}
                alt={main.title}
                loading="lazy"
                width={1920}
                height={1088}
                className="size-full object-cover object-[30%_center] transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </a>
            <div className="px-2.5 pt-5">
              <h3 className="text-2xl font-black leading-snug group-hover:underline md:text-[1.6rem]">
                <a href={href}>{main.title}</a>
              </h3>
              <CategoryTag category={main.category} dark={dark} />
            </div>
          </article>

          <div className="fashion-sidebar">
            <div className="fashion-secondary">
              {side.map((f) => (
                <article key={f.title} className="fashion-small-story group cursor-pointer">
                  <a
                    href={href}
                    className="aspect-square block overflow-hidden rounded-sm"
                  >
                    <img
                      src={f.image}
                      alt={f.title}
                      loading="lazy"
                      width={816}
                      height={816}
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </a>
                  <div>
                    <h3 className="fashion-small-title font-bold leading-relaxed group-hover:underline">
                      <a href={href}>{f.title}</a>
                    </h3>
                    <CategoryTag category={f.category} dark={dark} />
                  </div>
                </article>
              ))}
            </div>
            <a
              href={href}
              className={cn(
                "fashion-more flex items-center justify-center rounded-full border px-5 py-4 text-[15px] font-bold transition-colors",
                dark
                  ? "border-ink-foreground hover:bg-ink-foreground hover:text-ink"
                  : "border-foreground hover:bg-foreground hover:text-background",
              )}
            >
              {more}
            </a>
          </div>
        </div>
      </div>
      <Notch className={dark ? "fill-ink" : "fill-background"} />
    </section>
  );
}
