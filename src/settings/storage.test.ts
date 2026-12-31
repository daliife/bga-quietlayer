import { beforeEach, describe, expect, it } from 'vitest';
import { fakeBrowser } from 'wxt/testing/fake-browser';
import { DEFAULT_SETTINGS, settingsFromPreset } from './defaults';
import { readSettings, updateSettings, writeSettings } from './storage';

describe('settings persistence', () => {
  beforeEach(() => {
    fakeBrowser.reset();
  });

  it('returns defaults when nothing is stored', async () => {
    await expect(readSettings()).resolves.toEqual(DEFAULT_SETTINGS);
  });

  it('persists enable state locally', async () => {
    await writeSettings({ ...DEFAULT_SETTINGS, enabled: false });
    await expect(readSettings()).resolves.toEqual({
      ...DEFAULT_SETTINGS,
      enabled: false,
    });

    await updateSettings({ enabled: true });
    await expect(readSettings()).resolves.toEqual(DEFAULT_SETTINGS);
  });

  it('keeps the selected language when the preset changes', async () => {
    await writeSettings({ ...DEFAULT_SETTINGS, locale: 'ca' });
    await writeSettings(settingsFromPreset('quiet-dark', true, 'ca'));

    await expect(readSettings()).resolves.toEqual(settingsFromPreset('quiet-dark', true, 'ca'));
  });

  it('keeps the selected preset as the active look', async () => {
    await writeSettings(settingsFromPreset('focus-compact'));
    await updateSettings({ background: '#dde3ea', density: 'spacious' });

    await expect(readSettings()).resolves.toEqual(settingsFromPreset('focus-compact'));
  });
});
