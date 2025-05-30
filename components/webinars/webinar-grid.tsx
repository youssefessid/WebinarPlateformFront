"use client"

import { useSearchParams } from "next/navigation"
import type { Locale } from "@/types/locale"
import type { WebinarCategory } from "@/types/webinar"
import { getTranslations } from "@/lib/translations"
import { getAllWebinars } from "@/lib/webinars"
import { WebinarCard } from "@/components/webinars/webinar-card"

export function WebinarGrid({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const searchParams = useSearchParams()

  const search = searchParams.get("search") || ""
  const categoryParam = searchParams.get("category") || ""
  const statusParam = searchParams.get("status") || ""
  const languageParam = searchParams.get("language") || ""

  const categories = categoryParam ? (categoryParam.split(",") as WebinarCategory[]) : []
  const statuses = statusParam ? statusParam.split(",") : []
  const languages = languageParam ? languageParam.split(",") : []

  const allWebinars = getAllWebinars()

  const filteredWebinars = allWebinars.filter((webinar) => {
    // Filter by search
    if (
      search &&
      !webinar.title.toLowerCase().includes(search.toLowerCase()) &&
      !webinar.description.toLowerCase().includes(search.toLowerCase())
    ) {
      return false
    }

    // Filter by category
    if (categories.length > 0 && !categories.includes(webinar.category)) {
      return false
    }

    // Filter by status
    if (statuses.length > 0 && !statuses.includes(webinar.status)) {
      return false
    }

    // Filter by language
    if (
      languages.length > 0 &&
      !languages.includes(webinar.language) &&
      !(webinar.language === "both" && (languages.includes("en") || languages.includes("fr")))
    ) {
      return false
    }

    return true
  })

  if (filteredWebinars.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium">{t.webinars.noWebinars}</h3>
        <p className="text-muted-foreground mt-2">Try adjusting your filters to find webinars.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {filteredWebinars.map((webinar) => (
        <WebinarCard key={webinar.id} webinar={webinar} locale={locale} />
      ))}
    </div>
  )
}
