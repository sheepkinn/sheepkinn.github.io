import { cn } from "@/lib/utils";

const points = Array.from({ length: 36 }, (_, i) => {
  const r = i % 2 ? 41 : 50;
  const a = (i / 36) * Math.PI * 2;
  return `${(50 + r * Math.cos(a)).toFixed(2)}% ${(50 + r * Math.sin(a)).toFixed(2)}%`;
}).join(", ");

export function StarBadge({ children, className }: { children: React.ReactNode; className?: string | undefined }) {
  return (
    <div
      className={cn("flex size-20 rotate-12 items-center justify-center bg-ink font-display text-base font-bold italic text-ink-foreground", className)}
      style={{ clipPath: `polygon(${points})` }}
    >
      {children}
    </div>
  );
}
