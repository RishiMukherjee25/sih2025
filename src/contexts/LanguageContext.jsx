import React, { createContext, useContext, useState, useEffect } from 'react'
import en from '../translations/en.json'
import es from '../translations/es.json'
import fr from '../translations/fr.json'
import de from '../translations/de.json'
import hi from '../translations/hi.json'

const translations = { en, es, fr, de, hi }

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en')
  const [translationsData, setTranslationsData] = useState(translations.en)

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language')
    if (savedLanguage && translations[savedLanguage]) {
      setCurrentLanguage(savedLanguage)
      setTranslationsData(translations[savedLanguage])
    }
  }, [])

  const changeLanguage = (languageCode) => {
    if (translations[languageCode]) {
      setCurrentLanguage(languageCode)
      setTranslationsData(translations[languageCode])
      localStorage.setItem('language', languageCode)
      // Trigger page translation after language change
      setTimeout(() => translatePage(), 100)
    }
  }

  const t = (key, defaultValue = '') => {
    const keys = key.split('.')
    let value = translationsData

    for (const k of keys) {
      value = value?.[k]
    }

    return value || defaultValue || key
  }

  // Add a function to translate all text content on the page
  const translatePage = () => {
    // This function assumes all text content is wrapped in elements with data-i18n attribute
    const elements = document.querySelectorAll('[data-i18n]')
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n')
      const translated = t(key)
      if (translated) {
        el.textContent = translated
      }
    })
  }

  const value = {
    currentLanguage,
    changeLanguage,
    t,
    availableLanguages: [
      { code: 'en', name: 'English', flag: '🇺🇸' },
      { code: 'es', name: 'Español', flag: '🇪🇸' },
      { code: 'fr', name: 'Français', flag: '🇫🇷' },
      { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
      { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    ]
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
