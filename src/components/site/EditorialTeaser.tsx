import { categoryDot, journalLabels, entryHref, type JournalEntry } from "@/data/content";
import { cn } from "@/lib/utils";

/** Shared media primitives; the owning section controls the final layout. */
export function EditorialTeaser({ item, meta = true }: { item: JournalEntry; meta?: boolean }) {
  return (
    <article className="reference-teaser">
      {item.image && (
        <a href={entryHref(item)} className="reference-teaser-image block">
          <img
            src={item.image}
            alt={item.imageAlt ?? item.title}
            width={816}
            height={816}
            loading="lazy"
            decoding="async"
          />
        </a>
      )}
      {item.images && item.images.length > 1 && (
        <div className="sketch-contact-sheet" aria-label={`${item.images.length} 张练习参考图`}>
          {item.images.slice(1, 3).map((image) => (
            <a href={entryHref(item)} key={image.src} tabIndex={-1} aria-hidden="true">
              <img src={image.src} alt="" loading="lazy" width={816} height={816} />
            </a>
          ))}
          {item.images.length > 3 && (
            <a
              className="sketch-more-images"
              href={entryHref(item)}
              aria-label={`还有 ${item.images.length - 3} 张图片，查看完整记录`}
            >
              <span aria-hidden="true">
                …<small>+{item.images.length - 3}</small>
              </span>
            </a>
          )}
        </div>
      )}
      <div className="reference-teaser-copy">
        <h3>
          <a href={entryHref(item)}>{item.title}</a>
        </h3>
        {item.category === "sketch" && <p className="sketch-description">{item.summary}</p>}
        {meta && (
          <p className="reference-teaser-meta">
            {item.date ? (
              <time dateTime={item.date.replaceAll(".", "-")}>{item.date}</time>
            ) : (
              <span>待更新</span>
            )}
            <span
              className={cn("reference-category-dot", categoryDot[item.category])}
              aria-hidden="true"
            />
            <span>{journalLabels[item.category]}</span>
          </p>
        )}
        <p className="entry-tags homepage-tags">
          {item.tags.map((tag) => (
            <a href={`/archive?tag=${encodeURIComponent(tag)}`} key={tag}>
              #{tag}
            </a>
          ))}
        </p>
      </div>
    </article>
  );
}
