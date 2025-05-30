import type { Locale } from "@/types/locale"
import { WebinarFilters } from "@/components/webinars/webinar-filters"
import { WebinarGrid } from "@/components/webinars/webinar-grid"
import { getTranslations } from "@/lib/translations"


export default async function WebinarsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params; 
  const t = getTranslations(locale) 

  return (
    <div className="container py-10">
      <h1 className="mb-8 text-3xl font-bold">{t.webinars.title}</h1>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        <div className="md:col-span-1">
          <WebinarFilters locale={locale} />
        </div>
        <div className="md:col-span-3">
          <WebinarGrid locale={locale} />
        </div>
      </div>
    </div>
  )
}