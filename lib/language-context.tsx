"use client"

import React, { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "kn" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (kn: string, en: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("kn")

  useEffect(() => {
    const saved = localStorage.getItem("smart-service-lang") as Language | null
    if (saved) {
      setLanguage(saved)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("smart-service-lang", lang)
  }

  const t = (kn: string, en: string) => (language === "kn" ? kn : en)

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
