import { BRAND } from "@/data/content";
import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string | undefined }) {
  return (
    <span className={cn("wordmark inline-flex items-start", className)}>
      {BRAND}
      <sup className="ml-[0.04em] mt-[0.55em] font-sans text-[0.12em] font-medium">®</sup>
    </span>
  );
}
