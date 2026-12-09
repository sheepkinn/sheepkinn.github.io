import { useHomeReadingState } from "./HomeReadingState";
import type { CSSProperties } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { latestEntries as whatsNew, entryHref, homepage } from "@/data/content";
import { CategoryTag } from "./CategoryTag";
import { Notch } from "./Notch";
import { SectionHeading } from "./SectionHeading";

function LatestEdition({ perPage, edition }: { perPage: number; edition: "desktop" | "mobile" }) {
  const { latestPage: page, setLatestPage: setPage } = useHomeReadingState();
  const pages = Math.ceil(whatsNew.length / perPage);
  const activePage = page % pages;
  const items = whatsNew.slice(activePage * perPage, activePage * perPage + perPage);
  if (!whatsNew.length) return null;

  return (
    <div
      className={`latest-edition latest-edition-${edition}`}
      data-latest-edition={edition}
      style={
        {
          "--latest-rows": edition === "desktop" ? Math.ceil(perPage / 2) : perPage,
        } as CSSProperties
      }
    >
      <div className="latest-grid grid gap-x-12 gap-y-5 md:grid-cols-2">
        {items.map((a) => (
          <article
            key={a.title}
            className="latest-story group grid cursor-pointer grid-cols-[96px_1fr] items-center gap-5 md:grid-cols-[122px_1fr]"
          >
            {a.image && (
              <a
                href={entryHref(a)}
                tabIndex={-1}
                aria-hidden="true"
                className="aspect-square overflow-hidden rounded-xl border border-border bg-background"
              >
                <img
                  src={a.image}
                  alt={a.imageAlt ?? a.title}
                  loading="lazy"
                  width={816}
                  height={816}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </a>
            )}
            <div>
              <h3 className="line-clamp-3 text-[15px] font-bold leading-relaxed group-hover:underline">
                <a href={entryHref(a)}>{a.title}</a>
              </h3>
              <CategoryTag category={a.category} date={a.date} />
            </div>
          </article>
        ))}
      </div>
      <div className="latest-pagination mt-12 flex items-center justify-center gap-7 font-display text-base font-medium">
        <button
          aria-label="Previous page"
          onClick={() => setPage((p) => (p - 1 + pages) % pages)}
          className="flex size-14 items-center justify-center rounded-full border border-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          <ArrowLeft className="size-5" />
        </button>
        <span>
          {String(activePage + 1).padStart(2, "0")}{" "}
          <span className="mx-2 text-muted-foreground">/</span> {String(pages).padStart(2, "0")}
        </span>
        <button
          aria-label="Next page"
          onClick={() => setPage((p) => (p + 1) % pages)}
          className="flex size-14 items-center justify-center rounded-full border border-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          <ArrowRight className="size-5" />
        </button>
      </div>
    </div>
  );
}

export function WhatsNew() {
  if (!whatsNew.length) return null;
  return (
    <section id="latest" className="relative scroll-mt-20 bg-paper py-24 md:py-28">
      <div className="editorial-wrapper">
        <SectionHeading en={homepage.latest.en} ja={homepage.latest.ja} />
        <div className="latest-layout mt-10 grid gap-14">
          <div>
            <LatestEdition edition="desktop" perPage={homepage.latest.desktopCount} />
            <LatestEdition edition="mobile" perPage={homepage.latest.mobileCount} />
          </div>
          <div className="latest-reserved" aria-hidden="true" />
        </div>
      </div>
      <Notch className="fill-paper" />
    </section>
  );
}
