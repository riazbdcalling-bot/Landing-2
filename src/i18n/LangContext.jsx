import { createContext, useContext, useState, useEffect } from 'react'
import { translations } from './translations.js'

const LangContext = createContext()

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'fr') return saved
    const browser = navigator.language?.toLowerCase() || ''
    return browser.startsWith('fr') ? 'fr' : 'en'
  })

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const toggle = () => setLang(l => (l === 'en' ? 'fr' : 'en'))
  const t = translations[lang]

  return (
    <LangContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within LangProvider')
  return ctx
}
