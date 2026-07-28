import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// English
import en from './locales/en.json';
// Portuguese
import pt from './locales/pt.json';
// Spanish
import es from './locales/es.json';

const savedLanguage = localStorage.getItem('i18nextLng') || 'pt';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      pt: { translation: pt },
      es: { translation: es }
    },
    lng: savedLanguage,
    fallbackLng: 'pt',
    interpolation: {
      escapeValue: false 
    }
  });

i18n.on('languageChanged', (lng) => {
  localStorage.setItem('i18nextLng', lng);
});

export default i18n;
