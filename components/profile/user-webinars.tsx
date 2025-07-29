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
import { Badge } from "@/components/ui/badge"
import { Loader2, Calendar, Play, Wifi, Clock, CheckCircle } from "lucide-react"
import axiosInstance from "@/lib/axios"

interface WebinarWithLiveStatus extends Webinar {
  isLive: boolean
}

export function UserWebinars({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const { user } = useAuth()
  const [registeredWebinars, setRegisteredWebinars] = useState<WebinarWithLiveStatus[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)
  const [liveStatusMap, setLiveStatusMap] = useState<Map<string, boolean>>(new Map())

  // Function to check if a webinar is live - using the correct endpoint
  const checkWebinarLiveStatus = useCallback(async (webinarId: string): Promise<boolean> => {
    try {
      // Use the correct endpoint: /api/streams/{id}/stream
      const response = await axiosInstance.get(`/api/streams/${webinarId}/stream`)
      return response.data.isLive || false
    } catch (error: any) {
      // Don't log errors for non-registered or non-live webinars
      if (error.response?.status === 403 || error.response?.status === 400) {
        return false
      }
      console.error(`Error checking live status for webinar ${webinarId}:`, error)
      return false
    }
  }, [])

  // Function to update live status for all webinars
  const updateLiveStatus = useCallback(async (webinars: Webinar[]) => {
    const statusPromises = webinars.map(async (webinar) => {
      const isLive = await checkWebinarLiveStatus(webinar.id.toString())
      return { id: webinar.id.toString(), isLive }
    })

    const results = await Promise.all(statusPromises)
    const newStatusMap = new Map<string, boolean>()
    
    results.forEach(({ id, isLive }) => {
      newStatusMap.set(id, isLive)
    })
    
    setLiveStatusMap(newStatusMap)
    
    // Update webinars with live status
    const webinarsWithLiveStatus = webinars.map(webinar => ({
      ...webinar,
      isLive: newStatusMap.get(webinar.id.toString()) || false
    }))
    
    setRegisteredWebinars(webinarsWithLiveStatus)
  }, [checkWebinarLiveStatus])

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
          // Set initial webinars without live status
          const webinarsWithLiveStatus = initialWebinars.map(webinar => ({
            ...webinar,
            isLive: false
          }))
          setRegisteredWebinars(webinarsWithLiveStatus)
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
              // Check live status for all webinars
              await updateLiveStatus(finalWebinars)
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
  }, [user, updateLiveStatus])

  // Poll for live status updates every 30 seconds
  useEffect(() => {
    if (registeredWebinars.length > 0) {
      const interval = setInterval(async () => {
        const webinarsToCheck = registeredWebinars.filter(webinar => {
          const webinarDate = webinar.scheduledDateTime
            ? new Date(webinar.scheduledDateTime)
            : webinar.date
              ? new Date(webinar.date)
              : null
          
          const now = new Date()
          const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000)
          const twoHoursFromNow = new Date(now.getTime() + 2 * 60 * 60 * 1000)
          
          // Check webinars that might be live (within 1 hour of start time)
          return webinarDate && webinarDate >= oneHourAgo && webinarDate <= twoHoursFromNow
        })

        if (webinarsToCheck.length > 0) {
          console.log(`Checking live status for ${webinarsToCheck.length} webinars`)
          await updateLiveStatus(webinarsToCheck)
        }
      }, 30000) // Poll every 30 seconds

      return () => clearInterval(interval)
    }
  }, [registeredWebinars, updateLiveStatus])

  useEffect(() => {
    if (!isInitialized) {
      fetchUserRegistrations()
    }
  }, [fetchUserRegistrations, isInitialized])

  // Custom WebinarCard component with Watch Live button
  const WebinarCardWithLiveButton = ({ webinar, index }: { webinar: WebinarWithLiveStatus, index: number }) => {
    const isLive = webinar.isLive
    
    return (
      <div className="relative">
        <WebinarCard 
          key={`${webinar.id}-${index}`} 
          webinar={webinar} 
          locale={locale}
          isRegistered={true}
          webinarStatus="upcoming"
          showRegisteredButtons={true}
        />
        
        {/* Live indicator and Watch Live button overlay */}
        {isLive && (
          <div className="absolute top-2 right-2 z-10">
            <Badge className="bg-red-600 hover:bg-red-700 text-white animate-pulse">
              <div className="w-2 h-2 bg-white rounded-full mr-1" />
              LIVE
            </Badge>
          </div>
        )}
        
        {isLive && (
          <div className="absolute bottom-2 left-2 right-2 z-10">
            <Link href={`/${locale}/webinars/${webinar.id}/stream`}>
              <Button 
                className="w-full bg-red-600 hover:bg-red-700 text-white shadow-lg"
                size="sm"
              >
                <Play className="h-4 w-4 mr-2" />
                Watch Live Now
              </Button>
            </Link>
          </div>
        )}
      </div>
    )
  }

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
  
  // Filter webinars by status
  const liveWebinars = registeredWebinars.filter(webinar => webinar.isLive)
  
  const upcomingWebinars = registeredWebinars.filter((webinar) => {
    if (webinar.isLive) return false // Exclude live webinars from upcoming
    
    const webinarDate = webinar.scheduledDateTime
      ? new Date(webinar.scheduledDateTime)
      : webinar.date
        ? new Date(webinar.date)
        : null
    
    return webinarDate && webinarDate > now
  })

  const pastWebinars = registeredWebinars.filter((webinar) => {
    if (webinar.isLive) return false // Exclude live webinars from past
    
    const webinarDate = webinar.scheduledDateTime
      ? new Date(webinar.scheduledDateTime)
      : webinar.date
        ? new Date(webinar.date)
        : null
    
    return webinarDate && webinarDate <= now
  })

  return (
    <div className="space-y-6">
      {/* Live Webinars Section - Always show at top if any are live */}
      {liveWebinars.length > 0 && (
        <div className="bg-red-50 dark:bg-red-950/30 rounded-lg p-6 border border-red-200 dark:border-red-800">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse" />
            <h2 className="text-xl font-semibold text-red-600 dark:text-red-400">
              Live Now ({liveWebinars.length})
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {liveWebinars.map((webinar, index) => (
              <WebinarCardWithLiveButton
                key={`live-${webinar.id}-${index}`}
                webinar={webinar}
                index={index}
              />
            ))}
          </div>
        </div>
      )}

      {/* Tabs for Upcoming and Past Webinars */}
      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="upcoming" className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Upcoming ({upcomingWebinars.length})
          </TabsTrigger>
          <TabsTrigger value="past" className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            Past ({pastWebinars.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="mt-6">
          {upcomingWebinars.length === 0 ? (
            <div className="text-center py-12">
              <Clock className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No upcoming webinars</h3>
              <p className="text-muted-foreground mb-4">
                You don't have any upcoming webinars registered.
              </p>
              <Link href={`/${locale}/webinars`}>
                <Button>Browse Available Webinars</Button>
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcomingWebinars.map((webinar, index) => (
                <WebinarCardWithLiveButton
                  key={`upcoming-${webinar.id}-${index}`}
                  webinar={webinar}
                  index={index}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="past" className="mt-6">
          {pastWebinars.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No past webinars</h3>
              <p className="text-muted-foreground">
                Your attended webinars will appear here after they've concluded.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {pastWebinars.map((webinar, index) => (
                <div key={`past-${webinar.id}-${index}`} className="relative opacity-75">
                  <WebinarCard 
                    webinar={webinar} 
                    locale={locale}
                    isRegistered={true}
                    webinarStatus="ended"
                    showRegisteredButtons={false}
                  />
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary">
                      Ended
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Summary Stats */}
      <div className="flex justify-center pt-6">
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-600 rounded-full" />
            <span>{liveWebinars.length} Live</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>{upcomingWebinars.length} Upcoming</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            <span>{pastWebinars.length} Attended</span>
          </div>
        </div>
      </div>
    </div>
  )
}