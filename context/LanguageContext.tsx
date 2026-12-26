"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

export type Language = "vi" | "en"

interface LanguageContextType {
  lang: Language
  setLang: (lang: Language) => void
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "vi",
  setLang: () => {},
  toggleLang: () => {},
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("vi")

  useEffect(() => {
    const saved = localStorage.getItem("portfolio_lang") as Language | null
    if (saved === "vi" || saved === "en") {
      setLangState(saved)
    }
  }, [])

  const setLang = (newLang: Language) => {
    setLangState(newLang)
    localStorage.setItem("portfolio_lang", newLang)
  }

  const toggleLang = () => {
    setLang(lang === "vi" ? "en" : "vi")
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
