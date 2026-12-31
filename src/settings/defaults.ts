import type { LocalePreference } from '@/i18n/locales';
import { PRESETS } from '@/presets';
import type { PresetId, QuietLayerSettings } from './types';

export const SETTINGS_VERSION = 3;

export function settingsFromPreset(
  presetId: PresetId,
  enabled = true,
  locale: LocalePreference = 'auto',
): QuietLayerSettings {
  return {
    enabled,
    presetId,
    locale,
    ...PRESETS[presetId].visual,
  };
}

export const DEFAULT_SETTINGS: QuietLayerSettings = settingsFromPreset('quiet-light');

export function activeSettings(settings: QuietLayerSettings): QuietLayerSettings {
  return settingsFromPreset(settings.presetId, settings.enabled, settings.locale);
}
