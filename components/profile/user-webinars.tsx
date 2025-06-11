"use client"

import { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import type { Locale } from "@/types/locale"
import type { Webinar } from "@/types/webinar"
import { getTranslations } from "@/lib/translations"
import { getWebinarById } from "@/lib/webinars"
import { WebinarCard } from "@/components/webinars/webinar-card"
import { useAuth } from "@/components/providers/auth-provider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Loader2, Calendar } from "lucide-react"
import axiosInstance from "@/lib/axios"

export function UserWebinars({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const { user } = useAuth()
  const [registeredWebinars, setRegisteredWebinars] = useState<Webinar[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)


  const fetchUserRegistrations = useCallback(async () => {
    if (!user) {
      setIsLoading(false)
      return
    }

    try {
      setIsLoading(true)
      setError(null)

      console.log("Fetching user registrations...")

      let webinarIds: string[] = user.registeredWebinars || []
      webinarIds = [...new Set(webinarIds)]

      let initialWebinars: Webinar[] = []
      if (webinarIds.length > 0) {
        initialWebinars = webinarIds.map((id) => getWebinarById(id)).filter(Boolean) as Webinar[]

        if (initialWebinars.length > 0) {
          setRegisteredWebinars(initialWebinars)
        }
      }

      try {
        console.log("Fetching registrations from API...")
        const response = await axiosInstance.get(`/api/registration/users/${user.id}/registrations`)
        if (response.data && Array.isArray(response.data)) {
          webinarIds = response.data.map((registration: any) => registration.webinarId.toString())
          webinarIds = [...new Set(webinarIds)] 

          console.log(`Found ${webinarIds.length} webinars from API`)

          if (webinarIds.length > 0) {

            const webinars = await Promise.all(
              webinarIds.map(async (id: string) => {
                try {

                  try {
                    const webinarResponse = await axiosInstance.get(`/api/webinars/${id}`)
                    return webinarResponse.data
                  } catch (error) {
                    return getWebinarById(id)
                  }
                } catch (error) {
                  console.error(`Error fetching webinar ${id}:`, error)
                  return null
                }
              }),
            )


            const webinarMap = new Map()
            webinars.filter(Boolean).forEach((webinar) => {
              if (webinar && webinar.id) {
                webinarMap.set(webinar.id.toString(), webinar)
              }
            })

            const finalWebinars = Array.from(webinarMap.values()) as Webinar[]
            console.log(`Setting ${finalWebinars.length} webinars from API`)


            if (finalWebinars.length > 0) {
              setRegisteredWebinars(finalWebinars)
            }
          }
        }
      } catch (apiError) {
        console.error("Error fetching registrations from API:", apiError)
      }
    } catch (error) {
      console.error("Error in fetchUserRegistrations:", error)
      setError("Failed to load your registered webinars. Please try again later.")
    } finally {
      setIsLoading(false)
      setIsInitialized(true)
      console.log("Fetch complete, loading set to false")
    }
  }, [user])


  useEffect(() => {
    if (!isInitialized) {
      fetchUserRegistrations()
    }
  }, [fetchUserRegistrations, isInitialized])

  if (!isInitialized) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
        <p className="text-lg">Loading your webinars...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium">Please sign in to view your webinars</h3>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-red-500 mb-4">{error}</h3>
        <Button
          onClick={() => {
            setIsInitialized(false)
            fetchUserRegistrations()
          }}
        >
          Try Again
        </Button>
      </div>
    )
  }


  if (registeredWebinars.length === 0) {
    return (
      <div className="text-center py-16 px-4 max-w-md mx-auto">
        <Calendar className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-3">
          {t.profile.noWebinars || "You haven't registered for any webinars yet"}
        </h3>
        <p className="text-muted-foreground mb-6">
          {t.profile.exploreWebinars || "Explore our webinars and register for ones that interest you"}
        </p>
        <Link href={`/${locale}/webinars`}>
          <Button className="px-6">Browse Webinars</Button>
        </Link>
      </div>
    )
  }

  
  const now = new Date()
  const upcomingWebinars = registeredWebinars.filter((webinar) => {
    const webinarDate = webinar.scheduledDateTime
      ? new Date(webinar.scheduledDateTime)
      : webinar.date
        ? new Date(webinar.date)
        : null

    return webinarDate && webinarDate > now
  })

  const pastWebinars = registeredWebinars.filter((webinar) => {
    const webinarDate = webinar.scheduledDateTime
      ? new Date(webinar.scheduledDateTime)
      : webinar.date
        ? new Date(webinar.date)
        : null

    return !webinarDate || webinarDate <= now
  })


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">My Webinars</h2>
        <Link href={`/${locale}/webinars`}>
          <Button variant="outline">Browse More</Button>
        </Link>
      </div>

      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="upcoming">
            {t.webinars.upcoming || "Upcoming"} ({upcomingWebinars.length})
          </TabsTrigger>
          <TabsTrigger value="past">
            {t.webinars.replays || "Past"} ({pastWebinars.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="mt-6">
          {upcomingWebinars.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">
                {t.profile.noUpcomingWebinars || "You don't have any upcoming webinars"}
              </p>
              <Link href={`/${locale}/webinars`}>
                <Button>Browse Upcoming Webinars</Button>
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingWebinars.map((webinar, index) => (
                <WebinarCard key={`${webinar.id}-${index}`} webinar={webinar} locale={locale} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="past" className="mt-6">
          {pastWebinars.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">{t.profile.noPastWebinars || "You don't have any past webinars"}</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pastWebinars.map((webinar, index) => (
                <WebinarCard key={`${webinar.id}-${index}`} webinar={webinar} locale={locale} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
