import mermaidUrl from '../assets/vendor/mermaid.min.js?url';

type Mermaid = {
  initialize: (options: Record<string, unknown>) => void;
  render: (id: string, source: string) => Promise<{ svg: string }>;
};

let renderer: Promise<Mermaid> | undefined;
function loadMermaid() {
  renderer ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = mermaidUrl;
    script.onload = () => {
      const mermaid = (window as Window & { mermaid?: Mermaid }).mermaid;
      if (!mermaid) return reject(new Error('Mermaid is unavailable'));
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        suppressErrorRendering: true,
        theme: 'base',
        fontFamily: 'system-ui, sans-serif',
        htmlLabels: false,
        themeCSS: `
          .node rect, .node circle, .node polygon, .node path {
            fill: var(--wash) !important;
            stroke: var(--rule) !important;
          }
          .nodeLabel, .nodeLabel tspan, .label text { fill: var(--ink) !important; }
          .flowchart-link { stroke: var(--muted) !important; }
          .marker { fill: var(--muted) !important; stroke: var(--muted) !important; }
        `,
      });
      resolve(mermaid);
    };
    script.onerror = () => reject(new Error('Mermaid could not load'));
    document.head.append(script);
  });
  return renderer;
}

export function mountMermaid() {
  const blocks = [...document.querySelectorAll('#prose-content pre[data-language="mermaid"]')];
  if (!blocks.length) return;

  const render = async (pre: Element) => {
    const block = pre.closest('.expressive-code');
    const source = [...pre.querySelectorAll('.ec-line .code')].map(line => line.textContent).join('\n');
    if (!block || !source.trim()) return;

    try {
      const mermaid = await loadMermaid();
      const { svg } = await mermaid.render(`article-mermaid-${blocks.indexOf(pre)}`, source);
      const figure = document.createElement('figure');
      figure.className = 'reading-diagram';
      const viewport = document.createElement('div');
      viewport.className = 'reading-diagram-viewport';
      viewport.setAttribute('role', 'region');
      viewport.setAttribute('aria-label', 'Mermaid 流程图');
      viewport.tabIndex = 0;
      viewport.innerHTML = svg;
      const diagram = viewport.querySelector('svg');
      if (diagram) diagram.style.minWidth = `${Math.min(diagram.viewBox.baseVal.width, 680)}px`;
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = '查看 Mermaid 源码';
      details.append(summary);
      block.before(figure);
      figure.append(viewport, details);
      details.append(block);
    } catch {
      // The original code block remains readable when a diagram cannot render.
    }
  };

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      void render(entry.target);
    }
  }, { rootMargin: '450px' });
  blocks.forEach(block => observer.observe(block));
}
