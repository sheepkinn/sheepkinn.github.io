import { Play } from "lucide-react";
import { storyEntries, videoEntries, entryHref, homepage, movieEmptyState } from "@/data/content";
import { Notch } from "./Notch";
import { SectionHeading } from "./SectionHeading";

function PlayBadge({ large }: { large?: boolean | undefined }) {
  return (
    <span
      className={
        large
          ? "absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink-foreground bg-ink/30 text-ink-foreground backdrop-blur-sm transition-transform group-hover:scale-110"
          : "absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink-foreground bg-ink/30 text-ink-foreground backdrop-blur-sm transition-transform group-hover:scale-110"
      }
    >
      <Play className={large ? "ml-1 size-7 fill-current" : "ml-0.5 size-4 fill-current"} />
    </span>
  );
}

export function MovieSection({ mode = "movie" }: { mode?: "movie" | "stories" }) {
  const entries = mode === "stories" ? storyEntries : videoEntries.slice(0, homepage.movie.count);
  const [movieMain, ...movies] = entries;
  const copy = mode === "stories" ? homepage.stories : homepage.movie;
  const isVideo = mode === "movie";
  if (!movieMain)
    return isVideo ? (
      <section
        id="movie"
        className="reading-section relative scroll-mt-20 bg-background py-24 md:py-28"
      >
        <div className="editorial-wrapper">
          <SectionHeading en={copy.en} ja={copy.ja} />
          <div className="movie-layout mt-10 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
            <article>
              <div className="aspect-video overflow-hidden rounded-xl bg-[#f8f4ed]">
                <img
                  className="size-full object-contain"
                  src={movieEmptyState.image}
                  alt="404 PAGE NOT FOUND，暂无视频作品"
                  width={1448}
                  height={1086}
                  loading="lazy"
                />
              </div>
              <h3 className="mt-5 px-2.5 text-2xl font-black leading-snug">
                {movieEmptyState.title}
              </h3>
            </article>
            <div className="movie-secondary flex flex-col gap-4">
              {movieEmptyState.slots.map((title) => (
                <article
                  className="movie-empty-slot grid grid-cols-[1.1fr_1fr] items-center gap-6"
                  key={title}
                >
                  <div className="aspect-video overflow-hidden rounded-xl bg-[#f8f4ed]">
                    <img
                      src={movieEmptyState.image}
                      alt=""
                      width={1448}
                      height={1086}
                      loading="lazy"
                      className="size-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-bold leading-relaxed">{title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">敬请期待</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
        <Notch className="fill-background" />
      </section>
    ) : null;
  return (
    <section
      id={mode}
      className="reading-section relative scroll-mt-20 bg-background py-24 md:py-28"
    >
      <div className="editorial-wrapper">
        <SectionHeading en={copy.en} ja={copy.ja} />
        <div className="movie-layout mt-10 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <article className="group cursor-pointer">
            {movieMain.image && (
              <a
                href={entryHref(movieMain)}
                className="block relative aspect-video overflow-hidden rounded-xl bg-ink"
              >
                <img
                  src={movieMain.image}
                  alt={movieMain.imageAlt ?? movieMain.title}
                  loading="lazy"
                  width={1920}
                  height={1088}
                  className="size-full object-cover opacity-90"
                />
                {isVideo && <PlayBadge large />}
              </a>
            )}
            <h3 className="mt-5 px-2.5 text-2xl font-black leading-snug group-hover:underline">
              <a href={entryHref(movieMain)}>{movieMain.title}</a>
            </h3>
            <p className="mt-2 px-2.5 text-sm font-medium text-muted-foreground">
              {movieMain.date}
            </p>
            <p className="entry-tags homepage-tags">
              {movieMain.tags.map((tag) => (
                <a key={tag} href={`/archive?tag=${encodeURIComponent(tag)}`}>
                  #{tag}
                </a>
              ))}
            </p>
          </article>
          <div className="movie-secondary flex flex-col gap-4">
            {movies.map((m) => (
              <article
                key={m.title}
                className={
                  isVideo
                    ? "group grid cursor-pointer grid-cols-[1.1fr_1fr] items-center gap-6"
                    : "group story-text-entry"
                }
              >
                {isVideo && m.image && (
                  <a
                    href={entryHref(m)}
                    className="block relative aspect-video overflow-hidden rounded-xl bg-ink"
                  >
                    <img
                      src={m.image}
                      alt={m.imageAlt ?? m.title}
                      loading="lazy"
                      className="size-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                    />
                    {isVideo && <PlayBadge />}
                  </a>
                )}
                <div>
                  <h3 className="text-[16px] font-bold leading-relaxed group-hover:underline">
                    <a href={entryHref(m)}>{m.title}</a>
                  </h3>
                  {(!isVideo || !m.image) && <p className="story-summary">{m.summary}</p>}
                  <p className="mt-1.5 text-sm font-medium text-muted-foreground">{m.date}</p>
                  <p className="entry-tags homepage-tags">
                    {m.tags.map((tag) => (
                      <a key={tag} href={`/archive?tag=${encodeURIComponent(tag)}`}>
                        #{tag}
                      </a>
                    ))}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="reading-more">
          <a className="reference-more" href={isVideo ? "/archive?kind=video" : "/posts/"}>
            {copy.more}
          </a>
        </div>
      </div>
      <Notch className="fill-background" />
    </section>
  );
}
