import { cn } from "@/lib/utils";

export function SectionHeading({
  en,
  ja,
  dark,
}: {
  en: string;
  ja: string;
  dark?: boolean | undefined;
}) {
  return (
    <div
      className={cn(
        "section-heading border-b pb-5 text-center",
        dark ? "border-ink-border" : "border-border",
      )}
    >
      <h2 className="section-title">{en}</h2>
      <p className="mt-3 text-sm font-bold tracking-widest">{ja}</p>
    </div>
  );
}
