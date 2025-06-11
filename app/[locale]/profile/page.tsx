import type { Locale } from "@/types/locale"
import { ProfileForm } from "@/components/profile/profile-form"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { getTranslations } from "@/lib/translations"

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const t = await getTranslations(locale)

  return (
    <ProtectedRoute requireAuth={true}>
      <div className="container py-10">
        <h1 className="mb-8 text-3xl font-bold">{t.profile.title}</h1>
        <ProfileForm locale={locale} />
      </div>
    </ProtectedRoute>
  )
}
