"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WebinarCard } from "@/components/webinars/webinar-card"
import { Skeleton } from "@/components/ui/skeleton"
import { getWebinarsWithReplays } from "@/services/webinar-service"
import type { Webinar } from "@/types/webinar"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"

export function RecentReplays({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const [webinars, setWebinars] = useState<Webinar[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchWebinars = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await getWebinarsWithReplays(6)
        setWebinars(data)
      } catch (error) {
        console.error("Error fetching webinars with replays:", error)
        setError(t.webinars.replayLoadError || "Failed to load webinar replays")
      } finally {
        setLoading(false)
      }
    }

    fetchWebinars()
  }, [])

  return (
    <section className="container px-4 py-8 md:py-12 bg-gray-50">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.webinars.replays}</h2>
          <p className="mt-2 text-gray-600">{t.webinars.replaysDescription}</p>
        </div>
        <Link href={`/${locale}/webinars?status=replay`} className="mt-4 md:mt-0">
          <Button variant="outline" className="flex items-center gap-2">
            {t.common.viewAll}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array(3)
            .fill(0)
            .map((_, i) => (
              <div key={i} className="rounded-lg border bg-card text-card-foreground shadow-sm">
                <Skeleton className="h-48 w-full rounded-t-lg" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <div className="flex justify-between items-center pt-2">
                    <Skeleton className="h-8 w-24" />
                    <Skeleton className="h-8 w-8 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
        </div>
      ) : error ? (
        <div className="text-center py-8">
          <p className="text-red-500">{error}</p>
        </div>
      ) : webinars.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">{t.webinars.noReplays}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {webinars.map((webinar) => (
            <WebinarCard key={webinar.id} webinar={webinar} />
          ))}
        </div>
      )}
    </section>
  )
}
