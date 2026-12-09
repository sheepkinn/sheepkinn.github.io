import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    scrollRestorationBehavior: "instant",
    // All "return home" links restore the last homepage reading position,
    // including its section hash. Other pages retain per-history-entry behavior.
    getScrollRestorationKey: (location) =>
      location.pathname === "/" ? "sheepkinn-home" : (location.state.__TSR_key ?? location.href),
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
