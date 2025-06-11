import type { Locale } from "@/types/locale"
import { WebinarDetails } from "@/components/webinars/webinar-details"
import { WebinarRegistration } from "@/components/webinars/webinar-registration"
import { RelatedWebinars } from "@/components/webinars/related-webinars"
import { getTranslations } from "@/lib/translations"
import { getWebinarById } from "@/services/webinar-service"

export default async function WebinarPage({
  params,
}: {
  params: Promise<{ locale: Locale; id: string }>
}) {
  const { locale, id } = await params
  const t = getTranslations(locale)

  let webinar
  try {
    webinar = await getWebinarById(id)
  } catch (error) {
    console.error(`Error fetching webinar with ID ${id}:`, error)
    webinar = null
  }

  if (!webinar) {
    return (
      <div className="container py-10">
        <h1 className="text-2xl font-bold">{t.webinars.notFound}</h1>
      </div>
    )
  }

  return (
    <div className="container py-10">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <WebinarDetails locale={locale} webinar={webinar} />
        </div>
        <div className="md:col-span-1">
          <WebinarRegistration locale={locale} webinar={webinar} />
        </div>
      </div>
      <div className="mt-16">
        <RelatedWebinars locale={locale} category={webinar.categoryName} currentId={webinar.id.toString()} />
      </div>
    </div>
  )
}
