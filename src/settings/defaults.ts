import { PRESETS } from '@/presets';
import type { PresetId, QuietLayerSettings } from './types';

export const SETTINGS_VERSION = 2;

export function settingsFromPreset(
  presetId: PresetId,
  enabled = true,
): QuietLayerSettings {
  return {
    enabled,
    presetId,
    ...PRESETS[presetId].visual,
  };
}

export const DEFAULT_SETTINGS: QuietLayerSettings = settingsFromPreset('quiet-light');

export function activeSettings(settings: QuietLayerSettings): QuietLayerSettings {
  return settingsFromPreset(settings.presetId, settings.enabled);
}
