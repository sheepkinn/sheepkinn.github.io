function noteCharacters(copy: HTMLElement) {
  const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode as Text);
  const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter() : undefined;
  const characters: HTMLElement[] = [];
  for (const node of textNodes) {
    const fragment = document.createDocumentFragment();
    const segments = segmenter
      ? Array.from(segmenter.segment(node.data), ({ segment }) => segment)
      : Array.from(node.data);
    for (const segment of segments) {
      if (!segment.trim()) {
        fragment.append(segment);
        continue;
      }
      const character = document.createElement('span');
      character.className = 'mag-note-character';
      character.textContent = segment;
      fragment.append(character);
      characters.push(character);
    }
    node.replaceWith(fragment);
  }
  return characters;
}

function followingCharacters(wrapper: HTMLElement) {
  if (!wrapper.closest('p')) return [];
  const tail = document.createElement('span');
  wrapper.after(tail);
  while (tail.nextSibling) {
    const sibling = tail.nextSibling;
    if (sibling instanceof Element && sibling.matches('.mag-sidenote')) break;
    tail.append(sibling);
  }
  return noteCharacters(tail);
}

function sweepText(parts: HTMLElement[], show: boolean) {
  const stagger = Math.min(6, 160 / Math.max(1, parts.length - 1));
  return parts.map((part, index) =>
    part.animate([{ opacity: getComputedStyle(part).opacity }, { opacity: show ? 1 : 0 }], {
      duration: 105,
      delay: index * stagger,
      easing: 'ease-out',
      fill: 'both',
    })
  );
}

function followingParagraphs(wrapper: HTMLElement) {
  const paragraphs: HTMLElement[] = [];
  let next = wrapper.closest('p')?.nextElementSibling;
  while (next instanceof HTMLParagraphElement) {
    paragraphs.push(next);
    next = next.nextElementSibling;
  }
  return paragraphs;
}

function sweepParagraphs(paragraphs: HTMLElement[], show: boolean) {
  return paragraphs.map((paragraph, index) => {
    const style = getComputedStyle(paragraph);
    const start = show
      ? { clipPath: 'inset(0 100% 0 0)', opacity: 0 }
      : {
          clipPath: style.clipPath === 'none' ? 'inset(0)' : style.clipPath,
          opacity: style.opacity,
        };
    const end = show
      ? { clipPath: 'inset(0)', opacity: 1 }
      : { clipPath: 'inset(0 0 0 100%)', opacity: 0 };
    return paragraph.animate([start, end], {
      duration: show ? 260 : 200,
      delay: 45 + Math.min(90, index * 30),
      easing: 'ease-in-out',
      fill: 'both',
    });
  });
}

for (const flow of document.querySelectorAll<HTMLElement>('.mag-flow')) {
  const entries = [...flow.querySelectorAll<HTMLElement>('.mag-sidenote')].map((wrapper) => ({
    wrapper,
    source: wrapper.querySelector<HTMLElement>('.mag-source')!,
    ref: wrapper.querySelector<HTMLAnchorElement>('.mag-note-ref')!,
    note: wrapper.querySelector<HTMLElement>('.mag-note')!,
    back: wrapper.querySelector<HTMLAnchorElement>('.mag-note-back')!,
    rule: wrapper.querySelector<HTMLElement>('.mag-note-rule')!,
    characters: noteCharacters(wrapper.querySelector<HTMLElement>('.mag-note-copy')!),
    tail: followingCharacters(wrapper),
    paragraphs: followingParagraphs(wrapper),
    inlineEffects: [] as Animation[],
    preferences: new Map<string, boolean>(),
  }));
  if (!entries.length) continue;
  const obstacles = [...flow.querySelectorAll<HTMLElement>(':scope > .mag-margin--right')];
  const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mode = '';
  let highlightTimer = 0;

  function layout() {
    const next = getComputedStyle(flow).getPropertyValue('--note-mode').trim() || 'inline';
    if (next !== mode) {
      mode = next;
      flow.toggleAttribute('data-side-notes', mode !== 'inline');
      for (const { note, ref, preferences, inlineEffects } of entries) {
        inlineEffects.splice(0).forEach((effect) => effect.cancel());
        note.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
        note.removeAttribute('data-animating');
        const open =
          preferences.get(mode) ??
          (location.hash === '#' + note.id ||
            (mode !== 'inline' && !flow.hasAttribute('data-notes-collapsed')));
        note.toggleAttribute('data-open', open);
        note.inert = !open;
        ref.setAttribute('aria-expanded', String(open));
      }
    }
    if (mode === 'inline') return;
    const frame = flow.getBoundingClientRect();
    const origin = frame.top;
    const bottoms = { left: 0, right: 0 };
    for (const { note, wrapper, ref, back } of entries) {
      const anchor = ref.getBoundingClientRect();
      const side =
        mode === 'margin' && anchor.left + anchor.width / 2 < frame.left + frame.width / 2
          ? 'left'
          : 'right';
      wrapper.dataset.side = side;
      if (!note.hasAttribute('data-open')) continue;
      const box = note.getBoundingClientRect();
      let top = Math.max(
        bottoms[side],
        anchor.top - origin - (back.getBoundingClientRect().top - box.top)
      );
      for (const obstacle of side === 'right' ? obstacles : []) {
        const rect = obstacle.getBoundingClientRect();
        if (top + box.height > rect.top - origin - 12 && top < rect.bottom - origin + 12)
          top = rect.bottom - origin + 12;
      }
      note.style.setProperty('--mag-note-top', top + 'px');
      bottoms[side] = top + box.height + 12;
    }
    flow.style.setProperty('--mag-notes-height', Math.max(bottoms.left, bottoms.right) + 'px');
  }

  flow.dataset.enhanced = '';
  for (const {
    ref,
    source,
    note,
    back,
    rule,
    characters,
    tail,
    paragraphs,
    inlineEffects,
    preferences,
  } of entries) {
    ref.setAttribute('role', 'button');
    ref.addEventListener('keydown', (event) => {
      if (event.key === ' ') {
        event.preventDefault();
        ref.click();
      }
    });
    ref.addEventListener('click', async (event) => {
      event.preventDefault();
      const open = ref.getAttribute('aria-expanded') !== 'true';
      preferences.set(mode, open);
      if (mode === 'inline') {
        ref.setAttribute('aria-expanded', String(open));
        const outgoing = note.hasAttribute('data-open') ? [...characters, ...tail] : tail;
        const exit = reduceMotion()
          ? []
          : [...sweepText(outgoing, false), ...sweepParagraphs(paragraphs, false)];
        inlineEffects.splice(0).forEach((effect) => effect.cancel());
        inlineEffects.push(...exit);
        note.setAttribute('data-animating', '');
        const finished = await Promise.all(exit.map((effect) => effect.finished.catch(() => null)));
        if (finished.includes(null) || mode !== 'inline') return;

        note.toggleAttribute('data-open', open);
        note.inert = !open;
        const incoming = open ? [...characters, ...tail] : tail;
        const enter = reduceMotion()
          ? []
          : [
              ...incoming.map((part, index) =>
                part.animate([{ opacity: 0 }, { opacity: 1 }], {
                  duration: 140,
                  delay: index * Math.min(6, 220 / Math.max(1, incoming.length - 1)),
                  easing: 'ease-out',
                  fill: 'both',
                })
              ),
              ...sweepParagraphs(paragraphs, true),
            ];
        inlineEffects.splice(0).forEach((effect) => effect.cancel());
        inlineEffects.push(...enter);
        const entered = await Promise.all(enter.map((effect) => effect.finished.catch(() => null)));
        if (entered.includes(null)) return;
        inlineEffects.splice(0).forEach((effect) => effect.cancel());
        note.removeAttribute('data-animating');
        return;
      }
      const visible = note.hasAttribute('data-open');
      const active = note.getAnimations({ subtree: true });
      const text = [back, ...characters];
      const startRule = visible ? getComputedStyle(rule).transform : 'scaleX(0)';
      const startText = text.map((part) => ({
        opacity: visible ? getComputedStyle(part).opacity : '0',
        left: visible && active.length ? getComputedStyle(part).left : visible ? '0px' : '-0.26em',
      }));
      active.forEach((animation) => animation.cancel());
      ref.setAttribute('aria-expanded', String(open));
      note.inert = !open;
      if (!reduceMotion()) {
        note.setAttribute('data-animating', '');
        note.setAttribute('data-open', '');
        layout();
        const start: Keyframe = {};
        const end: Keyframe = {};
        const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
        const stagger = Math.min(8, 185 / Math.max(1, text.length - 1));
        const textTime = 120 + stagger * (text.length - 1);
        const duration = textTime + 85;
        const animation = note.animate([start, end], {
          duration,
          easing,
          fill: 'both',
        });
        const ruleMotion = rule.animate(
          [{ transform: startRule }, { transform: open ? 'scaleX(1)' : 'scaleX(0)' }],
          {
            duration: open ? 175 : 130,
            delay: open ? 0 : Math.max(0, duration - 130),
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'both',
          }
        );
        // Use the same timeline origin so the rule cannot paint a separate first frame.
        const startTime = document.timeline.currentTime;
        animation.startTime = ruleMotion.startTime = startTime;
        text.forEach((part, index) => {
          const order = open ? index : text.length - index - 1;
          const characterMotion = part.animate(
            [startText[index], { opacity: open ? 1 : 0, left: open ? '0px' : '-0.26em' }],
            {
              duration: 120,
              delay: (open ? 85 : 0) + order * stagger,
              easing: 'ease-out',
              fill: 'both',
            }
          );
          characterMotion.startTime = startTime;
        });
        animation.onfinish = () => {
          note.toggleAttribute('data-open', open);
          note.getAnimations({ subtree: true }).forEach((effect) => effect.cancel());
          note.removeAttribute('data-animating');
          layout();
        };
      } else {
        note.toggleAttribute('data-open', open);
        note.removeAttribute('data-animating');
        layout();
      }
    });
    note.addEventListener('click', (event) => {
      if ((event.target as Element).closest('a') && !back.contains(event.target as Node)) return;
      event.preventDefault();
      clearTimeout(highlightTimer);
      entries.forEach((entry) => entry.source.classList.remove('is-lit'));
      source.classList.add('is-lit');
      ref.focus({ preventScroll: true });
      source.scrollIntoView({ block: 'nearest', behavior: reduceMotion() ? 'instant' : 'smooth' });
      highlightTimer = window.setTimeout(() => source.classList.remove('is-lit'), 2200);
    });
  }
  const observer = new ResizeObserver(layout);
  for (const item of [flow, ...flow.children, ...entries.map((entry) => entry.note)])
    observer.observe(item);
  window.addEventListener('resize', layout);
  document.fonts.ready.then(layout);
  layout();
}
