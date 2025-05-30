import Link from "next/link"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { getWebinarsByStatus } from "@/lib/webinars"
import { WebinarCard } from "@/components/webinars/webinar-card"
import { Button } from "@/components/ui/button"

export function UpcomingWebinars({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const upcomingWebinars = getWebinarsByStatus("upcoming").slice(0, 3)

  return (
    <section className="container px-4 py-8 md:py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.webinars.upcoming}</h2>
          <p className="text-muted-foreground">Register now to secure your spot in these upcoming webinars.</p>
        </div>
        <Button variant="outline" asChild>
          <Link href={`/${locale}/webinars?status=upcoming`}>{t.common.viewAll}</Link>
        </Button>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {upcomingWebinars.map((webinar) => (
          <WebinarCard key={webinar.id} webinar={webinar} locale={locale} />
        ))}
      </div>
    </section>
  )
}
