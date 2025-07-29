"use client"

import { useState } from "react"
import Image from "next/image"
import { format, parseISO } from "date-fns"
import { Calendar, Clock, Users, Settings, Wifi, WifiOff } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import type { SpeakerWebinar } from "@/services/speaker-service"
import type { Locale } from "@/types/locale"
import { StreamConfigModal } from "./stream-config-modal"

interface SpeakerWebinarCardProps {
  webinar: SpeakerWebinar
  locale?: Locale
  isLive?: boolean
  isUpcoming?: boolean;  
  isPast?: boolean;
}

export function SpeakerWebinarCard({ webinar, locale = "en", isLive = false }: SpeakerWebinarCardProps) {
  const [imageError, setImageError] = useState(false)
  const [showStreamConfig, setShowStreamConfig] = useState(false)

  const dateString = webinar.scheduledDateTime || webinar.date
  const isValidDate = dateString && typeof dateString === "string"
  const dateToUse = isValidDate ? dateString : new Date().toISOString()

  const parsedDate = (() => {
    try {
      return parseISO(dateToUse)
    } catch (error) {
      console.error("Error parsing date:", error)
      return new Date()
    }
  })()

  const duration = webinar.durationMinutes || webinar.duration || 60
  const thumbnailUrl = webinar.thumbnailImageUrl || webinar.thumbnail || "/webinar-announcement.png"
  const categoryDisplay = webinar.categoryName || webinar.category || "General"
  const attendeesCount = webinar.registrations?.length || webinar.attendees || 0

  // Determine webinar timing status
  const getWebinarTimingStatus = () => {
    const now = new Date()
    const webinarDate = parsedDate
    
    // Check if it's currently live (within 15 minutes of start time)
    const timeDiff = webinarDate.getTime() - now.getTime()
    const fifteenMinutes = 15 * 60 * 1000
    
    if (timeDiff <= 0 && timeDiff > -fifteenMinutes) {
      return 'live'
    }
    
    return webinarDate > now ? 'upcoming' : 'past'
  }

  const timingStatus = getWebinarTimingStatus()

  const getStatusBadge = () => {
    if (isLive) {
      return (
        <Badge variant="destructive" className="flex items-center gap-1">
          <Wifi className="h-3 w-3" />
          STREAMING
        </Badge>
      )
    }

    switch (timingStatus) {
      case 'live':
        return (
          <Badge variant="default" className="flex items-center gap-1">
            <WifiOff className="h-3 w-3" />
            READY TO STREAM
          </Badge>
        )
      case 'upcoming':
        return (
          <Badge variant="secondary" className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            UPCOMING
          </Badge>
        )
      case 'past':
        return (
          <Badge variant="outline" className="flex items-center gap-1">
            COMPLETED
          </Badge>
        )
      default:
        return null
    }
  }

  const canStream = timingStatus === 'live' || timingStatus === 'upcoming'

  return (
    <>
      <Card className="overflow-hidden transition-all hover:shadow-md">
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={imageError ? "/placeholder.svg?height=300&width=600&query=webinar" : thumbnailUrl}
            alt={webinar.title}
            fill
            className="object-cover transition-transform hover:scale-105"
            onError={() => setImageError(true)}
          />
          {/* Status badge overlay */}
          <div className="absolute top-2 right-2">
            {getStatusBadge()}
          </div>
          {/* Live indicator */}
          {isLive && (
            <div className="absolute top-2 left-2">
              <div className="flex items-center gap-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                LIVE
              </div>
            </div>
          )}
        </div>
        
        <CardHeader className="p-4">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="rounded-sm font-normal">
              {categoryDisplay}
            </Badge>
            {webinar.tagNames && webinar.tagNames.length > 0 && (
              <Badge variant="outline" className="rounded-sm font-normal">
                {webinar.tagNames[0]}
              </Badge>
            )}
          </div>
          <h3 className="line-clamp-2 text-lg font-semibold leading-tight mt-2">
            {webinar.title}
          </h3>
        </CardHeader>
        
        <CardContent className="p-4 pt-0">
          <div className="flex flex-col gap-2 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{format(parsedDate, "MMMM d, yyyy 'at' HH:mm")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{duration} minutes</span>
            </div>
            {attendeesCount > 0 && (
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>{attendeesCount} registered</span>
              </div>
            )}
          </div>
          
          {/* Stream status info */}
          {canStream && (
            <div className="mt-3 p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-muted-foreground">Stream Status:</span>
                <div className="flex items-center gap-2">
                  {isLive ? (
                    <>
                      <Wifi className="h-4 w-4 text-green-500" />
                      <span className="text-green-600 font-medium">Live</span>
                    </>
                  ) : (
                    <>
                      <WifiOff className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-500">Offline</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </CardContent>
        
        <CardFooter className="p-4 pt-0">
          {canStream ? (
            <Button 
              className="w-full" 
              onClick={() => setShowStreamConfig(true)}
              variant={isLive ? "secondary" : "default"}
            >
              <Settings className="mr-2 h-4 w-4" />
              {isLive ? "Stream Settings" : "Prepare Stream"}
            </Button>
          ) : timingStatus === 'past' ? (
            <Button variant="outline" className="w-full" disabled>
              Webinar Completed
            </Button>
          ) : (
            <Button variant="outline" className="w-full" disabled>
              Not Ready
            </Button>
          )}
        </CardFooter>
      </Card>

      {/* Stream Configuration Modal */}
      <StreamConfigModal
        isOpen={showStreamConfig}
        onClose={() => setShowStreamConfig(false)}
        webinarId={typeof webinar.id === 'string' ? parseInt(webinar.id) : webinar.id}
        webinarTitle={webinar.title}
      />
    </>
  )
}