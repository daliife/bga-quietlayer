import { beforeEach, describe, expect, it } from 'vitest';
import { QUIETLAYER_ATTR, STYLE_ELEMENT_ID } from '@/bga/theme-state';
import { applyCss, getStyleElement, removeCss, setQuietLayerState } from './inject';

describe('style injection', () => {
  beforeEach(() => {
    document.documentElement.innerHTML = '<head></head><body></body>';
    document.documentElement.removeAttribute(QUIETLAYER_ATTR);
  });

  it('injects a single namespaced stylesheet and updates it in place', () => {
    applyCss('html { color: red; }');
    applyCss('html { color: blue; }');

    const styles = document.querySelectorAll(`#${STYLE_ELEMENT_ID}`);
    expect(styles).toHaveLength(1);
    expect(getStyleElement()?.textContent).toBe('html { color: blue; }');

    const style = getStyleElement();
    applyCss('html { color: blue; }');
    expect(getStyleElement()).toBe(style);
    expect(getStyleElement()?.textContent).toBe('html { color: blue; }');
  });

  it('removes the stylesheet cleanly', () => {
    applyCss('html { color: red; }');
    removeCss();

    expect(getStyleElement()).toBeNull();
  });

  it('records the QuietLayer state on the root element', () => {
    setQuietLayerState('on');
    expect(document.documentElement.getAttribute(QUIETLAYER_ATTR)).toBe('on');
  });
});
