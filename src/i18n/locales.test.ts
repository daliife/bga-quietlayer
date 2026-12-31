import { describe, expect, it } from 'vitest';
import { resolveLocale } from './locales';
import { MESSAGES, translate } from './messages';
import { LOCALE_IDS } from './locales';

describe('resolveLocale', () => {
  it('uses the saved language when the preference is explicit', () => {
    expect(resolveLocale('ca', 'en-US')).toBe('ca');
  });

  it('follows the browser language when the preference is auto', () => {
    expect(resolveLocale('auto', 'ca-ES')).toBe('ca');
    expect(resolveLocale('auto', 'es')).toBe('es');
    expect(resolveLocale('auto', 'pt-BR')).toBe('pt');
  });

  it('falls back to English for unsupported browser languages', () => {
    expect(resolveLocale('auto', 'ja-JP')).toBe('en');
  });
});

describe('messages', () => {
  it('defines the same keys for every supported language', () => {
    const englishKeys = Object.keys(MESSAGES.en).sort();
    const englishPresetKeys = Object.keys(MESSAGES.en.presets).sort();

    for (const locale of LOCALE_IDS) {
      expect(Object.keys(MESSAGES[locale]).sort()).toEqual(englishKeys);
      expect(Object.keys(MESSAGES[locale].presets).sort()).toEqual(englishPresetKeys);
    }
  });

  it('interpolates the active preset name', () => {
    expect(translate('ca', 'onUsing', { preset: 'Quiet Light' })).toBe(
      'Activat. S’usa Quiet Light.',
    );
  });
});
