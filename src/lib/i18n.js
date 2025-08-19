import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from '../locales/en.json';
import vi from '../locales/vi.json';

i18n
  .use(LanguageDetector) // Tự động detect ngôn ngữ
  .use(initReactI18next) // Kết nối với React
  .init({
    resources: {
      en: { translation: en },
      vi: { translation: vi },
    },
    fallbackLng: 'en', // fallback nếu không tìm thấy
    interpolation: {
      escapeValue: false, // React đã xử lý XSS
    },
  });

export default i18n;