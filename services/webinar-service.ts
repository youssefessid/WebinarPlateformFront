import axiosInstance from "@/lib/axios"
import type { Webinar, WebinarFilters, PaginatedResponse } from "@/types/webinar"

const API_BASE_URL = "https://22g4e9l7oa.execute-api.eu-west-1.amazonaws.com/dev"

export const getAllWebinars = async (
  page = 0,
  size = 10,
  filters?: WebinarFilters,
): Promise<PaginatedResponse<Webinar>> => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      size: size.toString(),
      sort: "id,desc",
    })

    if (filters?.category) {
      params.append("category", filters.category)
    }
    if (filters?.subcategory) {
      params.append("subcategory", filters.subcategory)
    }
    if (filters?.search) {
      params.append("search", filters.search)
    }
    if (filters?.status) {
      params.append("status", filters.status)
    }

    const response = await axiosInstance.get(`/api/webinars?${params.toString()}`)
    return response.data
  } catch (error: any) {
    console.error("Error fetching webinars:", error)
    throw new Error("Failed to fetch webinars")
  }
}

export const getLatestWebinars = async (size = 5): Promise<Webinar[]> => {
  try {
    const response = await axiosInstance.get(`/api/webinars?page=0&size=${size}&sort=id,desc`)
    return response.data.content || response.data
  } catch (error: any) {
    console.error("Error fetching latest webinars:", error)
    throw new Error("Failed to fetch latest webinars")
  }
}

export const getUpcomingWebinars = async (size = 6): Promise<Webinar[]> => {
  try {
    const response = await axiosInstance.get(`/api/webinars/upcoming?size=${size}`)
    return response.data.content || response.data
  } catch (error: any) {
    console.error("Error fetching upcoming webinars:", error)
    // Fallback to latest webinars if upcoming endpoint doesn't exist
    return getLatestWebinars(size)
  }
}

export const getLatestWebinar = async (): Promise<Webinar | null> => {
  try {
    const webinars = await getLatestWebinars(1)
    return webinars.length > 0 ? webinars[0] : null
  } catch (error: any) {
    console.error("Error fetching latest webinar:", error)
    return null
  }
}

export const getWebinarById = async (id: string): Promise<Webinar> => {
  try {
    // First try with authentication
    const response = await axiosInstance.get(`/api/webinars/${id}`)
    return response.data
  } catch (error: any) {
    console.error("Error fetching webinar with auth:", error)

    // If 403, try without authentication (public access)
    if (error.response?.status === 403) {
      try {
        console.log("Trying public access for webinar:", id)
        const publicResponse = await fetch(`${API_BASE_URL}/api/webinars/${id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        })

        if (publicResponse.ok) {
          const data = await publicResponse.json()
          console.log("Successfully fetched webinar via public access")
          return data
        } else {
          console.error("Public fetch failed with status:", publicResponse.status)
        }
      } catch (fetchError) {
        console.error("Public fetch error:", fetchError)
      }
    }

    throw new Error("Failed to fetch webinar")
  }
}

export const getWebinarByIdPublic = async (id: string): Promise<Webinar> => {
  try {
    // Direct public API call without authentication
    const response = await fetch(`${API_BASE_URL}/api/webinars/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error: any) {
    console.error("Error fetching webinar (public):", error)
    throw new Error("Failed to fetch webinar")
  }
}

export const getRelatedWebinars = async (webinarId: string, limit = 3): Promise<Webinar[]> => {
  try {
    const response = await axiosInstance.get(`/api/webinars/${webinarId}/related?limit=${limit}`)
    return response.data
  } catch (error: any) {
    console.error("Error fetching related webinars:", error)
    return []
  }
}

// User-specific webinar actions (require authentication)
export const registerForWebinar = async (webinarId: string, registrationData: any): Promise<void> => {
  try {
    await axiosInstance.post(`/api/webinars/${webinarId}/register`, registrationData)
  } catch (error: any) {
    console.error("Error registering for webinar:", error)
    throw new Error("Failed to register for webinar")
  }
}

export const checkWebinarAccess = async (webinarId: string): Promise<boolean> => {
  try {
    const response = await axiosInstance.get(`/api/webinars/${webinarId}/access`)
    return response.data.hasAccess
  } catch (error: any) {
    console.error("Error checking webinar access:", error)
    return false
  }
}

// Utility function to determine webinar display status
export const getDisplayStatus = (webinar: Webinar): string => {
  if (webinar.status) {
    return webinar.status
  }

  const now = new Date()
  const webinarDate = new Date(webinar.scheduledDateTime || webinar.date || now)
  const timeDiff = webinarDate.getTime() - now.getTime()
  const minutesUntilStart = Math.floor(timeDiff / (1000 * 60))

  // If webinar is in the past and has replay available
  if (timeDiff < 0 && webinar.replayAvailable) {
    return "replay"
  }

  // If webinar is in the past without replay
  if (timeDiff < 0) {
    return "ended"
  }

  // If webinar is starting within 15 minutes
  if (minutesUntilStart <= 15 && minutesUntilStart >= 0) {
    return "live"
  }

  // If webinar is in the future
  if (timeDiff > 0) {
    return "upcoming"
  }

  return "upcoming"
}
