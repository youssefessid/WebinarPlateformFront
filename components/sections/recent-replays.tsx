import Link from "next/link"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { getWebinarsByStatus } from "@/lib/webinars"
import { WebinarCard } from "@/components/webinars/webinar-card"
import { Button } from "@/components/ui/button"

export function RecentReplays({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const replayWebinars = getWebinarsByStatus("replay").slice(0, 3)

  return (
    <section className="container px-4 py-8 md:py-12 bg-muted/50 rounded-lg">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.webinars.replays}</h2>
          <p className="text-muted-foreground">Catch up on webinars you might have missed.</p>
        </div>
        <Button variant="outline" asChild>
          <Link href={`/${locale}/webinars?status=replay`}>{t.common.viewAll}</Link>
        </Button>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {replayWebinars.map((webinar) => (
          <WebinarCard key={webinar.id} webinar={webinar} locale={locale} />
        ))}
      </div>
    </section>
  )
}
