import i18n from 'i18next';

import { initReactI18next } from 'react-i18next';

import I18nextBrowserLanguageDetector from 'i18next-browser-languagedetector';

import localeEn from '../locales/en.json';

i18n.use(I18nextBrowserLanguageDetector).use(initReactI18next).init({
    resources: {
        en: {
            translation: localeEn,
        },
    },
    interpolation: {
        escapeValue: false,
    },
    fallbackLng: __CONFIG__.defaultLocale,
    supportedLngs: __CONFIG__.supportedLocales,
});

export default i18n;
