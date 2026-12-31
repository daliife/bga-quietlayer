import {
  contrastText,
  mixHex,
  normalizeHex,
  readableControlBorder,
  readableMuted,
  relativeLuminance,
} from './color';
import type { QuietLayerSettings } from '@/settings/types';

export interface ResolvedTheme {
  isDark: boolean;
  bg: string;
  surface: string;
  surfaceMuted: string;
  text: string;
  muted: string;
  border: string;
  hairline: string;
  controlBorder: string;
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
  footerMuted: string;
  cardBorder: string;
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
  const hairline = mixHex(surface, text, isDark ? 0.18 : 0.16);
  const cardLine = isDark ? mixHex(surface, text, 0.22) : mixHex(bg, text, 0.18);
  const controlBorder = readableControlBorder(surface, text, isDark ? 0.34 : 0.28);
  const border =
    settings.borderStyle === 'none'
      ? 'transparent'
      : mixHex(surface, text, settings.borderStyle === 'strong' ? 0.28 : 0.14);
  const accent = isDark ? '#2f6fbf' : '#1a57a7';

  return {
    isDark,
    bg,
    surface,
    surfaceMuted: mixHex(surface, bg, 0.55),
    text,
    muted: readableMuted(text, bg, surface, isDark ? 0.28 : 0.38, isDark ? 7 : 4.5),
    border,
    hairline,
    controlBorder,
    borderWidth: settings.borderStyle === 'none' ? '0px' : '1px',
    accent,
    accentHover: isDark ? '#3072c4' : '#154a8f',
    accentText: contrastText(accent),
    link: isDark ? '#a9c7ea' : '#1a57a7',
    radius: `${settings.borderRadius}px`,
    shadow: settings.removeShadows ? 'none' : '0 1px 2px rgba(0, 0, 0, 0.08)',
    font: FONT_STACKS[settings.fontFamily],
    fontSize: `${settings.fontSize}px`,
    lineHeight: String(settings.lineHeight),
    pad: density.pad,
    gap: density.gap,
    footerBg: isDark ? '#0d0d0d' : '#161616',
    footerText: '#f4f4f2',
    footerMuted: '#b8b8b4',
    cardBorder:
      settings.borderStyle === 'strong'
        ? `1px solid ${mixHex(surface, text, 0.32)}`
        : settings.borderStyle === 'subtle'
          ? `1px solid ${mixHex(surface, text, isDark ? 0.28 : 0.24)}`
          : `1px solid ${cardLine}`,
    applyFont: settings.fontFamily !== 'bga',
  };
}
