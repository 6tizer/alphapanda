import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import zhCommon from './zh/common.json';
import zhNavigation from './zh/navigation.json';
import zhCreate from './zh/create.json';
import zhPersona from './zh/persona.json';
import zhProfile from './zh/profile.json';
import zhFeed from './zh/feed.json';

import enCommon from './en/common.json';
import enNavigation from './en/navigation.json';
import enCreate from './en/create.json';
import enPersona from './en/persona.json';
import enProfile from './en/profile.json';
import enFeed from './en/feed.json';

const resources = {
  zh: {
    common: zhCommon,
    navigation: zhNavigation,
    create: zhCreate,
    persona: zhPersona,
    profile: zhProfile,
    feed: zhFeed,
  },
  en: {
    common: enCommon,
    navigation: enNavigation,
    create: enCreate,
    persona: enPersona,
    profile: enProfile,
    feed: enFeed,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'alphapanda-language',
    },
  });

export default i18n;
