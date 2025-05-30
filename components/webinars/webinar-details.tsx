import Image from "next/image"
import { format, parseISO } from "date-fns"
import { enUS, fr } from "date-fns/locale"
import type { Locale } from "@/types/locale"
import type { Webinar } from "@/types/webinar"
import { getTranslations } from "@/lib/translations"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, Users, Globe } from "lucide-react"

interface WebinarDetailsProps {
  webinar: Webinar
  locale: Locale
}

export function WebinarDetails({ webinar, locale }: WebinarDetailsProps) {
  const t = getTranslations(locale)
  const dateLocale = locale === "fr" ? fr : enUS

  const formattedDate = format(parseISO(webinar.date), "PPP", { locale: dateLocale })
  const formattedTime = format(parseISO(webinar.date), "p", { locale: dateLocale })

  return (
    <div className="space-y-6">
      <div className="relative aspect-video overflow-hidden rounded-lg">
        <Image src={webinar.thumbnail || "/placeholder.svg"} alt={webinar.title} fill className="object-cover" />
      </div>

      <div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="bg-secondary/10 text-secondary">
            {t.webinars.categories[webinar.category as keyof typeof t.webinars.categories]}
          </Badge>

          {webinar.status === "live" && <Badge variant="destructive">Live Now</Badge>}

          {webinar.status === "replay" && <Badge variant="secondary">Replay</Badge>}
        </div>

        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{webinar.title}</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-muted-foreground">{t.webinars.date}</span>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{formattedDate}</span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-muted-foreground">{t.webinars.time}</span>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>{formattedTime}</span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-muted-foreground">{t.webinars.duration}</span>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>
              {webinar.duration} {t.common.minutes}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-muted-foreground">{t.webinars.attendees}</span>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span>{webinar.attendees}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-muted-foreground">{t.webinars.language}</span>
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-muted-foreground" />
          <span>
            {webinar.language === "en" && "English"}
            {webinar.language === "fr" && "Français"}
            {webinar.language === "both" && "English & Français"}
          </span>
        </div>
      </div>

      <div className="border-t pt-6">
        <h2 className="text-xl font-semibold">{t.webinars.description}</h2>
        <p className="mt-2 whitespace-pre-line text-muted-foreground">{webinar.description}</p>
      </div>

      <div className="border-t pt-6">
        <h2 className="text-xl font-semibold">{t.webinars.speaker}</h2>
        <div className="mt-4 flex items-start gap-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={webinar.speaker.avatar || "/placeholder.svg"} alt={webinar.speaker.name} />
            <AvatarFallback>{webinar.speaker.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-medium">{webinar.speaker.name}</h3>
            <p className="text-sm text-muted-foreground">
              {webinar.speaker.title}, {webinar.speaker.company}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
