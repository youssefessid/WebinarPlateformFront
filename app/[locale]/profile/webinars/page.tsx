import type { Locale } from "@/types/locale"
import { UserWebinars } from "@/components/profile/user-webinars"
import { getTranslations } from "@/lib/translations"

export default async function UserWebinarsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params;
  const t = getTranslations(locale)

  return (
    <div className="container py-10">
      <h1 className="mb-8 text-3xl font-bold">{t.profile.myWebinars}</h1>
      <UserWebinars locale={locale} />
    </div>
  )
}