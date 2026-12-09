const marker = /^\[!([\p{L}\p{N}_-]+)(?:\|(#[0-9a-f]{3}(?:[0-9a-f]{3})?))?(?:\|([^\]\r\n]+))?\][ \t]*/iu;

function visit(node) {
  const paragraphIndex = node.tagName === 'blockquote'
    ? node.children.findIndex(child => child.type !== 'text' || child.value.trim())
    : -1;
  const paragraph = node.children?.[paragraphIndex];
  const first = paragraph?.children?.[0];
  if (paragraph?.tagName === 'p' && first?.type === 'text') {
    const match = first.value.match(marker);
    if (match) {
      const [prefix, kind, color, icon] = match;
      const title = [];
      const body = paragraph.children;
      first.value = first.value.slice(prefix.length);
      while (body.length) {
        const child = body[0];
        if (child.tagName === 'br') {
          body.shift();
          break;
        }
        if (child.type === 'text' && child.value.includes('\n')) {
          const split = child.value.indexOf('\n');
          title.push({ type: 'text', value: child.value.slice(0, split) });
          child.value = child.value.slice(split + 1);
          if (!child.value) body.shift();
          break;
        }
        const token = body.shift();
        if (token.type !== 'text' || token.value.trim()) title.push(token);
      }
      if (!title.some(child => child.type !== 'text' || child.value.trim())) {
        title.push({ type: 'text', value: kind.toUpperCase() });
      }
      if (icon) title.unshift({ type: 'text', value: `${icon} ` });
      if (!body.length) node.children.splice(paragraphIndex, 1);
      node.tagName = 'aside';
      node.properties = {
        ...node.properties,
        className: ['callout', 'article-callout'],
        dataCallout: kind.toLowerCase(),
        ...(color && { style: `--callout-accent: ${color}` }),
      };
      node.children.unshift({
        type: 'element', tagName: 'div', properties: { className: ['article-callout-title'] }, children: title,
      });
    }
  }
  node.children?.forEach(visit);
}

export default function rehypeCallouts() {
  return visit;
}
