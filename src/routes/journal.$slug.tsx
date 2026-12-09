import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { journalEntries, journalLabels, homepage } from "@/data/content";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const entry = journalEntries.find((item) => item.slug === params.slug);
    if (!entry) throw notFound();
    if (entry.href) throw redirect({ href: entry.href, reloadDocument: true });
    return entry;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "内容"} — SHEEPKINN` },
      { name: "description", content: loaderData?.summary ?? "" },
    ],
  }),
  component: JournalPage,
});

function JournalPage() {
  const entry = Route.useLoaderData();
  const images =
    entry.images ??
    (entry.image
      ? [
          {
            src: entry.image,
            alt: entry.imageAlt ?? entry.title,
            caption: entry.demo ? "项目演示素材，非原创作品。" : undefined,
          },
        ]
      : []);
  return (
    <main className="journal-page editorial-wrapper">
      <a href="/">← SHEEPKINN / 返回首页</a>
      <article className="journal-reading">
        <p>
          {journalLabels[entry.category]} / <time dateTime={entry.date}>{entry.date}</time>
        </p>
        <h1>{entry.title}</h1>
        <div className="entry-tags">
          {entry.tags.map((tag) => (
            <a key={tag} href={`/archive?tag=${encodeURIComponent(tag)}`}>
              #{tag}
            </a>
          ))}
        </div>
        <p>{entry.summary}</p>
        {entry.demo && <aside className="demo-notice">{homepage.demoNotice}</aside>}
        {entry.videoUrl && (
          <video controls preload="metadata" poster={entry.image} src={entry.videoUrl}>
            <track kind="captions" />
          </video>
        )}
        {images.map((image, index) => (
          <figure key={`${image.src}-${index}`}>
            <img src={image.src} alt={image.alt} loading={index === 0 ? "eager" : "lazy"} />
            {image.caption && <figcaption>{image.caption}</figcaption>}
          </figure>
        ))}
        {entry.markdown && (
          <div className="journal-markdown">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{entry.markdown}</ReactMarkdown>
          </div>
        )}
        {entry.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        {entry.sourceUrl && (
          <p className="journal-source">
            <a href={entry.sourceUrl}>查看原始记录 ↗</a>
          </p>
        )}
      </article>
    </main>
  );
}
