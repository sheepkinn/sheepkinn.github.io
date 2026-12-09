async (page) => {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const origin = 'http://127.0.0.1:4322';
  const checks = [];
  await page.goto(origin + '/');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.mobile-menu summary').focus();
  await page.keyboard.press('Enter');
  assert(await page.locator('.mobile-menu').evaluate((el) => el.open), 'Keyboard menu open failed');
  await page.keyboard.press('Escape');
  assert(
    !(await page.locator('.mobile-menu').evaluate((el) => el.open)),
    'Escape menu close failed'
  );
  assert(
    await page.locator('.mobile-menu summary').evaluate((el) => el === document.activeElement),
    'Menu focus not restored'
  );
  await page.locator('.mobile-menu summary').click();
  await page.locator('.mobile-menu nav a[href="/series/"]').click();
  assert(page.url().endsWith('/series/'), 'Touch menu navigation failed');
  const touch = await page
    .context()
    .browser()
    .newContext({ hasTouch: true, viewport: { width: 390, height: 844 } });
  const touchPage = await touch.newPage();
  await touchPage.goto(origin + '/');
  await touchPage.locator('.mobile-menu summary').tap();
  assert(await touchPage.locator('.mobile-menu').evaluate((el) => el.open), 'Touch menu failed');
  await touch.close();
  checks.push('mobile menu: keyboard, Escape, focus restoration, touch navigation');
  await page.goto(origin + '/');
  await page.locator('[data-search-palette-trigger]').click();
  await page.locator('[data-search-palette-input]').fill('Neovim');
  assert(
    await page
      .locator('[data-search-palette-results]')
      .innerText()
      .then((t) => t.includes('12 月 2 日小记')),
    'Quick search failed'
  );
  await page.keyboard.press('Escape');
  assert(
    await page.locator('[data-search-palette]').evaluate((el) => !el.open),
    'Search Escape failed'
  );
  await page.keyboard.press('Control+k');
  await page.locator('[data-search-palette-input]').fill('12 月 3 日');
  await page.keyboard.press('Enter');
  await page.waitForURL('**/posts/post-2/');
  checks.push('quick search: trigger, match, Escape, Ctrl+K, Enter navigation');
  await page.goto(origin + '/posts/');
  await page.locator('[data-feed-search]').fill('Neovim');
  assert((await page.locator('[data-feed-item]:visible').count()) === 1, 'Archive search failed');
  await page.locator('[data-feed-search]').fill('');
  await page.locator('[data-feed-filter="category:技术"]').click();
  assert((await page.locator('[data-feed-item]:visible').count()) === 3, 'Category filter failed');
  await page.locator('[data-feed-search]').fill('no-such-content-8417');
  assert(await page.locator('[data-feed-empty]').isVisible(), 'Empty filter state failed');
  checks.push('archive: text filter, category filter, empty state');
  await page.goto(origin + '/search/?q=Neovim');
  await page.locator('.pagefind-ui__result').first().waitFor();
  assert(
    (await page.locator('.pagefind-ui__results').innerText()).includes('12 月 2 日小记'),
    'Fulltext URL query failed'
  );
  await page.locator('.pagefind-ui__search-input').fill('奥尔良鸡腿');
  await page.waitForFunction(() =>
    document.querySelector('.pagefind-ui__results')?.textContent?.includes('12 月 2 日小记')
  );
  checks.push('Pagefind: query string and Chinese body-only search');
  await page.locator('.pagefind-ui__search-input').fill('NONEXISTENT8417');
  await page.waitForFunction(() =>
    document.querySelector('.pagefind-ui__message')?.textContent?.includes('NONEXISTENT8417')
  );
  checks.push('Pagefind: empty state');
  await page.goto(origin + '/posts/editorial-lab/');
  assert((await page.locator('.katex').count()) >= 2, 'Math rendering failed');
  await page.locator('.mobile-outline summary').click();
  await page.locator('.mobile-outline a').first().click();
  assert(new URL(page.url()).hash.length > 1, 'Outline links failed');
  await page.locator('#prose-content img').first().click();
  assert(await page.locator('#lightbox').evaluate((el) => el.open), 'Image lightbox failed');
  await page.keyboard.press('Escape');
  await page.evaluate(() => document.querySelector('.reading-end').scrollIntoView());
  await page.waitForFunction(() => {
    const el = document.querySelector('[data-reading-progress]');
    return el && Number(getComputedStyle(el).transform.split(',')[0].replace('matrix(', '')) > 0.8;
  });
  checks.push('article: math, outline anchors, lightbox, reading progress');
  await page.goto(origin + '/');
  const initial = await page.locator('html').getAttribute('data-theme');
  await page.locator('#theme-toggle').click();
  const changed = await page.locator('html').getAttribute('data-theme');
  assert(initial !== changed, 'Theme change failed');
  await page.reload();
  assert(
    changed === (await page.locator('html').getAttribute('data-theme')),
    'Theme persistence failed'
  );
  await page.screenshot({ path: 'output/playwright/home-dark-mobile.png', fullPage: true });
  await page.locator('#theme-toggle').click();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert(
    await page
      .locator('.story-image img')
      .first()
      .evaluate((el) => parseFloat(getComputedStyle(el).transitionDuration) < 0.01),
    'Reduced motion failed'
  );
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  checks.push('theme: toggle and persistence; reduced-motion CSS');
  for (const legacy of ['/posts/post-1.html', '/posts/post-4.html', '/pages/blog.html']) {
    await page.goto(origin + legacy);
    await page.waitForURL((url) => !url.pathname.endsWith('.html'));
  }
  checks.push('legacy .html redirects');
  return { passed: checks.length, checks };
}
