import { useEffect } from "react";
import Lenis from "lenis";

/** One window-scrolling owner shared by all routes and animation sections. */
export function SmoothScroll() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let controller: Lenis | undefined;
    const configure = () => {
      controller?.destroy();
      controller = undefined;
      if (reduced.matches) return;
      controller = new Lenis({
        autoRaf: true,
        smoothWheel: true,
        syncTouch: false,
        lerp: 0.0575,
        anchors: true,
        stopInertiaOnNavigate: true,
        prevent: (node) => node.hasAttribute("data-lenis-prevent"),
      });
      if (document.documentElement.dataset["entrance"] === "play") controller.stop();
    };
    const stop = () => controller?.stop();
    const start = () => controller?.start();
    const settle = () => controller?.scrollTo(window.scrollY, { immediate: true, force: true });
    configure();
    addEventListener("entrance-start", stop);
    addEventListener("entrance-end", start);
    addEventListener("page-navigation", settle);
    reduced.addEventListener("change", configure);
    return () => {
      reduced.removeEventListener("change", configure);
      removeEventListener("entrance-start", stop);
      removeEventListener("entrance-end", start);
      removeEventListener("page-navigation", settle);
      controller?.destroy();
    };
  }, []);
  return null;
}
