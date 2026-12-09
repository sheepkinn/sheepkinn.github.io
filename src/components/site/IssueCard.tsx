import { latestIssue } from "@/data/content";
import { cn } from "@/lib/utils";
import { Cover } from "./Cover";
import { StarBadge } from "./StarBadge";

export function IssueCard({ dark, className }: { dark?: boolean | undefined; className?: string | undefined }) {
  const issue = latestIssue;
  return (
    <div className={cn("relative px-8 pb-9 pt-11 text-center", dark ? "bg-ink-soft text-ink-foreground" : "bg-background", className)}>
      {!dark && <StarBadge className="absolute -right-5 -top-6">NEW!</StarBadge>}
      <Cover issue={issue} className="mx-auto w-[62%]" />
      <p className="mt-8 text-sm font-semibold">{issue.no}</p>
      <p className="mt-1 text-2xl font-black">{issue.title}</p>
      <p className="mt-1 text-sm font-medium">
        {issue.release} {issue.price}
      </p>
      <a
        href="#magazine"
        className={cn(
          "mt-6 inline-flex rounded-full border px-8 py-3.5 text-sm font-bold transition-colors",
          dark
            ? "border-ink-foreground bg-ink-foreground text-ink hover:bg-transparent hover:text-ink-foreground"
            : "border-foreground hover:bg-foreground hover:text-background",
        )}
      >
        最新号をチェック
      </a>
    </div>
  );
}
