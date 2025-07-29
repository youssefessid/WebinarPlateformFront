import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getWebinarByIdPublic } from "@/services/webinar-service"
import { WebinarRegistrationPage } from "@/components/webinars/webinar-registration-page"
import type { Locale } from "@/types/locale"

interface WebinarRegisterPageProps {
  params: Promise<{
    id: string
    locale: Locale
  }>
}

export async function generateMetadata({ params }: WebinarRegisterPageProps): Promise<Metadata> {
  const { id } = await params

  try {
    const webinar = await getWebinarByIdPublic(id)

    if (!webinar) {
      return {
        title: "Webinar Not Found",
      }
    }

    return {
      title: `Register for ${webinar.title}`,
      description: webinar.description?.substring(0, 160),
    }
  } catch (error) {
    console.error("Error generating metadata:", error)
    return {
      title: "Webinar Registration",
    }
  }
}

export default async function WebinarRegisterPage({ params }: WebinarRegisterPageProps) {
  const { id, locale } = await params

  try {
    const webinar = await getWebinarByIdPublic(id)

    if (!webinar) {
      notFound()
    }

    return <WebinarRegistrationPage webinar={webinar} locale={locale} />
  } catch (error) {
    console.error("Error fetching webinar:", error)
    notFound()
  }
}
