import { sketchDisplayEntries as combinedEditorialItems, homepage } from "@/data/content";
import { EditorialTeaser } from "./EditorialTeaser";
import { SectionHeading } from "./SectionHeading";
import { Notch } from "./Notch";

export function RecommendSection() {
  const copy = homepage.sketches;

  return (
    <section id="sketch-log" className="reference-section reference-recommend" aria-label={copy.en}>
      <div className="reference-wrapper">
        <div className="reference-heading">
          <SectionHeading en={copy.en} ja={copy.ja} />
        </div>
        <div id="sketch-log-items" className="recommend-grid is-collapsed">
          {combinedEditorialItems.map((item) => (
            <EditorialTeaser key={JSON.stringify([item.title, item.date])} item={item} />
          ))}
        </div>
        <div className="recommend-expander">
          <a href={copy.href} className="reference-more">
            {copy.more}
          </a>
        </div>
      </div>
      <Notch className="fill-background" />
    </section>
  );
}
