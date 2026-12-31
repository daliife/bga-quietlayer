import type { PresetId, VisualSettings } from '@/settings/types';

export interface QuietLayerPreset {
  id: PresetId;
  name: string;
  description: string;
  visual: VisualSettings;
}

export const PRESETS: Record<PresetId, QuietLayerPreset> = {
  'quiet-light': {
    id: 'quiet-light',
    name: 'Quiet Light',
    description: 'Everyday cool gray with quiet white panels.',
    visual: {
      fontFamily: 'system',
      fontSize: 15,
      lineHeight: 1.55,
      background: '#e3e3de',
      surface: '#ffffff',
      text: '#1c1c1c',
      removeShadows: true,
      borderRadius: 12,
      borderStyle: 'none',
      density: 'spacious',
    },
  },
  'neutral-soft': {
    id: 'neutral-soft',
    name: 'Neutral Soft',
    description: 'Warm paper surfaces for longer sessions.',
    visual: {
      fontFamily: 'system',
      fontSize: 15,
      lineHeight: 1.6,
      background: '#e7dcc8',
      surface: '#fffaf3',
      text: '#3a342c',
      removeShadows: true,
      borderRadius: 14,
      borderStyle: 'none',
      density: 'spacious',
    },
  },
  'focus-compact': {
    id: 'focus-compact',
    name: 'Focus Compact',
    description: 'Denser layout with clearer edges for scanning.',
    visual: {
      fontFamily: 'system',
      fontSize: 14,
      lineHeight: 1.4,
      background: '#d8d8d3',
      surface: '#ffffff',
      text: '#1a1a1a',
      removeShadows: true,
      borderRadius: 8,
      borderStyle: 'strong',
      density: 'compact',
    },
  },
  'quiet-dark': {
    id: 'quiet-dark',
    name: 'Quiet Dark',
    description: 'Dark page with lifted panels. Native BGA dark still wins.',
    visual: {
      fontFamily: 'system',
      fontSize: 15,
      lineHeight: 1.55,
      background: '#101010',
      surface: '#2c2c2c',
      text: '#f5f5f3',
      removeShadows: true,
      borderRadius: 12,
      borderStyle: 'subtle',
      density: 'spacious',
    },
  },
};

export const PRESET_LIST = Object.values(PRESETS);
