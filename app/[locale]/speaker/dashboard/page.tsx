import type { Locale } from "@/types/locale"
import { SpeakerDashboard } from "@/components/speaker/speaker-dashboard"
import { ProtectedRoute } from "@/components/auth/protected-route"

export default async function SpeakerDashboardPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params

  return (
    <ProtectedRoute requireAuth={true}>
      <SpeakerDashboard locale={locale} />
    </ProtectedRoute>
  )
}