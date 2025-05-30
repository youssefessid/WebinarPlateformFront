"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import type { Locale } from "@/types/locale"

interface LanguageContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({
  children,
  locale: initialLocale,
}: {
  children: React.ReactNode
  locale: Locale
}) {
  const validInitialLocale: Locale =
    initialLocale && (initialLocale === "en" || initialLocale === "fr") ? initialLocale : "en"
  const [locale, setLocale] = useState<Locale>(validInitialLocale)
  const router = useRouter()

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("locale", locale)
      document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; SameSite=Lax`
    }
  }, [locale])

  useEffect(() => {
    if (initialLocale !== locale) {
      setLocale(initialLocale)
    }
  }, [initialLocale, locale])

  const handleSetLocale = (newLocale: Locale) => {
    setLocale(newLocale)
    const path = window.location.pathname
    const segments = path.split("/")
    segments[1] = newLocale
    router.push(segments.join("/"))
  }

  return <LanguageContext.Provider value={{ locale, setLocale: handleSetLocale }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
