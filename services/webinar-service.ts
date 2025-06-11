import axiosInstance from "@/lib/axios"
import type { Webinar } from "@/types/webinar"
import { parseISO, isAfter, isBefore } from "date-fns"


interface PaginatedResponse<T> {
  content: T[]
  pageable: {
    pageNumber: number
    pageSize: number
  }
  totalElements: number
  totalPages: number
}


export const getAllWebinars = async (page = 0, size = 10): Promise<PaginatedResponse<Webinar>> => {
  try {
    const response = await axiosInstance.get(`/api/webinars?page=${page}&size=${size}`)
    return response.data
  } catch (error) {
    console.error("Error fetching webinars:", error)
    throw new Error("Failed to fetch webinars")
  }
}


export const getWebinarById = async (id: string | number): Promise<Webinar> => {
  try {
    const response = await axiosInstance.get(`/api/webinars/${id}`)
    return response.data
  } catch (error) {
    console.error(`Error fetching webinar with ID ${id}:`, error)
    throw new Error("Failed to fetch webinar details")
  }
}

export const getLatestWebinars = async (limit = 5): Promise<Webinar[]> => {
  try {

    const response = await axiosInstance.get(`/api/webinars?page=0&size=${limit}&sort=id,desc`)

    return response.data.content || []
  } catch (error) {
    console.error("Error fetching latest webinars:", error)
    throw new Error("Failed to fetch latest webinars")
  }
}

export const getLatestWebinar = async (): Promise<Webinar | null> => {
  const webinars = await getLatestWebinars(1)
  return webinars.length > 0 ? webinars[0] : null
}

export const getWebinarsByClientId = async (
  clientId: string | number,
  page = 0,
  size = 10,
): Promise<PaginatedResponse<Webinar>> => {
  try {
    const response = await axiosInstance.get(`/api/webinars/client/${clientId}?page=${page}&size=${size}`)
    return response.data
  } catch (error) {
    console.error(`Error fetching webinars for client ${clientId}:`, error)
    throw new Error("Failed to fetch client webinars")
  }
}


export const createWebinar = async (webinarData: Partial<Webinar>, formIds?: number[]): Promise<Webinar> => {
  try {
    const url =
      formIds && formIds.length > 0
        ? `/api/webinars?${formIds.map((id) => `formIds=${id}`).join("&")}`
        : "/api/webinars"

    const response = await axiosInstance.post(url, webinarData)
    return response.data
  } catch (error) {
    console.error("Error creating webinar:", error)
    throw new Error("Failed to create webinar")
  }
}


export const updateWebinar = async (id: string | number, webinarData: Partial<Webinar>): Promise<Webinar> => {
  try {
    const response = await axiosInstance.put(`/api/webinars/${id}`, webinarData)
    return response.data
  } catch (error) {
    console.error(`Error updating webinar with ID ${id}:`, error)
    throw new Error("Failed to update webinar")
  }
}


export const deleteWebinar = async (id: string | number): Promise<boolean> => {
  try {
    const response = await axiosInstance.delete(`/api/webinars/${id}`)
    return response.data.deleted
  } catch (error) {
    console.error(`Error deleting webinar with ID ${id}:`, error)
    throw new Error("Failed to delete webinar")
  }
}


export const addTagToWebinar = async (webinarId: string | number, tagName: string): Promise<Webinar> => {
  try {
    const response = await axiosInstance.post(`/api/webinars/${webinarId}/tags?tagName=${encodeURIComponent(tagName)}`)
    return response.data
  } catch (error) {
    console.error(`Error adding tag to webinar ${webinarId}:`, error)
    throw new Error("Failed to add tag to webinar")
  }
}

export const removeTagFromWebinar = async (webinarId: string | number, tagName: string): Promise<Webinar> => {
  try {
    const response = await axiosInstance.delete(
      `/api/webinars/${webinarId}/tags?tagName=${encodeURIComponent(tagName)}`,
    )
    return response.data
  } catch (error) {
    console.error(`Error removing tag from webinar ${webinarId}:`, error)
    throw new Error("Failed to remove tag from webinar")
  }
}


export const updateWebinarStatus = async (webinarId: string | number, status: string): Promise<Webinar> => {
  try {
    const response = await axiosInstance.put(`/api/webinars/${webinarId}/status?status=${status}`)
    return response.data
  } catch (error) {
    console.error(`Error updating status for webinar ${webinarId}:`, error)
    throw new Error("Failed to update webinar status")
  }
}


export const getDisplayStatus = (webinar: Webinar): "upcoming" | "live" | "replay" => {
  const dateString = webinar.scheduledDateTime || webinar.date

  if (!dateString) {
    return "upcoming"
  }

  try {
    const webinarDate = parseISO(dateString)
    const now = new Date()

    const durationMinutes = webinar.durationMinutes || webinar.duration || 60
    const endTime = new Date(webinarDate.getTime() + durationMinutes * 60000)

    if (isBefore(endTime, now) && webinar.replayAvailable) {
      return "replay"
    }

    if (isAfter(now, webinarDate) && isBefore(now, endTime)) {
      return "live"
    }
    return "upcoming"
  } catch (error) {
    console.error("Error parsing date:", error)
    return "upcoming" 
  }
}

export const getUpcomingWebinars = async (limit = 6): Promise<Webinar[]> => {
  try {
    const response = await getAllWebinars(0, 50) 
    const webinars = response.content || []

    const now = new Date()
    const upcoming = webinars.filter((webinar) => {
      try {
        const dateString = webinar.scheduledDateTime || webinar.date
        if (!dateString) return false

        const webinarDate = parseISO(dateString)
        return isAfter(webinarDate, now)
      } catch (error) {
        return false
      }
    })


    return upcoming
      .sort((a, b) => {
        const dateA = parseISO(a.scheduledDateTime || a.date || "")
        const dateB = parseISO(b.scheduledDateTime || b.date || "")
        return dateA.getTime() - dateB.getTime()
      })
      .slice(0, limit)
  } catch (error) {
    console.error("Error fetching upcoming webinars:", error)
    throw new Error("Failed to fetch upcoming webinars")
  }
}


export const getWebinarsWithReplays = async (limit = 6): Promise<Webinar[]> => {
  try {
    const response = await getAllWebinars(0, 50) 
    const webinars = response.content || []


    const replays = webinars.filter((webinar) => webinar.replayAvailable)


    return replays
      .sort((a, b) => {
        const dateA = parseISO(a.scheduledDateTime || a.date || "")
        const dateB = parseISO(b.scheduledDateTime || b.date || "")
        return dateB.getTime() - dateA.getTime() 
      })
      .slice(0, limit)
  } catch (error) {
    console.error("Error fetching webinars with replays:", error)
    throw new Error("Failed to fetch webinars with replays")
  }
}
