import { useStore } from '../store/useStore';
import { translations, type TranslationKey } from './translations';

type Params = Record<string, string | number>;

function interpolate(str: string, params?: Params): string {
  if (!params) return str;
  return str.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in params ? String(params[key]) : match,
  );
}

/**
 * Übersetzt einen Schlüssel in die aktuell gewählte Sprache.
 * Fällt bei fehlender Übersetzung auf Deutsch (und zuletzt den Schlüssel) zurück.
 */
export function useTranslation() {
  const locale = useStore((s) => s.locale);

  function t(key: TranslationKey, params?: Params): string {
    const str = translations[locale][key] ?? translations.de[key] ?? key;
    return interpolate(str, params);
  }

  return { t, locale };
}
