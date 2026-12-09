import { BRAND, type Issue } from "@/data/content";
import { cn } from "@/lib/utils";

const accentText = {
  pink: "text-cover-pink",
  yellow: "text-cover-yellow",
  blue: "text-cover-blue",
  green: "text-cover-green",
} as const;

export function Cover({ issue, className }: { issue: Issue; className?: string | undefined }) {
  return (
    <div className={cn("@container relative aspect-[3/4] overflow-hidden bg-background shadow-cover", className)}>
      <div className="flex h-[34%] flex-col items-center justify-center px-[6%] text-center">
        <div className={cn("wordmark text-[14cqw]", accentText[issue.accent])}>{BRAND}</div>
        <div className="mt-[3cqw] text-[7cqw] font-black leading-tight text-foreground">{issue.title}</div>
      </div>
      <img src={issue.image} alt="" loading="lazy" className="h-[66%] w-full object-cover" />
      <span className="absolute bottom-[3cqw] left-[4cqw] bg-background px-[2cqw] text-[4.5cqw] font-semibold text-foreground">
        {issue.no}
      </span>
    </div>
  );
}
