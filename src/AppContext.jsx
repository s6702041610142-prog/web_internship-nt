import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext({
  lang: 'en',
  setLang: () => {},
  toggleLang: () => {},
  theme: 'dark',
  setTheme: () => {},
  toggleTheme: () => {},
})

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('portfolio_lang') || 'en'
    } catch {
      return 'en'
    }
  })

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio_theme') || 'dark'
    } catch {
      return 'dark'
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('portfolio_theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('portfolio_lang', lang)
    } catch {
      // ignore storage errors
    }
  }, [lang])

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'th' : 'en'))

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const apply = () => setTheme(next)
    // Smooth crossfade when the browser supports the View Transitions API,
    // derived from animate-ui's theme crossfade pattern. Falls back to the
    // plain token transition when unsupported.
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      try {
        document.startViewTransition(apply)
        return
      } catch {
        // fall through to plain swap
      }
    }
    apply()
  }

  return (
    <AppContext.Provider
      value={{ lang, setLang, toggleLang, theme, setTheme, toggleTheme }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
