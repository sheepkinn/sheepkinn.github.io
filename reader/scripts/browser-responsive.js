async (page) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  const origin = 'http://127.0.0.1:4322';
  const routes = [
    '/',
    '/posts/editorial-lab/',
    '/posts/post-2/',
    '/posts/',
    '/categories/',
    '/series/',
    '/search/',
    '/projects/',
  ];
  const sizes = [360, 390, 430, 768, 820, 1024, 1280, 1600];
  const results = [];
  for (const width of sizes) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of routes) {
      const response = await page.goto(origin + route);
      if (response.status() !== 200) throw new Error(route + ': HTTP ' + response.status());
      await page.evaluate(() => document.fonts.ready);
      const state = await page.evaluate(() => ({
        width: innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        mainWidth: document.querySelector('main').getBoundingClientRect().width,
        headings: document.querySelectorAll('h1').length,
        brokenImages: Array.from(document.images)
          .filter((i) => i.complete && i.currentSrc && i.naturalWidth === 0)
          .map((i) => i.currentSrc),
      }));
      if (state.documentWidth > width + 1)
        throw new Error(width + ' ' + route + ' overflows: ' + JSON.stringify(state));
      if (state.headings !== 1 || state.brokenImages.length)
        throw new Error(route + ': ' + JSON.stringify(state));
      results.push({ width, route, overflow: state.documentWidth - width });
    }
    await page.goto(origin + '/');
    await page.evaluate(async () => {
      for (const img of document.images) img.loading = 'eager';
      await Promise.all(
        [...document.images]
          .filter((img) => img.currentSrc)
          .map((img) => img.decode().catch(() => {}))
      );
    });
    if (width >= 1024) {
      const titleWidth = await page
        .locator('.archive-title')
        .first()
        .evaluate((el) => el.getBoundingClientRect().width);
      if (titleWidth < 300) throw new Error('Archive title column collapsed');
    }
    if ([390, 820, 1440, 1600].includes(width))
      await page.screenshot({ path: 'output/playwright/home-' + width + '.png', fullPage: true });
  }
  await page.goto(origin + '/posts/editorial-lab/');
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.evaluate(async () => {
    for (const img of document.images) img.loading = 'eager';
    await Promise.all(
      [...document.images]
        .filter((img) => img.currentSrc)
        .map((img) => img.decode().catch(() => {}))
    );
  });
  await page.screenshot({ path: 'output/playwright/article-desktop.png', fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: 'output/playwright/article-mobile.png', fullPage: true });
  if (errors.length) throw new Error('Browser errors: ' + JSON.stringify(errors));
  return { passed: results.length, viewports: sizes, errors, results };
}
