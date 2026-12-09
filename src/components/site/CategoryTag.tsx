import { categoryDot, journalLabels, type Category } from "@/data/content";
import { cn } from "@/lib/utils";

export function CategoryTag({
  category,
  date,
  dark,
}: {
  category: Category;
  date?: string | undefined;
  dark?: boolean | undefined;
}) {
  return (
    <div
      className={cn(
        "category-meta mt-2 flex items-center gap-3 text-sm font-medium tracking-wide",
        dark ? "text-ink-muted" : "text-muted-foreground",
      )}
    >
      {date && <span>{date}</span>}
      <span className="inline-flex items-center gap-1.5 uppercase">
        <span className={cn("size-1.5 rounded-full", categoryDot[category])} />
        {journalLabels[category] ?? category}
      </span>
    </div>
  );
}
