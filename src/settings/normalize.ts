import { isLocalePreference } from '@/i18n/locales';
import { PRESETS } from '@/presets';
import { DEFAULT_SETTINGS, settingsFromPreset } from './defaults';
import {
  isBorderStyle,
  isDensity,
  isFontFamily,
  isHexColor,
  isPresetId,
  type QuietLayerSettings,
} from './types';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function asNumber(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

export function normalizeSettings(value: unknown): QuietLayerSettings {
  if (!value || typeof value !== 'object') {
    return { ...DEFAULT_SETTINGS };
  }

  const candidate = value as Partial<QuietLayerSettings>;
  const presetId = isPresetId(candidate.presetId) ? candidate.presetId : DEFAULT_SETTINGS.presetId;
  const locale = isLocalePreference(candidate.locale) ? candidate.locale : DEFAULT_SETTINGS.locale;
  const preset = settingsFromPreset(presetId, DEFAULT_SETTINGS.enabled, locale);
  const visual = PRESETS[presetId].visual;

  return {
    enabled: typeof candidate.enabled === 'boolean' ? candidate.enabled : preset.enabled,
    presetId,
    locale,
    fontFamily: isFontFamily(candidate.fontFamily) ? candidate.fontFamily : visual.fontFamily,
    fontSize: clamp(asNumber(candidate.fontSize, visual.fontSize), 13, 18),
    lineHeight: clamp(asNumber(candidate.lineHeight, visual.lineHeight), 1.25, 1.8),
    background: isHexColor(candidate.background)
      ? candidate.background.toLowerCase()
      : visual.background,
    surface: isHexColor(candidate.surface) ? candidate.surface.toLowerCase() : visual.surface,
    text: isHexColor(candidate.text) ? candidate.text.toLowerCase() : visual.text,
    removeShadows:
      typeof candidate.removeShadows === 'boolean' ? candidate.removeShadows : visual.removeShadows,
    borderRadius: clamp(asNumber(candidate.borderRadius, visual.borderRadius), 0, 16),
    borderStyle: isBorderStyle(candidate.borderStyle) ? candidate.borderStyle : visual.borderStyle,
    density: isDensity(candidate.density) ? candidate.density : visual.density,
  };
}
