import { createContext } from 'react'

export const THEME_STORAGE_KEY = 'portfolio-theme'
export const DEFAULT_THEME = 'dark'
export const SUPPORTED_THEMES = ['light', 'dark']

export const ThemeContext = createContext(null)
