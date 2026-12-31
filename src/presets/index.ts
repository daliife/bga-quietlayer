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
    description: 'Cool gray page with white panels.',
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
    description: 'Warm paper tones and softer contrast.',
    visual: {
      fontFamily: 'system',
      fontSize: 15,
      lineHeight: 1.6,
      background: '#e6dccb',
      surface: '#fffdf8',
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
    description: 'Tighter spacing and smaller type.',
    visual: {
      fontFamily: 'system',
      fontSize: 14,
      lineHeight: 1.4,
      background: '#dcdcd7',
      surface: '#ffffff',
      text: '#1f1f1f',
      removeShadows: true,
      borderRadius: 8,
      borderStyle: 'subtle',
      density: 'compact',
    },
  },
  'quiet-dark': {
    id: 'quiet-dark',
    name: 'Quiet Dark',
    description: 'Dark page and panels. Native BGA dark still wins.',
    visual: {
      fontFamily: 'system',
      fontSize: 15,
      lineHeight: 1.55,
      background: '#0f0f0f',
      surface: '#303030',
      text: '#f5f5f3',
      removeShadows: true,
      borderRadius: 12,
      borderStyle: 'none',
      density: 'spacious',
    },
  },
};

export const PRESET_LIST = Object.values(PRESETS);
