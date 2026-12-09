import { useEffect, useRef, useState } from "react";

const storageKey = "sheepkinn-entrance-seen-v1";
// Runs before the first paint so returning readers never see a black flash.
export const entranceBootstrap = `(()=>{let play=location.pathname==='/'&&!matchMedia('(prefers-reduced-motion: reduce)').matches;try{play=play&&!sessionStorage.getItem('${storageKey}')&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward'}catch{}document.documentElement.dataset.entrance=play?'play':'done'})()`;

export function EntranceAnimation() {
  const [active, setActive] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (document.documentElement.dataset["entrance"] !== "play") return;
    setActive(true);
    const content = document.getElementById("page-content");
    if (content) content.inert = true;
    window.dispatchEvent(new Event("entrance-start"));
    let done = false;
    let exitTimer: ReturnType<typeof setTimeout>;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const finish = (immediate = false) => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem(storageKey, "1");
      } catch {
        /* private browsing */
      }
      setLeaving(true);
      exitTimer = setTimeout(
        () => {
          document.documentElement.dataset["entrance"] = "done";
          if (content) content.inert = false;
          setActive(false);
          window.dispatchEvent(new Event("entrance-end"));
        },
        immediate ? 0 : 1200,
      );
    };
    const receive = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data === "sheepkinn-entrance-complete") finish();
      if (event.data === "sheepkinn-entrance-skip") finish(true);
    };
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish(true);
    };
    const dismiss = () => finish(true);
    const preference = () => {
      if (reduced.matches) finish(true);
    };
    addEventListener("message", receive);
    addEventListener("keydown", keydown);
    addEventListener("entrance-skip", dismiss);
    reduced.addEventListener("change", preference);
    // Fonts/WebGL failures must never lock the homepage behind the intro.
    const fallback = setTimeout(dismiss, 14000);
    return () => {
      clearTimeout(fallback);
      clearTimeout(exitTimer);
      removeEventListener("message", receive);
      removeEventListener("keydown", keydown);
      removeEventListener("entrance-skip", dismiss);
      reduced.removeEventListener("change", preference);
      if (content) content.inert = false;
      window.dispatchEvent(new Event("entrance-end"));
    };
  }, []);
  return (
    <div
      className="entrance-overlay"
      data-leaving={leaving}
      role="dialog"
      aria-modal="true"
      aria-label="SHEEPKINN 入场动画，可按 Escape 跳过"
    >
      {active && (
        <iframe ref={frame} src="/intro/index.html" title="SHEEPKINN 文字隧道" tabIndex={-1} />
      )}
    </div>
  );
}
