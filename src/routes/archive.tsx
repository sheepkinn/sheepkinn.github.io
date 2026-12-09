import { createFileRoute } from "@tanstack/react-router";
import { latestEntries, journalLabels, type JournalKind } from "@/data/content";
import { EditorialTeaser } from "@/components/site/EditorialTeaser";
import { SectionHeading } from "@/components/site/SectionHeading";

const kinds: JournalKind[] = ["article", "artwork", "sketch", "review", "video"];
export const Route = createFileRoute("/archive")({
  validateSearch: (search: Record<string, unknown>) => ({
    kind: kinds.includes(search["kind"] as JournalKind)
      ? (search["kind"] as JournalKind)
      : ("all" as const),
    tag: typeof search["tag"] === "string" ? search["tag"] : "",
  }),
  head: () => ({ meta: [{ title: "内容归档 — SHEEPKINN" }] }),
  component: ArchivePage,
});

function ArchivePage() {
  const { kind, tag } = Route.useSearch();
  const entries = latestEntries.filter(
    (entry) => (kind === "all" || entry.category === kind) && (!tag || entry.tags.includes(tag)),
  );
  return (
    <main className="journal-page editorial-wrapper">
      <a href="/">← SHEEPKINN / 返回首页</a>
      <div className="mt-12">
        <SectionHeading
          en="ARCHIVE"
          ja={tag ? `#${tag}` : kind === "all" ? "全部刊载" : (journalLabels[kind] ?? "归档")}
        />
      </div>
      <nav className="archive-filters" aria-label="内容类型">
        <a href="/archive" aria-current={kind === "all" && !tag ? "page" : undefined}>
          全部
        </a>
        {kinds
          .filter(
            (item) => item !== "video" || latestEntries.some((entry) => entry.category === "video"),
          )
          .map((item) => (
            <a
              key={item}
              href={`/archive?kind=${item}`}
              aria-current={kind === item ? "page" : undefined}
            >
              {journalLabels[item]}
            </a>
          ))}
      </nav>
      {entries.length ? (
        <div className="archive-grid">
          {entries.map((entry) => (
            <EditorialTeaser key={entry.slug} item={entry} />
          ))}
        </div>
      ) : (
        <p>暂时没有对应的内容。</p>
      )}
    </main>
  );
}
