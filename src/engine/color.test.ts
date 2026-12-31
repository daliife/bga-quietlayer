import { describe, expect, it } from 'vitest';
import { contrastRatio, contrastText, mixHex, readableControlBorder, readableMuted } from './color';

describe('color helpers', () => {
  it('mixes two hex colors', () => {
    expect(mixHex('#000000', '#ffffff', 0.5)).toBe('#808080');
  });

  it('chooses readable text for light and dark surfaces', () => {
    expect(contrastText('#ffffff')).toBe('#1a1a1a');
    expect(contrastText('#1f1f1f')).toBe('#f7f7f5');
    expect(contrastText('#2f6fbf')).toBe('#f7f7f5');
  });

  it('keeps muted text at WCAG AA against page surfaces', () => {
    const muted = readableMuted('#3a342c', '#f4efe7', '#fbf8f3');
    expect(contrastRatio(muted, '#f4efe7')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(muted, '#fbf8f3')).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps dark muted text clearer than the minimum AA floor', () => {
    const muted = readableMuted('#f5f5f3', '#0f0f0f', '#303030', 0.28, 7);
    expect(contrastRatio(muted, '#0f0f0f')).toBeGreaterThanOrEqual(7);
    expect(contrastRatio(muted, '#303030')).toBeGreaterThanOrEqual(7);
  });

  it('keeps control borders at 3:1 against the surface', () => {
    const light = readableControlBorder('#ffffff', '#1c1c1c');
    const dark = readableControlBorder('#303030', '#f5f5f3', 0.34);
    expect(contrastRatio(light, '#ffffff')).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(dark, '#303030')).toBeGreaterThanOrEqual(3);
  });
});
