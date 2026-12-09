import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";

async function transitionArtworkPage(direction: "open" | "return", navigate: () => Promise<void>) {
  const root = document.documentElement;
  // Keep the capture viewport fixed and preserve the homepage's usual content width.
  const measure = document.createElement("div");
  measure.style.cssText = "position:fixed;visibility:hidden;width:100px;height:100px;overflow:auto;scrollbar-gutter:stable";
  document.body.append(measure);
  const gutter = measure.offsetWidth - measure.clientWidth;
  measure.remove();
  root.style.setProperty("--artwork-transition-gutter", `${gutter}px`);
  root.dataset["artworkTransition"] = direction;
  try {
    const transition = document.startViewTransition(navigate);
    // A skipped capture still runs the navigation callback.
    void transition.ready.catch(() => {});
    const fallback = window.setTimeout(() => transition.skipTransition(), 1500);
    try {
      await transition.finished;
    } finally {
      window.clearTimeout(fallback);
    }
  } finally {
    delete root.dataset["artworkTransition"];
    root.style.removeProperty("--artwork-transition-gutter");
  }
}

/** Keep existing editorial anchors while routing local pages without a reload. */
export function InternalNavigation() {
  const router = useRouter();
  useEffect(() => {
    let transitioning = false;
    let hasVisitedHome = location.pathname === "/";
    const unsubscribe = router.subscribe("onResolved", () => {
      if (router.state.location.pathname === "/") hasVisitedHome = true;
    });
    const navigate = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor =
        event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (
        !anchor ||
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self") ||
        anchor.rel.includes("external")
      )
        return;
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin) return;
      // Section links keep Lenis' anchor behavior. Static files stay native links.
      if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
      if (!/^\/(?:$|about\/?$|archive\/?$|artworks\/?$|sketches\/?$|journal\/[^/]+\/?$)/.test(url.pathname))
        return;
      event.preventDefault();
      // Lenis listens on window. A cross-page return hash must not be treated
      // as an in-page anchor after the router synchronously updates the URL.
      event.stopPropagation();
      if (transitioning) return;
      const currentPath = location.pathname.replace(/\/$/, "");
      const nextPath = url.pathname.replace(/\/$/, "");
      const opening = currentPath === "" && nextPath === "/artworks";
      const returning = currentPath === "/artworks" && nextPath === "";
      const scrollToArtworks = () => {
        if (returning) {
          document.getElementById("artworks")?.scrollIntoView({ behavior: "instant" });
        }
      };
      const navigateTo = async () => {
        window.dispatchEvent(new Event("page-navigation"));
        await router.navigate({
          to: url.pathname + url.search + url.hash,
          // The gallery sets its destination after the homepage has mounted.
          hashScrollIntoView: !returning && !(url.pathname === "/" && hasVisitedHome),
        });
        scrollToArtworks();
      };
      if (
        (opening || returning) &&
        typeof document.startViewTransition === "function" &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        transitioning = true;
        void transitionArtworkPage(opening ? "open" : "return", navigateTo)
          // Scroll again after the capture unfreezes the viewport, including skipped transitions.
          .then(scrollToArtworks)
          .catch(() => window.location.assign(url.href))
          .finally(() => {
            transitioning = false;
          });
      } else {
        void navigateTo().then(() => {
          if (returning) requestAnimationFrame(scrollToArtworks);
        });
      }
    };
    document.addEventListener("click", navigate);
    return () => {
      document.removeEventListener("click", navigate);
      unsubscribe();
    };
  }, [router]);
  return null;
}
