import type { Locale } from "@/types/locale"
import { UserWebinars } from "@/components/profile/user-webinars"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { getTranslations } from "@/lib/translations"

export default async function UserWebinarsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const t = await getTranslations(locale)

  return (
    <ProtectedRoute requireAuth={true}>
      <div className="container py-10">
        <h1 className="mb-8 text-3xl font-bold">{t.profile.myWebinars}</h1>
        <UserWebinars locale={locale} />
      </div>
    </ProtectedRoute>
  )
}
