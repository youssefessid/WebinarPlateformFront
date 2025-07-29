"use client"

import { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { useAuth } from "@/components/providers/auth-provider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Loader2, Presentation, Calendar, Wifi } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { SpeakerWebinarCard } from "./speaker-webinar-card"
import { getSpeakerWebinars, getStreamStatus, type SpeakerWebinar } from "@/services/speaker-service"

export function SpeakerDashboard({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const { user } = useAuth()
  const [speakerWebinars, setSpeakerWebinars] = useState<SpeakerWebinar[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)
  const [liveWebinars, setLiveWebinars] = useState<Set<number>>(new Set())

  const fetchSpeakerWebinars = useCallback(async () => {
    if (!user) {
      setIsLoading(false)
      return
    }

    try {
      setIsLoading(true)
      setError(null)

      console.log("Fetching speaker webinars...")
      const webinars = await getSpeakerWebinars()
      console.log(`Found ${webinars.length} speaker webinars`)

      setSpeakerWebinars(webinars)

      // Check stream status for each webinar
      if (webinars.length > 0) {
        checkAllStreamStatuses(webinars)
      }
    } catch (error: any) {
      console.error("Error fetching speaker webinars:", error)
      setError(error.response?.data?.message || "Failed to load your speaker webinars. Please try again later.")
    } finally {
      setIsLoading(false)
      setIsInitialized(true)
    }
  }, [user])

  const checkAllStreamStatuses = async (webinars: SpeakerWebinar[]) => {
    const liveSet = new Set<number>()
    
    await Promise.all(
      webinars.map(async (webinar) => {
        try {
          const webinarId = typeof webinar.id === 'string' ? parseInt(webinar.id) : webinar.id
          const isLive = await getStreamStatus(webinarId)
          if (isLive) {
            liveSet.add(webinarId)
          }
        } catch (error) {
          console.error(`Error checking stream status for webinar ${webinar.id}:`, error)
        }
      })
    )
    
    setLiveWebinars(liveSet)
  }

  // Refresh stream statuses every 30 seconds
  useEffect(() => {
    if (!isInitialized || speakerWebinars.length === 0) return

    const interval = setInterval(() => {
      checkAllStreamStatuses(speakerWebinars)
    }, 30000)

    return () => clearInterval(interval)
  }, [isInitialized, speakerWebinars])

  useEffect(() => {
    if (!isInitialized) {
      fetchSpeakerWebinars()
    }
  }, [fetchSpeakerWebinars, isInitialized])

  if (!isInitialized) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
        <p className="text-lg">Loading your speaker dashboard...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium">Please sign in to view your speaker dashboard</h3>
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
            fetchSpeakerWebinars()
          }}
        >
          Try Again
        </Button>
      </div>
    )
  }

  if (speakerWebinars.length === 0) {
    return (
      <div className="text-center py-16 px-4 max-w-md mx-auto">
        <Presentation className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-3">No Speaker Assignments</h3>
        <p className="text-muted-foreground mb-6">
          You haven't been assigned as a speaker for any webinars yet. 
          Contact your administrator if you believe this is an error.
        </p>
        <Link href={`/${locale}/webinars`}>
          <Button variant="outline" className="px-6">Browse Webinars</Button>
        </Link>
      </div>
    )
  }

  // Filter webinars by timing status
  const now = new Date()
  const upcomingWebinars = speakerWebinars.filter((webinar) => {
    const webinarDate = webinar.scheduledDateTime
      ? new Date(webinar.scheduledDateTime)
      : webinar.date
        ? new Date(webinar.date)
        : null

    return webinarDate && webinarDate > now
  })

  const currentWebinars = speakerWebinars.filter((webinar) => {
    const webinarDate = webinar.scheduledDateTime
      ? new Date(webinar.scheduledDateTime)
      : webinar.date
        ? new Date(webinar.date)
        : null

    if (!webinarDate) return false

    // Check if it's currently within the webinar window (15 minutes before to 15 minutes after)
    const timeDiff = webinarDate.getTime() - now.getTime()
    const fifteenMinutes = 15 * 60 * 1000
    
    return timeDiff <= 0 && timeDiff > -fifteenMinutes
  })

  const pastWebinars = speakerWebinars.filter((webinar) => {
    const webinarDate = webinar.scheduledDateTime
      ? new Date(webinar.scheduledDateTime)
      : webinar.date
        ? new Date(webinar.date)
        : null

    if (!webinarDate) return false

    // Past webinars are those that ended more than 15 minutes ago
    const timeDiff = webinarDate.getTime() - now.getTime()
    const fifteenMinutes = 15 * 60 * 1000
    
    return timeDiff <= -fifteenMinutes
  })

  const liveWebinarsCount = Array.from(liveWebinars).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Speaker Dashboard</h2>
          <p className="text-muted-foreground mt-1">
            Manage your webinar presentations and streaming
          </p>
        </div>
        <div className="flex items-center gap-2">
          {liveWebinarsCount > 0 && (
            <Alert className="inline-flex items-center gap-2 px-3 py-2 border-green-200 bg-green-50">
              <Wifi className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800 font-medium">
                {liveWebinarsCount} webinar{liveWebinarsCount > 1 ? 's' : ''} streaming live
              </AlertDescription>
            </Alert>
          )}
          <Link href={`/${locale}/webinars`}>
            <Button variant="outline">Browse All Webinars</Button>
          </Link>
        </div>
      </div>

      <Tabs defaultValue="current" className="w-full">
        <TabsList className="grid w-full max-w-lg grid-cols-3">
          <TabsTrigger value="current">
            Live & Ready ({currentWebinars.length})
          </TabsTrigger>
          <TabsTrigger value="upcoming">
            Upcoming ({upcomingWebinars.length})
          </TabsTrigger>
          <TabsTrigger value="past">
            Past ({pastWebinars.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="mt-6">
          {currentWebinars.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-4">
                No webinars ready to stream right now
              </p>
              <p className="text-sm text-muted-foreground">
                Webinars appear here 15 minutes before their scheduled start time
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {currentWebinars.map((webinar, index) => {
                const webinarId = typeof webinar.id === 'string' ? parseInt(webinar.id) : webinar.id
                const isLive = liveWebinars.has(webinarId)
                
                return (
                  <SpeakerWebinarCard
                    key={webinar.id}
                    webinar={webinar}
                    locale={locale}
                    isLive={isLive}
                    onStreamStatusChange={(webinarId, isLive) => {
                      setLiveWebinars(prev => {
                        const newSet = new Set(prev)
                        if (isLive) {
                          newSet.add(webinarId)
                        } else {
                          newSet.delete(webinarId)
                        }
                        return newSet
                      })
                    }}
                  />
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="upcoming" className="mt-6">
          {upcomingWebinars.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">
                No upcoming webinars scheduled
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingWebinars.map((webinar) => (
                <SpeakerWebinarCard
                  key={webinar.id}
                  webinar={webinar}
                  locale={locale}
                  isLive={false}
                  isUpcoming={true}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="past" className="mt-6">
          {pastWebinars.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">
                No past webinars
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pastWebinars.map((webinar) => (
                <SpeakerWebinarCard
                  key={webinar.id}
                  webinar={webinar}
                  locale={locale}
                  isLive={false}
                  isPast={true}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}