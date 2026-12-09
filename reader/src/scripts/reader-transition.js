(() => {
  const storageKey = 'sheepkinn-reader-from';
  const homeScrollKey = 'sheepkinn-reader-home-scroll';
  const isArticle = (value) => /^\/posts\/[^/]+\/?$/.test(value);
  const root = document.documentElement;

  addEventListener('pagehide', () => {
    root.removeAttribute('data-reader-reveal');
    try {
      sessionStorage.setItem(storageKey, location.pathname);
      if (location.pathname === '/') sessionStorage.setItem(homeScrollKey, String(scrollY));
    } catch {
      // Native navigation remains available when storage is blocked.
    }
  });

  addEventListener('onpagereveal' in window ? 'pagereveal' : 'pageshow', () => {
    let previous;
    let homeScroll;
    try {
      previous = sessionStorage.getItem(storageKey);
      sessionStorage.removeItem(storageKey);
      homeScroll = sessionStorage.getItem(homeScrollKey);
    } catch {
      return;
    }

    const path = location.pathname;
    const returning = path === '/' && isArticle(previous ?? '');
    if (!returning && !(previous === '/' && isArticle(path))) return;

    const traversal = window.navigation?.activation?.navigationType === 'traverse' ||
      performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
    if (returning && traversal && homeScroll !== null && Number.isFinite(Number(homeScroll))) {
      // Set the outgoing homepage's position before capturing the destination frame.
      window.scrollTo({ top: Number(homeScroll), behavior: 'instant' });
    }
    root.setAttribute('data-reader-reveal', '');
  });
})();
