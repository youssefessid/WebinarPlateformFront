
import type { Locale } from "@/types/locale"
import { WebinarFilters } from "@/components/webinars/webinar-filters"
import { WebinarGridClient } from "@/components/webinars/webinar-grid-client"
import { getTranslations } from "@/lib/translations"

export default async function WebinarsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const t = getTranslations(locale)

  return (
    <div className="container py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{t.webinars.title}</h1>
        <p className="text-gray-600 mt-2">{t.webinars.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <div className="sticky top-6">
            <WebinarFilters locale={locale} />
          </div>
        </div>
        <div className="lg:col-span-3">
          <WebinarGridClient />
        </div>
      </div>
    </div>
  )
}
