import { useMemo, useState } from 'react'
import {
  DEFAULT_LANGUAGE,
  LanguageContext,
  STORAGE_KEY,
  SUPPORTED_LANGUAGES,
} from './languageContextStore'

function getInitialLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY)
  return SUPPORTED_LANGUAGES.includes(saved) ? saved : DEFAULT_LANGUAGE
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage)

  const setLanguage = (nextLanguage) => {
    if (!SUPPORTED_LANGUAGES.includes(nextLanguage)) {
      return
    }

    setLanguageState(nextLanguage)
    localStorage.setItem(STORAGE_KEY, nextLanguage)
  }

  const value = useMemo(() => ({ language, setLanguage }), [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
