"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { WebinarCard } from "@/components/webinars/webinar-card"
import { getUpcomingWebinars, getLatestWebinars } from "@/services/webinar-service"
import type { Webinar } from "@/types/webinar"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"

interface UpcomingWebinarsProps {
  locale: Locale
  showOnlyLatest?: boolean
}

export function UpcomingWebinars({ locale, showOnlyLatest = false }: UpcomingWebinarsProps) {
  const [webinars, setWebinars] = useState<Webinar[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const t = getTranslations(locale)

  useEffect(() => {
    async function fetchWebinars() {
      try {
        setLoading(true)
        setError(null)


        const data = showOnlyLatest
          ? await getLatestWebinars(5) 
          : await getUpcomingWebinars(6) 

        setWebinars(data)
      } catch (err) {
        console.error("Error fetching webinars:", err)
        setError("Failed to load webinars. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    fetchWebinars()
  }, [showOnlyLatest])


  const title = showOnlyLatest ? t.webinars.latest : t.webinars.upcoming
  const description = showOnlyLatest ? t.webinars.latestDescription : t.webinars.upcomingDescription


  if (loading) {
    return (
      <section className="container py-12">
        <div className="mb-8 space-y-4">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-4 w-full max-w-lg" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array(showOnlyLatest ? 5 : 6)
            .fill(0)
            .map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-video h-auto w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
        </div>
      </section>
    )
  }

  // Error state
  if (error) {
    return (
      <section className="container py-12">
        <div className="mb-8 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <div className="rounded-lg border border-red-200 bg-red-50 p-8 text-center">
          <p className="text-red-800">{error}</p>
          <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
            {t.common.tryAgain}
          </Button>
        </div>
      </section>
    )
  }

  // Empty state
  if (webinars.length === 0) {
    return (
      <section className="container py-12">
        <div className="mb-8 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <div className="rounded-lg border p-8 text-center">
          <p className="text-muted-foreground">
            {showOnlyLatest ? t.webinars.noLatestWebinars : t.webinars.noUpcomingWebinars}
          </p>
          <p className="mt-2 text-muted-foreground">{t.webinars.checkBack}</p>
        </div>
      </section>
    )
  }

  return (
    <section className="container py-12">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <Link href={`/${locale}/webinars`}>
          <Button variant="outline" className="group">
            {t.common.viewAll}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {webinars.map((webinar) => (
          <WebinarCard key={webinar.id} webinar={webinar} locale={locale} />
        ))}
      </div>
    </section>
  )
}
