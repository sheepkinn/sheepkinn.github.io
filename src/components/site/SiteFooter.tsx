import { BRAND, journalNavigation, journalEntries, homepage } from "@/data/content";
import { FooterSignature } from "./FooterSignature";

export function SiteFooter() {
  const footerCategories = journalNavigation.map((item) => ({
    en: item.label,
    ja: "",
    href: item.href,
  }));
  const tags = [...new Set(journalEntries.flatMap((entry) => entry.tags))];
  const footerSeries = [tags.slice(0, 8), tags.slice(8, 16)];
  return (
    <footer id="footer" className="bg-ink pt-28 text-ink-foreground">
      <div className="editorial-wrapper">
        <div className="grid gap-12">
          <div className="grid gap-10 sm:grid-cols-[180px_1fr_1fr]">
            <ul className="space-y-2.5">
              {footerCategories.map((c) => (
                <li key={c.en}>
                  <a href={c.href} className="flex items-baseline gap-2 hover:opacity-60">
                    <span className="text-lg font-semibold">{c.en}</span>
                    <span className="text-[11px] font-bold">{c.ja}</span>
                  </a>
                </li>
              ))}
            </ul>
            {footerSeries.map((col, i) => (
              <ul key={i} className="space-y-3 text-[15px] font-bold">
                {col.map((s) => (
                  <li key={s}>
                    <a href={`/archive?tag=${encodeURIComponent(s)}`} className="hover:opacity-60">
                      #{s}
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-8 text-xs font-medium md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p>文字、绘画与日常。</p>
            <p className="pt-6 leading-relaxed text-ink-muted">
              {journalEntries.some((entry) => entry.demo)
                ? homepage.demoNotice
                : "图像与文字，缓慢更新。"}
            </p>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <span>© 2026 {BRAND}</span>
            <img src="/images/legacy/avatar.jpg" alt="" loading="lazy" className="size-8" />
          </div>
        </div>

        <FooterSignature />
      </div>
    </footer>
  );
}
