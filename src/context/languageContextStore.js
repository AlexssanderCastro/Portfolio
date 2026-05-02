import { createContext } from 'react'

export const STORAGE_KEY = 'portfolio-language'
export const DEFAULT_LANGUAGE = 'pt'
export const SUPPORTED_LANGUAGES = ['pt', 'en']

export const LanguageContext = createContext(null)
