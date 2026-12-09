import { shelfEntries, entryHref, homepage, type Issue } from "@/data/content";
import { Cover } from "./Cover";
import { Notch } from "./Notch";
import { SectionHeading } from "./SectionHeading";
import { StarBadge } from "./StarBadge";

export function MagazineSection() {
  const copy = homepage.shelf;
  const [current, ...others] = shelfEntries;
  if (!current) return null;
  const toCover = (entry: typeof current): Issue => ({
    no: entry.tags[0] ?? "评价",
    title: entry.title,
    release: entry.date,
    price: "",
    image: entry.image!,
    accent: entry.accent ?? "pink",
  });
  const latestIssue = toCover(current);
  return (
    <section id="reviews" className="reference-section reference-magazine" aria-label={copy.en}>
      <div className="reference-wrapper">
        <div className="reference-heading">
          <SectionHeading en={copy.en} ja={copy.ja} />
        </div>
        <div className="magazine-panel">
          <div className="magazine-layout">
            <div className="magazine-current">
              <a
                href={entryHref(current)}
                className="magazine-current-link"
                aria-label={latestIssue.title}
              >
                <div className="magazine-cover-stack">
                  <Cover issue={latestIssue} className="magazine-main-cover" />
                  {!current.placeholder && (
                    <StarBadge className="magazine-new-badge">NEW!</StarBadge>
                  )}
                </div>
                <div className="magazine-current-copy">
                  <p>{latestIssue.no}</p>
                  <h3>{latestIssue.title}</h3>
                  <p>
                    {latestIssue.release} {latestIssue.price}
                  </p>
                </div>
              </a>
            </div>
            <div className="magazine-archive" id="shelf-archive" tabIndex={-1}>
              <div className="magazine-backissue-grid">
                {others.map((entry) => (
                  <a
                    key={entry.slug}
                    className="magazine-backissue"
                    href={entryHref(entry)}
                    aria-label={`${entry.tags[0]} ${entry.title}`}
                  >
                    <Cover issue={toCover(entry)} className="magazine-small-cover" />
                  </a>
                ))}
              </div>
              <div className="magazine-more">
                <a className="reference-more" href="/archive?kind=review">
                  {copy.more}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Notch className="fill-background" />
    </section>
  );
}
