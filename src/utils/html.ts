const ALLOWED_TAGS = new Set(['P', 'UL', 'OL', 'LI', 'BR', 'STRONG', 'EM', 'B', 'I', 'SPAN']);

export function sanitizeHtml(html: string): string {
  if (!html) return '';

  const template = document.createElement('template');
  template.innerHTML = html;

  const walk = (node: ParentNode) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.ELEMENT_NODE) {
        const element = child as HTMLElement;
        if (!ALLOWED_TAGS.has(element.tagName)) {
          const fragment = document.createDocumentFragment();
          while (element.firstChild) fragment.appendChild(element.firstChild);
          element.replaceWith(fragment);
          walk(node);
          return;
        }

        [...element.attributes].forEach((attr) => element.removeAttribute(attr.name));
        walk(element);
      } else if (child.nodeType === Node.COMMENT_NODE) {
        child.remove();
      }
    });
  };

  walk(template.content);
  return template.innerHTML;
}
