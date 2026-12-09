const labels: Record<string, string> = { macos: 'macOS', windows: 'Windows', linux: 'Linux' };
const storageKey = 'paper-code-platform';

export function mountCodePlatforms() {
  let preference: string | null = null;
  try {
    preference = localStorage.getItem(storageKey);
  } catch {
    // Platform selection also works when storage is unavailable.
  }

  const groups: ((platform: string | null) => void)[] = [];
  for (const first of document.querySelectorAll<HTMLElement>('.paper-code[data-code-platform]')) {
    if (first.parentElement?.classList.contains('paper-code-platforms')) continue;
    const panes = new Map([[first.dataset.codePlatform!, first]]);
    let sibling = first.nextElementSibling;
    while (sibling instanceof HTMLElement && sibling.matches('.paper-code[data-code-platform]')) {
      const platform = sibling.dataset.codePlatform!;
      if (panes.has(platform)) break;
      panes.set(platform, sibling);
      sibling = sibling.nextElementSibling;
    }
    if (panes.size < 2) continue;

    const group = document.createElement('div');
    group.className = 'paper-code-platforms';
    const options = document.createElement('div');
    options.className = 'paper-code-platform-options';
    options.setAttribute('role', 'group');
    options.setAttribute('aria-label', '代码运行平台');
    first.before(group);
    group.append(options, ...panes.values());

    const buttons = new Map<string, HTMLButtonElement>();
    for (const platform of panes.keys()) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = labels[platform];
      button.addEventListener('click', () => {
        preference = platform;
        try {
          localStorage.setItem(storageKey, platform);
        } catch {
          // Keep the preference for the current page.
        }
        groups.forEach((select) => select(platform));
      });
      buttons.set(platform, button);
      options.append(button);
    }

    const select = (requested: string | null) => {
      if (requested && !panes.has(requested) && buttons.has(group.dataset.activePlatform ?? ''))
        return;
      const selected = requested && panes.has(requested) ? requested : first.dataset.codePlatform!;
      group.dataset.activePlatform = selected;
      for (const [platform, pane] of panes) {
        pane.hidden = platform !== selected;
        buttons.get(platform)!.setAttribute('aria-pressed', String(platform === selected));
      }
    };
    groups.push(select);
    select(preference);
  }
}
