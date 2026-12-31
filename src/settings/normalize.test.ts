import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS, settingsFromPreset } from './defaults';
import { normalizeSettings } from './normalize';

describe('normalizeSettings', () => {
  it('returns defaults for invalid values', () => {
    expect(normalizeSettings(null)).toEqual(DEFAULT_SETTINGS);
    expect(normalizeSettings('nope')).toEqual(DEFAULT_SETTINGS);
  });

  it('keeps valid settings and repairs unknown fields', () => {
    expect(
      normalizeSettings({
        enabled: false,
        presetId: 'quiet-light',
      }),
    ).toEqual({
      ...DEFAULT_SETTINGS,
      enabled: false,
    });

    expect(
      normalizeSettings({
        enabled: 'yes',
        presetId: 'unknown',
      }),
    ).toEqual(DEFAULT_SETTINGS);
  });

  it('fills missing visual fields from the selected preset', () => {
    expect(
      normalizeSettings({
        enabled: true,
        presetId: 'neutral-soft',
      }),
    ).toEqual(settingsFromPreset('neutral-soft'));
  });

  it('keeps a supported language and repairs an unknown one', () => {
    expect(
      normalizeSettings({
        ...DEFAULT_SETTINGS,
        locale: 'ca',
      }),
    ).toEqual({
      ...DEFAULT_SETTINGS,
      locale: 'ca',
    });

    expect(
      normalizeSettings({
        ...DEFAULT_SETTINGS,
        locale: 'ja' as never,
      }),
    ).toEqual(DEFAULT_SETTINGS);
  });

  it('clamps numeric controls and rejects invalid colors', () => {
    expect(
      normalizeSettings({
        ...DEFAULT_SETTINGS,
        fontSize: 40,
        lineHeight: 0.5,
        borderRadius: 99,
        background: 'blue',
        surface: '#ABCDEF',
      }),
    ).toEqual({
      ...DEFAULT_SETTINGS,
      fontSize: 18,
      lineHeight: 1.25,
      borderRadius: 16,
      surface: '#abcdef',
    });
  });
});
