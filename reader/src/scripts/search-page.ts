import { withBase } from '../utils/paths';

type PagefindUIOptions = {
  element: string;
  showSubResults: boolean;
  translations: {
    placeholder: string;
    zero_results: string;
  };
};

declare global {
  interface Window {
    PagefindUI?: new (options: PagefindUIOptions) => unknown;
  }
}

const isProductionBuild = import.meta.env.PROD;

function loadPagefindCss() {
  if (document.querySelector('link[data-pagefind-ui-css]')) return;

  const link = document.createElement('link');
  link.href = withBase('/pagefind/pagefind-ui.css');
  link.rel = 'stylesheet';
  link.dataset.pagefindUiCss = 'true';
  document.head.append(link);
}

async function loadPagefindUi() {
  if (window.PagefindUI) return Promise.resolve();
  if (!isProductionBuild) {
    throw new Error('Pagefind UI is not available');
  }

  loadPagefindCss();

  const existing = document.querySelector<HTMLScriptElement>('script[data-pagefind-ui]');
  if (existing) {
    return new Promise<void>((resolve, reject) => {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', reject, { once: true });
    });
  }

  return new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = withBase('/pagefind/pagefind-ui.js');
    script.dataset.pagefindUi = 'true';
    script.onload = () => resolve();
    script.onerror = reject;
    document.head.append(script);
  });
}

async function initSearchPage() {
  const el = document.getElementById('search');
  if (!el || el.dataset.pagefindReady === 'true') return;
  el.dataset.pagefindReady = 'true';
  try {
    await loadPagefindUi();
    if (!window.PagefindUI) throw new Error('Pagefind UI failed to load');
    el.replaceChildren();
    new window.PagefindUI({
      element: '#search',
      showSubResults: true,
      translations: {
        placeholder: '搜索全文，试试「Neovim」…',
        zero_results: '没有找到与 [QUERY] 相关的文章',
      },
    });
    el.setAttribute('aria-busy', 'false');
    const query = new URLSearchParams(location.search).get('q');
    const input = el.querySelector<HTMLInputElement>('input[type="text"], input[type="search"]');
    if (query && input) { input.value = query; input.dispatchEvent(new Event('input', { bubbles: true })); }
  } catch {
    el.setAttribute('aria-busy', 'false');
    const items: { title: string; description: string; href: string }[] = JSON.parse(document.getElementById('search-palette-data')?.textContent ?? '[]');
    el.replaceChildren();
    const label = document.createElement('label');
    label.textContent = '搜索标题与摘要';
    const input = document.createElement('input');
    input.type = 'search';
    input.placeholder = '输入关键词…';
    label.append(input);
    const note = document.createElement('p');
    note.className = 'search-fallback';
    note.textContent = isProductionBuild ? '全文索引暂时无法加载，当前搜索标题与摘要。' : '开发预览：当前搜索标题与摘要。生产构建支持正文全文搜索。';
    const results = document.createElement('div');
    results.className = 'fallback-results';
    results.setAttribute('aria-live', 'polite');
    const render = () => {
      const query = input.value.trim().toLocaleLowerCase();
      results.replaceChildren();
      const matches = query ? items.filter(p => `${p.title} ${p.description}`.toLocaleLowerCase().includes(query)) : [];
      for (const item of matches) {
        const link = document.createElement('a');
        link.href = item.href; link.textContent = item.title;
        results.append(link);
      }
      if (query && !matches.length) results.textContent = '没有找到匹配的文章。';
    };
    input.addEventListener('input', render);
    el.append(label, note, results);
    input.value = new URLSearchParams(location.search).get('q') ?? '';
    render();
  }
}

export function mountSearchPage() {
  void initSearchPage();
}
