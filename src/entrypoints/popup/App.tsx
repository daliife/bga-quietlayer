import { useEffect, useState } from 'react';
import { LOCALE_LABELS, LOCALE_PREFERENCES, resolveLocale } from '@/i18n/locales';
import { MESSAGES, translate } from '@/i18n/messages';
import { PRESET_LIST, PRESETS } from '@/presets';
import { DEFAULT_SETTINGS, settingsFromPreset } from '@/settings/defaults';
import { readSettings, updateSettings, watchSettings, writeSettings } from '@/settings/storage';
import type { LocalePreference } from '@/i18n/locales';
import type { PresetId, QuietLayerSettings } from '@/settings/types';

export default function App() {
  const [settings, setSettings] = useState<QuietLayerSettings>(DEFAULT_SETTINGS);
  const [ready, setReady] = useState(false);
  const activePreset = PRESETS[settings.presetId] ?? PRESETS['quiet-light'];
  const locale = resolveLocale(settings.locale);
  const copy = MESSAGES[locale];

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

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  async function toggleEnabled() {
    const next = await updateSettings({ enabled: !settings.enabled });
    setSettings(next);
  }

  async function selectPreset(presetId: PresetId) {
    const next = await writeSettings(
      settingsFromPreset(presetId, settings.enabled, settings.locale),
    );
    setSettings(next);
  }

  async function selectLocale(localePreference: LocalePreference) {
    const next = await updateSettings({ locale: localePreference });
    setSettings(next);
  }

  return (
    <main className="popup">
      <header className="popup__header">
        <img className="popup__mark" src="/icon.svg" alt="" width="36" height="36" />
        <div>
          <p className="popup__eyebrow">{copy.unofficial}</p>
          <h1>BGA QuietLayer</h1>
          <p className="popup__tagline">{copy.tagline}</p>
        </div>
      </header>

      <section className="popup__panel">
        <div>
          <strong>{copy.theme}</strong>
          <p>
            {settings.enabled
              ? translate(locale, 'onUsing', { preset: activePreset.name })
              : copy.off}
          </p>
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
          <span className="sr-only">{settings.enabled ? copy.turnOff : copy.turnOn}</span>
        </button>
      </section>

      <section className="popup__section">
        <div className="popup__section-head">
          <strong>{copy.look}</strong>
          <span>{copy.choosePreset}</span>
        </div>
        <div className="preset-list" role="listbox" aria-label={copy.choosePreset}>
          {PRESET_LIST.map((preset) => {
            const selected = settings.presetId === preset.id;

            return (
              <button
                key={preset.id}
                type="button"
                role="option"
                aria-selected={selected}
                className={selected ? 'preset preset--active' : 'preset'}
                disabled={!ready}
                onClick={() => void selectPreset(preset.id)}
              >
                <span
                  className="preset__swatch"
                  style={{
                    background: preset.visual.background,
                    borderRadius: Math.max(6, Math.round(preset.visual.borderRadius * 0.7)),
                  }}
                  aria-hidden="true"
                >
                  <span
                    className="preset__swatch-card"
                    style={{
                      background: preset.visual.surface,
                      borderColor:
                        preset.visual.borderStyle === 'none'
                          ? 'rgb(0 0 0 / 0.14)'
                          : preset.visual.text,
                      borderWidth: preset.visual.borderStyle === 'strong' ? 2 : 1,
                      borderRadius: Math.max(3, Math.round(preset.visual.borderRadius / 3)),
                    }}
                  />
                </span>
                <span className="preset__copy">
                  <span className="preset__name">{preset.name}</span>
                  <small>{copy.presets[preset.id]}</small>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <label className="popup__language">
        <span>{copy.language}</span>
        <select
          value={settings.locale}
          disabled={!ready}
          onChange={(event) => void selectLocale(event.target.value as LocalePreference)}
        >
          {LOCALE_PREFERENCES.map((preference) => (
            <option key={preference} value={preference}>
              {preference === 'auto' ? copy.autoLanguage : LOCALE_LABELS[preference]}
            </option>
          ))}
        </select>
      </label>

      <p className="popup__note">{copy.note}</p>
    </main>
  );
}
