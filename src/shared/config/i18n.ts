import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

void i18n.use(initReactI18next).init({
  lng: 'ru',
  fallbackLng: 'en',
  resources: {
    ru: { translation: { appName: 'BHBP' } },
    en: { translation: { appName: 'BHBP' } },
  },
  interpolation: { escapeValue: false },
})

export default i18n
