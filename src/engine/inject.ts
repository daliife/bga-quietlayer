import { QUIETLAYER_ATTR, STYLE_ELEMENT_ID } from '@/bga/theme-state';

export function getStyleElement(doc: Document = document): HTMLStyleElement | null {
  return doc.getElementById(STYLE_ELEMENT_ID) as HTMLStyleElement | null;
}

export function applyCss(css: string, doc: Document = document): HTMLStyleElement {
  let style = getStyleElement(doc);

  if (!style) {
    style = doc.createElement('style');
    style.id = STYLE_ELEMENT_ID;
    style.setAttribute('data-bga-quietlayer-style', 'true');
    (doc.head ?? doc.documentElement).appendChild(style);
  }

  if (style.textContent !== css) {
    style.textContent = css;
  }

  return style;
}

export function removeCss(doc: Document = document): void {
  getStyleElement(doc)?.remove();
}

export function setQuietLayerState(
  state: 'on' | 'off' | 'skipped-dark',
  root: HTMLElement = document.documentElement,
): void {
  root.setAttribute(QUIETLAYER_ATTR, state);
}
