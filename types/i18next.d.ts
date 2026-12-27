import 'i18next';

import type localeEn from '@src/locales/en.json';

declare module 'i18next' {
    interface CustomTypeOptions {
        defaultNS: 'translation';
        resources: {
            translation: typeof localeEn;
        };
    }
}