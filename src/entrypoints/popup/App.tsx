import { useEffect, useState } from 'react';
import { PRESET_LIST } from '@/presets';
import { DEFAULT_SETTINGS, settingsFromPreset } from '@/settings/defaults';
import { readSettings, updateSettings, watchSettings, writeSettings } from '@/settings/storage';
import type { PresetId, QuietLayerSettings } from '@/settings/types';

export default function App() {
  const [settings, setSettings] = useState<QuietLayerSettings>(DEFAULT_SETTINGS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    void readSettings().then((value) => {
      if (active) {
        setSettings(value);
        setReady(true);
      }
    });

    const unwatch = watchSettings((value) => {
      if (active) {
        setSettings(value);
      }
    });

    return () => {
      active = false;
      unwatch();
    };
  }, []);

  async function toggleEnabled() {
    const next = await updateSettings({ enabled: !settings.enabled });
    setSettings(next);
  }

  async function selectPreset(presetId: PresetId) {
    const next = await writeSettings(settingsFromPreset(presetId, settings.enabled));
    setSettings(next);
  }

  return (
    <main className="popup">
      <header className="popup__header">
        <p className="popup__eyebrow">Unofficial extension</p>
        <h1>BGA QuietLayer</h1>
        <p className="popup__tagline">A cleaner, calmer Board Game Arena.</p>
      </header>

      <section className="popup__panel">
        <div>
          <strong>QuietLayer</strong>
          <p>{settings.enabled ? 'Visual theme is on.' : 'Original Board Game Arena look.'}</p>
        </div>
        <button
          type="button"
          className={settings.enabled ? 'toggle toggle--on' : 'toggle'}
          role="switch"
          aria-checked={settings.enabled}
          disabled={!ready}
          onClick={() => void toggleEnabled()}
        >
          <span className="toggle__thumb" />
          <span className="sr-only">{settings.enabled ? 'Disable QuietLayer' : 'Enable QuietLayer'}</span>
        </button>
      </section>

      <section className="popup__section">
        <div className="popup__section-head">
          <strong>Preset</strong>
        </div>
        <div className="preset-list">
          {PRESET_LIST.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={settings.presetId === preset.id ? 'preset preset--active' : 'preset'}
              disabled={!ready}
              onClick={() => void selectPreset(preset.id)}
            >
              <span>{preset.name}</span>
              <small>{preset.description}</small>
            </button>
          ))}
        </div>
      </section>

      <p className="popup__note">
        BGA dark mode is under your avatar. Quiet Dark stays off if BGA dark is already on. Not
        affiliated with Board Game Arena.
      </p>
    </main>
  );
}
