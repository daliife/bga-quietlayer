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
    description: 'Light cleanup of chrome, with BGA action colors kept.',
    visual: {
      fontFamily: 'bga',
      fontSize: 15,
      lineHeight: 1.5,
      background: '#f3f3f1',
      surface: '#ffffff',
      text: '#2a2a2a',
      removeShadows: true,
      borderRadius: 6,
      borderStyle: 'subtle',
      density: 'comfortable',
    },
  },
  'neutral-soft': {
    id: 'neutral-soft',
    name: 'Neutral Soft',
    description: 'Warm paper tones with softer contrast.',
    visual: {
      fontFamily: 'bga',
      fontSize: 15,
      lineHeight: 1.55,
      background: '#f3eee6',
      surface: '#fbf8f3',
      text: '#3a342c',
      removeShadows: true,
      borderRadius: 8,
      borderStyle: 'subtle',
      density: 'spacious',
    },
  },
  'focus-compact': {
    id: 'focus-compact',
    name: 'Focus Compact',
    description: 'Tighter spacing and slightly stronger borders.',
    visual: {
      fontFamily: 'bga',
      fontSize: 14,
      lineHeight: 1.35,
      background: '#f2f2f0',
      surface: '#ffffff',
      text: '#1f1f1f',
      removeShadows: true,
      borderRadius: 4,
      borderStyle: 'strong',
      density: 'compact',
    },
  },
  'quiet-dark': {
    id: 'quiet-dark',
    name: 'Quiet Dark',
    description: 'QuietLayer dark chrome. BGA native dark still takes priority.',
    visual: {
      fontFamily: 'bga',
      fontSize: 15,
      lineHeight: 1.5,
      background: '#171717',
      surface: '#242424',
      text: '#ececec',
      removeShadows: true,
      borderRadius: 6,
      borderStyle: 'subtle',
      density: 'comfortable',
    },
  },
};

export const PRESET_LIST = Object.values(PRESETS);
