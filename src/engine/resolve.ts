import { contrastText, mixHex, normalizeHex, relativeLuminance } from './color';
import type { QuietLayerSettings } from '@/settings/types';

export interface ResolvedTheme {
  isDark: boolean;
  bg: string;
  surface: string;
  surfaceMuted: string;
  text: string;
  muted: string;
  border: string;
  borderWidth: string;
  accent: string;
  accentHover: string;
  accentText: string;
  link: string;
  radius: string;
  shadow: string;
  font: string;
  fontSize: string;
  lineHeight: string;
  pad: string;
  gap: string;
  footerBg: string;
  footerText: string;
  applyFont: boolean;
}

const FONT_STACKS = {
  system:
    'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  serif: 'ui-serif, Georgia, "Times New Roman", serif',
  bga: 'inherit',
} as const;

const DENSITY = {
  compact: { pad: '8px', gap: '8px' },
  comfortable: { pad: '12px', gap: '12px' },
  spacious: { pad: '16px', gap: '16px' },
} as const;

export function resolveTheme(settings: QuietLayerSettings): ResolvedTheme {
  const bg = normalizeHex(settings.background);
  const surface = normalizeHex(settings.surface);
  const text = normalizeHex(settings.text);
  const isDark = relativeLuminance(bg) < 0.35;
  const density = DENSITY[settings.density];
  const border =
    settings.borderStyle === 'none'
      ? 'transparent'
      : mixHex(surface, text, settings.borderStyle === 'strong' ? 0.28 : 0.14);
  const accent = isDark ? '#4d8fd6' : '#1a57a7';

  return {
    isDark,
    bg,
    surface,
    surfaceMuted: mixHex(surface, bg, 0.55),
    text,
    muted: mixHex(text, bg, 0.38),
    border,
    borderWidth: settings.borderStyle === 'none' ? '0px' : '1px',
    accent,
    accentHover: isDark ? '#6aa3e0' : '#154a8f',
    accentText: contrastText(accent),
    link: isDark ? '#8cb4e0' : '#1a57a7',
    radius: `${settings.borderRadius}px`,
    shadow: settings.removeShadows ? 'none' : '0 1px 2px rgba(0, 0, 0, 0.08)',
    font: FONT_STACKS[settings.fontFamily],
    fontSize: `${settings.fontSize}px`,
    lineHeight: String(settings.lineHeight),
    pad: density.pad,
    gap: density.gap,
    footerBg: isDark ? '#101010' : '#1f1f1f',
    footerText: '#f3f3f1',
    applyFont: settings.fontFamily !== 'bga',
  };
}
