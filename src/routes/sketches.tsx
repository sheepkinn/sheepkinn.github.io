import { createFileRoute } from "@tanstack/react-router";
import { sketchEntries, homepage } from "@/data/content";
import { EditorialTeaser } from "@/components/site/EditorialTeaser";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/sketches")({
  head: () => ({ meta: [{ title: "全部绘画练习 — SHEEPKINN" }] }),
  component: SketchesPage,
});

function SketchesPage() {
  return (
    <main className="journal-page editorial-wrapper">
      <a href="/#sketch-log">← 返回首页练习日志</a>
      <div className="mt-12 mb-10">
        <SectionHeading en={homepage.sketches.en} ja="全部绘画练习" />
      </div>
      {sketchEntries.length ? (
        <div className="archive-grid">
          {sketchEntries.map((entry) => (
            <EditorialTeaser key={entry.slug} item={entry} />
          ))}
        </div>
      ) : (
        <p>暂时没有练习记录。</p>
      )}
    </main>
  );
}
