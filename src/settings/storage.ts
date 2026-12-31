import { storage } from 'wxt/utils/storage';
import { activeSettings, DEFAULT_SETTINGS, SETTINGS_VERSION } from './defaults';
import { normalizeSettings } from './normalize';
import type { QuietLayerSettings } from './types';

export const settingsStorage = storage.defineItem<QuietLayerSettings>('local:quietlayer-settings', {
  fallback: DEFAULT_SETTINGS,
  version: SETTINGS_VERSION,
  migrations: {
    2: (oldValue) => normalizeSettings(oldValue),
    3: (oldValue) => normalizeSettings(oldValue),
  },
});

export async function readSettings(): Promise<QuietLayerSettings> {
  return activeSettings(normalizeSettings(await settingsStorage.getValue()));
}

export async function writeSettings(settings: QuietLayerSettings): Promise<QuietLayerSettings> {
  const next = normalizeSettings(settings);
  await settingsStorage.setValue(next);
  return next;
}

export async function updateSettings(
  patch: Partial<QuietLayerSettings>,
): Promise<QuietLayerSettings> {
  const current = await readSettings();
  return writeSettings({ ...current, ...patch });
}

export function watchSettings(
  callback: (settings: QuietLayerSettings) => void,
): () => void {
  return settingsStorage.watch((value) => {
    callback(activeSettings(normalizeSettings(value)));
  });
}
