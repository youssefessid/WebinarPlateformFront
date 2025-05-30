"use client"

import Link from "next/link"
import Image from "next/image"
import { formatDistanceToNow, format, parseISO } from "date-fns"
import { enUS, fr } from "date-fns/locale"
import type { Locale } from "@/types/locale"
import type { Webinar } from "@/types/webinar"
import { getTranslations } from "@/lib/translations"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/providers/auth-provider"
import { Calendar, Clock, Users } from "lucide-react"

interface WebinarCardProps {
  webinar: Webinar
  locale: Locale
}

export function WebinarCard({ webinar, locale }: WebinarCardProps) {
  const t = getTranslations(locale)
  const { user } = useAuth()

  const dateLocale = locale === "fr" ? fr : enUS

  const isRegistered = user?.registeredWebinars?.includes(webinar.id)

  const formattedDate = format(parseISO(webinar.date), "PPP", { locale: dateLocale })
  const formattedTime = format(parseISO(webinar.date), "p", { locale: dateLocale })
  const timeFromNow = formatDistanceToNow(parseISO(webinar.date), {
    addSuffix: true,
    locale: dateLocale,
  })

  const getStatusBadge = () => {
    switch (webinar.status) {
      case "upcoming":
        return (
          <Badge variant="outline" className="bg-primary/10 text-primary">
            {timeFromNow}
          </Badge>
        )
      case "live":
        return <Badge variant="destructive">Live Now</Badge>
      case "replay":
        return <Badge variant="secondary">Replay</Badge>
    }
  }

  const getActionButton = () => {
    if (isRegistered && webinar.status === "upcoming") {
      return (
        <Button variant="outline" disabled>
          {t.webinars.registered}
        </Button>
      )
    }

    switch (webinar.status) {
      case "upcoming":
        return (
          <Button asChild>
            <Link href={`/${locale}/webinars/${webinar.id}`}>{t.webinars.register}</Link>
          </Button>
        )
      case "live":
        return (
          <Button asChild>
            <Link href={`/${locale}/webinars/${webinar.id}`}>{t.webinars.watch}</Link>
          </Button>
        )
      case "replay":
        return (
          <Button asChild>
            <Link href={`/${locale}/webinars/${webinar.id}`}>{t.webinars.watchReplay}</Link>
          </Button>
        )
    }
  }

  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={webinar.thumbnail || "/placeholder.svg"}
          alt={webinar.title}
          fill
          className="object-cover transition-transform hover:scale-105"
        />
        <div className="absolute right-2 top-2">{getStatusBadge()}</div>
      </div>

      <CardContent className="p-4">
        <div className="mb-2">
          <Badge variant="outline" className="bg-secondary/10 text-secondary">
            {t.webinars.categories[webinar.category as keyof typeof t.webinars.categories]}
          </Badge>
        </div>

        <h3 className="line-clamp-2 text-xl font-semibold">
          <Link href={`/${locale}/webinars/${webinar.id}`} className="hover:underline">
            {webinar.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{webinar.description}</p>

        <div className="mt-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{formattedDate}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>
              {formattedTime} · {webinar.duration} {t.common.minutes}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>
              {webinar.attendees} {t.webinars.attendees}
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">{getActionButton()}</CardFooter>
    </Card>
  )
}
