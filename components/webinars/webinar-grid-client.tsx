"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { parseISO, isAfter, isBefore, isToday } from "date-fns"
import type { Webinar } from "@/types/webinar"
import { WebinarCard } from "@/components/webinars/webinar-card"
import { Skeleton } from "@/components/ui/skeleton"
import { getAllWebinars } from "@/services/webinar-service"

export function WebinarGridClient() {
  const [webinars, setWebinars] = useState<Webinar[]>([])
  const [filteredWebinars, setFilteredWebinars] = useState<Webinar[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const searchParams = useSearchParams()


  useEffect(() => {
    const fetchWebinars = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await getAllWebinars(0, 50) 
        const webinarData = response.content || []
        setWebinars(webinarData)
      } catch (error) {
        console.error("Error fetching webinars:", error)
        setError("Failed to load webinars. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    fetchWebinars()
  }, [])

  useEffect(() => {
    if (webinars.length === 0) return

    const categoryParam = searchParams.get("category")
    const statusParam = searchParams.get("status")

    let filtered = [...webinars]


    if (categoryParam) {
      const categoryIds = categoryParam.split(",")
      filtered = filtered.filter((webinar) => categoryIds.includes(webinar.categoryId?.toString() || ""))
    }

    if (statusParam) {
      const statuses = statusParam.split(",")

      filtered = filtered.filter((webinar) => {
        let webinarDate: Date | null = null
        try {
          if (webinar.scheduledDateTime) {
            webinarDate = parseISO(webinar.scheduledDateTime)
          } else if (webinar.date) {
            webinarDate = parseISO(webinar.date)
          }
        } catch (error) {
          console.error("Error parsing date:", error)
          return false
        }

        if (!webinarDate) return false

        const now = new Date()

        return statuses.some((status) => {
          if (status === "past" && isBefore(webinarDate!, now) && !isToday(webinarDate!)) {
            return true
          }
          if (status === "today" && isToday(webinarDate!)) {
            return true
          }
          if (status === "upcoming" && isAfter(webinarDate!, now) && !isToday(webinarDate!)) {
            return true
          }
          return false
        })
      })
    }

    setFilteredWebinars(filtered)
  }, [webinars, searchParams])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array(6)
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
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    )
  }

  if (filteredWebinars.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 mb-2">No webinars found matching your filters.</p>
        <p className="text-gray-400">Try adjusting your filter criteria or check back later.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredWebinars.map((webinar) => (
        <WebinarCard key={webinar.id} webinar={webinar} />
      ))}
    </div>
  )
}
