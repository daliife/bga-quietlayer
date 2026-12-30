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
    description: 'Open layout, quiet surfaces, and modern system type.',
    visual: {
      fontFamily: 'system',
      fontSize: 15,
      lineHeight: 1.55,
      background: '#f5f5f3',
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
    description: 'Warm paper tones with softer contrast.',
    visual: {
      fontFamily: 'system',
      fontSize: 15,
      lineHeight: 1.6,
      background: '#f4efe7',
      surface: '#fbf8f3',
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
    description: 'Tighter spacing and slightly stronger borders.',
    visual: {
      fontFamily: 'system',
      fontSize: 14,
      lineHeight: 1.4,
      background: '#f2f2f0',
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
    description: 'QuietLayer dark chrome. BGA native dark still takes priority.',
    visual: {
      fontFamily: 'system',
      fontSize: 15,
      lineHeight: 1.55,
      background: '#141414',
      surface: '#1e1e1e',
      text: '#f2f2f2',
      removeShadows: true,
      borderRadius: 12,
      borderStyle: 'none',
      density: 'spacious',
    },
  },
};

export const PRESET_LIST = Object.values(PRESETS);
