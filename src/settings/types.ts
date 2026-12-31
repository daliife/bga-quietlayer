import type { LocalePreference } from '@/i18n/locales';

export const PRESET_IDS = ['quiet-light', 'neutral-soft', 'focus-compact', 'quiet-dark'] as const;

export type PresetId = (typeof PRESET_IDS)[number];

export const FONT_FAMILIES = ['system', 'serif', 'bga'] as const;

export type FontFamily = (typeof FONT_FAMILIES)[number];

export const BORDER_STYLES = ['subtle', 'none', 'strong'] as const;

export type BorderStyle = (typeof BORDER_STYLES)[number];

export const DENSITIES = ['comfortable', 'compact', 'spacious'] as const;

export type Density = (typeof DENSITIES)[number];

export interface VisualSettings {
  fontFamily: FontFamily;
  fontSize: number;
  lineHeight: number;
  background: string;
  surface: string;
  text: string;
  removeShadows: boolean;
  borderRadius: number;
  borderStyle: BorderStyle;
  density: Density;
}

export interface QuietLayerSettings extends VisualSettings {
  enabled: boolean;
  presetId: PresetId;
  locale: LocalePreference;
}

export function isPresetId(value: unknown): value is PresetId {
  return typeof value === 'string' && (PRESET_IDS as readonly string[]).includes(value);
}

export function isFontFamily(value: unknown): value is FontFamily {
  return typeof value === 'string' && (FONT_FAMILIES as readonly string[]).includes(value);
}

export function isBorderStyle(value: unknown): value is BorderStyle {
  return typeof value === 'string' && (BORDER_STYLES as readonly string[]).includes(value);
}

export function isDensity(value: unknown): value is Density {
  return typeof value === 'string' && (DENSITIES as readonly string[]).includes(value);
}

export function isHexColor(value: unknown): value is string {
  return typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value);
}
