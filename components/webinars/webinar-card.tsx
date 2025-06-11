"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { format, parseISO } from "date-fns"
import { Calendar, Clock, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { useAuth } from "@/components/providers/auth-provider"
import { getDisplayStatus } from "@/services/webinar-service"
import type { Webinar } from "@/types/webinar"
import type { Locale } from "@/types/locale"
import { useRouter } from "next/navigation"

interface WebinarCardProps {
  webinar: Webinar
  locale?: Locale
}

export function WebinarCard({ webinar, locale = "en" }: WebinarCardProps) {
  const { user } = useAuth()
  const [imageError, setImageError] = useState(false)
  const router = useRouter()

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

  const hasReplay = webinar.replayAvailable !== undefined ? webinar.replayAvailable : webinar.status === "replay"

  const displayStatus = webinar.status || getDisplayStatus(webinar)

  const isRegistered = user?.registeredWebinars?.includes(
    typeof webinar.id === "number" ? webinar.id.toString() : webinar.id,
  )

  const handleRegisterClick = (e: React.MouseEvent) => {
    if (!user) {
      e.preventDefault()
      router.push(`/${locale}/sign-in?redirect=/${locale}`)
    }
  }

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <Link href={`/${locale}/webinars/${webinar.id}`}>
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={imageError ? "/placeholder.svg?height=300&width=600&query=webinar" : thumbnailUrl}
            alt={webinar.title}
            fill
            className="object-cover transition-transform hover:scale-105"
            onError={() => setImageError(true)}
          />
        </div>
      </Link>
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
        <Link href={`/${locale}/webinars/${webinar.id}`} className="mt-2 block">
          <h3 className="line-clamp-2 text-lg font-semibold leading-tight hover:underline">{webinar.title}</h3>
        </Link>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="flex flex-col gap-2 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{format(parsedDate, "MMMM d, yyyy")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>{duration} minutes</span>
          </div>
          {attendeesCount > 0 && (
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>{attendeesCount} attendees</span>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        {isRegistered ? (
          <Link href={`/${locale}/webinars/${webinar.id}`} className="w-full">
            <Button variant="outline" className="w-full">
              View Details
            </Button>
          </Link>
        ) : displayStatus === "replay" ? (
          <Link href={`/${locale}/webinars/${webinar.id}`} className="w-full">
            <Button variant="secondary" className="w-full">
              Watch Replay
            </Button>
          </Link>
        ) : (
          <Link href={`/${locale}/webinars/${webinar.id}/register`} className="w-full" onClick={handleRegisterClick}>
            <Button className="w-full">Register Now</Button>
          </Link>
        )}
      </CardFooter>
    </Card>
  )
}
