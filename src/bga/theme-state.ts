export const QUIETLAYER_ATTR = 'data-bga-quietlayer';
export const STYLE_ELEMENT_ID = 'bga-quietlayer-style';

export function isNativeDarkTheme(root: HTMLElement = document.documentElement): boolean {
  return root.classList.contains('dark') || root.getAttribute('data-theme') === 'dark';
}
