import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';

/** Languages the selector offers. Add a locale file and an entry here to enable another one. */
export const LANGUAGES = [{ code: 'en', label: 'EN' }] as const;
export type LanguageCode = (typeof LANGUAGES)[number]['code'];

void i18n.use(initReactI18next).init({
  resources: { en: { translation: en } },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  initImmediate: false,
});

export default i18n;
