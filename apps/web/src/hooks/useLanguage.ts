import { useTranslation } from 'react-i18next';
import { LANGUAGES, type LanguageCode } from '../i18n';

/** Current language, the available languages, and a setter that switches the UI language. */
export function useLanguage() {
  const { i18n } = useTranslation();
  const language = (i18n.resolvedLanguage ?? 'en') as LanguageCode;
  return {
    language,
    languages: LANGUAGES,
    setLanguage: (code: LanguageCode) => i18n.changeLanguage(code),
  };
}
