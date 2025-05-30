import type { Locale } from "@/types/locale"
import type { WebinarCategory } from "@/types/webinar"
import { getTranslations } from "@/lib/translations"
import { getRelatedWebinars } from "@/lib/webinars"
import { WebinarCard } from "@/components/webinars/webinar-card"

interface RelatedWebinarsProps {
  locale: Locale
  category: WebinarCategory
  currentId: string
}

export function RelatedWebinars({ locale, category, currentId }: RelatedWebinarsProps) {
  const t = getTranslations(locale)
  const relatedWebinars = getRelatedWebinars(category, currentId)

  if (relatedWebinars.length === 0) {
    return null
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">{t.webinars.relatedWebinars}</h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {relatedWebinars.map((webinar) => (
          <WebinarCard key={webinar.id} webinar={webinar} locale={locale} />
        ))}
      </div>
    </div>
  )
}
