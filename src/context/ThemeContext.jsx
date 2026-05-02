import { useEffect, useMemo, useState } from 'react'
import {
  DEFAULT_THEME,
  SUPPORTED_THEMES,
  THEME_STORAGE_KEY,
  ThemeContext,
} from './themeContextStore'

function getInitialTheme() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY)
  return SUPPORTED_THEMES.includes(saved) ? saved : DEFAULT_THEME
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getInitialTheme)

  useEffect(() => {
    document.body.classList.toggle('theme-dark', theme === 'dark')
  }, [theme])

  const setTheme = (nextTheme) => {
    if (!SUPPORTED_THEMES.includes(nextTheme)) {
      return
    }

    setThemeState(nextTheme)
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
  }

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
