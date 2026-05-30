import { createI18n } from 'vue-i18n';

import en from './locales/en.json';
import de from './locales/de.json';

const locale = navigator.language.startsWith('de') ? 'de' : 'en';

export const i18n = createI18n({
  legacy: false,
  locale,
  fallbackLocale: 'en',
  messages: {
    en,
    de,
  },
});
