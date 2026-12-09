export function mountArticleNotes() {
  const content = document.getElementById('prose-content');
  if (!content?.querySelector('[data-footnote-ref]') || !('showPopover' in HTMLElement.prototype)) return;

  const note = document.createElement('aside');
  note.className = 'reading-note';
  note.setAttribute('popover', 'auto');
  note.setAttribute('role', 'dialog');
  note.setAttribute('aria-label', '术语旁注');
  note.tabIndex = -1;
  document.body.append(note);

  content.addEventListener('click', (event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const ref = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[data-footnote-ref]') : null;
    if (!ref) return;
    const definition = document.getElementById(decodeURIComponent(ref.hash.slice(1)));
    if (!definition) return;

    event.preventDefault();
    if (note.matches(':popover-open')) note.hidePopover();
    const copy = definition.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('[data-footnote-backref]').forEach(back => back.remove());
    copy.querySelectorAll<HTMLAnchorElement>('a[href^="https://"]').forEach(link => {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });

    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = '×';
    close.setAttribute('aria-label', '关闭旁注');
    close.addEventListener('click', () => { note.hidePopover(); ref.focus({ preventScroll: true }); });
    note.replaceChildren(...copy.childNodes, close);
    note.showPopover();
    const origin = ref.getBoundingClientRect();
    const prose = content.getBoundingClientRect();
    const gap = 12;
    const width = note.offsetWidth;
    const height = note.offsetHeight;
    const alongside = prose.right + width + 2 * gap <= innerWidth;
    const below = origin.bottom + height + 2 * gap <= innerHeight;
    note.style.left = `${alongside ? prose.right + gap : Math.max(gap, Math.min(origin.left, innerWidth - width - gap))}px`;
    const top = alongside ? origin.top : below ? origin.bottom + gap : origin.top - height - gap;
    note.style.top = `${Math.max(gap, Math.min(top, innerHeight - height - gap))}px`;
    note.focus({ preventScroll: true });
  });
}
