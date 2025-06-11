import type React from "react"
import type { Locale } from "@/types/locale"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { LanguageProvider } from "@/components/providers/language-provider"
import { AuthProvider } from "@/components/providers/auth-provider"

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: Locale }>
}) {

  const { locale } = await params;

  const validLocale: Locale = locale && (locale === "en" || locale === "fr") ? locale : "en"

  return (
    <LanguageProvider locale={validLocale}>
      <AuthProvider>
        <div className="flex min-h-screen flex-col">
          <Header locale={validLocale} />
          <main className="flex-1">{children}</main>
          <Footer locale={validLocale} />
        </div>
      </AuthProvider>
    </LanguageProvider>
  )
}
