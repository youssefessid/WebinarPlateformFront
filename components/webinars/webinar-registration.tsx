"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import type { Locale } from "@/types/locale"
import type { Webinar } from "@/types/webinar"
import { getTranslations } from "@/lib/translations"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/providers/auth-provider"
import { Calendar, Clock } from "lucide-react"
import { format, parseISO } from "date-fns"
import { enUS, fr } from "date-fns/locale"

interface WebinarRegistrationProps {
  webinar: Webinar
  locale: Locale
}

export function WebinarRegistration({ webinar, locale }: WebinarRegistrationProps) {
  const t = getTranslations(locale)
  const { user, isLoading, registerForWebinar } = useAuth()
  const router = useRouter()
  const [isRegistering, setIsRegistering] = useState(false)
  const dateLocale = locale === "fr" ? fr : enUS

  // Check if user is registered for this webinar
  const isRegistered = user?.registeredWebinars?.includes(webinar.id) || false

  const handleRegistration = async () => {
    if (!user) {
      router.push(`/${locale}/sign-in?redirect=/webinars/${webinar.id}`)
      return
    }

    setIsRegistering(true)

    try {
      const success = await registerForWebinar(webinar.id)
      if (!success) {
        throw new Error("Failed to register for webinar")
      }
    } catch (error) {
      console.error("Registration error:", error)
    } finally {
      setIsRegistering(false)
    }
  }

  const getActionButton = () => {
    if (isLoading) {
      return <Button disabled>{t.common.loading}</Button>
    }

    if (isRegistered) {
      return <Button disabled>{t.webinars.registered}</Button>
    }

    switch (webinar.status) {
      case "upcoming":
        return (
          <Button onClick={handleRegistration} disabled={isRegistering} className="w-full">
            {isRegistering ? t.common.loading : t.webinars.register}
          </Button>
        )
      case "live":
        return <Button className="w-full">{t.webinars.watch}</Button>
      case "replay":
        return <Button className="w-full">{t.webinars.watchReplay}</Button>
    }
  }

  const formattedDate = format(parseISO(webinar.date), "PPP", { locale: dateLocale })
  const formattedTime = format(parseISO(webinar.date), "p", { locale: dateLocale })

  return (
    <Card>
      <CardHeader>
        <CardTitle>{webinar.status === "upcoming" ? t.webinars.register : t.webinars.watch}</CardTitle>
        <CardDescription>
          {webinar.status === "upcoming" ? "Secure your spot for this webinar" : "Watch this webinar now"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {webinar.status === "upcoming" && (
          <>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div className="grid gap-0.5">
                <span className="text-sm font-medium">{t.webinars.date}</span>
                <span className="text-sm text-muted-foreground">{formattedDate}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <div className="grid gap-0.5">
                <span className="text-sm font-medium">{t.webinars.time}</span>
                <span className="text-sm text-muted-foreground">{formattedTime}</span>
              </div>
            </div>
          </>
        )}

        {webinar.status === "live" && (
          <div className="rounded-md bg-destructive/10 p-3 text-center">
            <p className="font-medium text-destructive">Live Now</p>
            <p className="text-sm text-muted-foreground">Join the webinar in progress</p>
          </div>
        )}

        {webinar.status === "replay" && (
          <div className="rounded-md bg-secondary/10 p-3 text-center">
            <p className="font-medium text-secondary">Replay Available</p>
            <p className="text-sm text-muted-foreground">Watch the recorded session</p>
          </div>
        )}
      </CardContent>
      <CardFooter>{getActionButton()}</CardFooter>
    </Card>
  )
}
