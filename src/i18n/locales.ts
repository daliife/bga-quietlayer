export const LOCALE_IDS = ['en', 'ca', 'es', 'fr', 'de', 'it', 'pt'] as const;

export type LocaleId = (typeof LOCALE_IDS)[number];

export const LOCALE_PREFERENCES = ['auto', ...LOCALE_IDS] as const;

export type LocalePreference = (typeof LOCALE_PREFERENCES)[number];

export const LOCALE_LABELS: Record<LocalePreference, string> = {
  auto: 'Auto',
  en: 'English',
  ca: 'Català',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  it: 'Italiano',
  pt: 'Português',
};

export function isLocaleId(value: unknown): value is LocaleId {
  return typeof value === 'string' && (LOCALE_IDS as readonly string[]).includes(value);
}

export function isLocalePreference(value: unknown): value is LocalePreference {
  return typeof value === 'string' && (LOCALE_PREFERENCES as readonly string[]).includes(value);
}

export function resolveLocale(
  preference: LocalePreference,
  language = typeof navigator === 'undefined' ? 'en' : navigator.language,
): LocaleId {
  if (preference !== 'auto') {
    return preference;
  }

  const normalized = language.toLowerCase();
  const exact = LOCALE_IDS.find((locale) => normalized === locale || normalized.startsWith(`${locale}-`));
  return exact ?? 'en';
}
