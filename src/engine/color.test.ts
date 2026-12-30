import { describe, expect, it } from 'vitest';
import { contrastText, mixHex } from './color';

describe('color helpers', () => {
  it('mixes two hex colors', () => {
    expect(mixHex('#000000', '#ffffff', 0.5)).toBe('#808080');
  });

  it('chooses readable text for light and dark surfaces', () => {
    expect(contrastText('#ffffff')).toBe('#1a1a1a');
    expect(contrastText('#1f1f1f')).toBe('#f7f7f5');
  });
});
