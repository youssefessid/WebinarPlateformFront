import type { Webinar } from "@/types/webinar"
import axiosInstance from "@/lib/axios"

export const getAllWebinars = async (): Promise<Webinar[]> => {
  try {
    const response = await axiosInstance.get("/api/v1/webinars")
    return response.data
  } catch (error: any) {
    console.error("Error fetching webinars:", error)
    throw new Error(error.response?.data?.message || error.message || "Failed to fetch webinars")
  }
}

export const getWebinarById = async (id: string): Promise<Webinar> => {
  try {
    const response = await axiosInstance.get(`/api/v1/webinars/${id}`)
    return response.data
  } catch (error: any) {
    console.error(`Error fetching webinar with ID ${id}:`, error)
    throw new Error(error.response?.data?.message || error.message || "Failed to fetch webinar")
  }
}

export const getUpcomingWebinars = async (limit = 6): Promise<Webinar[]> => {
  try {
    const response = await axiosInstance.get(`/api/v1/webinars/upcoming?limit=${limit}`)
    return response.data
  } catch (error: any) {
    console.error("Error fetching upcoming webinars:", error)
    throw new Error(error.response?.data?.message || error.message || "Failed to fetch upcoming webinars")
  }
}

export const getRecentReplays = async (limit = 6): Promise<Webinar[]> => {
  try {
    const response = await axiosInstance.get(`/api/v1/webinars/replays?limit=${limit}`)
    return response.data
  } catch (error: any) {
    console.error("Error fetching recent replays:", error)
    throw new Error(error.response?.data?.message || error.message || "Failed to fetch recent replays")
  }
}

export const getRelatedWebinars = async (webinarId: string, limit = 3): Promise<Webinar[]> => {
  try {
    const response = await axiosInstance.get(`/api/v1/webinars/${webinarId}/related?limit=${limit}`)
    return response.data
  } catch (error: any) {
    console.error("Error fetching related webinars:", error)
    throw new Error(error.response?.data?.message || error.message || "Failed to fetch related webinars")
  }
}

export const searchWebinars = async (query: string): Promise<Webinar[]> => {
  try {
    const response = await axiosInstance.get(`/api/v1/webinars/search?q=${encodeURIComponent(query)}`)
    return response.data
  } catch (error: any) {
    console.error("Error searching webinars:", error)
    throw new Error(error.response?.data?.message || error.message || "Failed to search webinars")
  }
}

export const filterWebinars = async (filters: Record<string, any>): Promise<Webinar[]> => {
  try {
    const queryParams = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        if (Array.isArray(value)) {
          value.forEach((v) => queryParams.append(key, v))
        } else {
          queryParams.append(key, value)
        }
      }
    })

    const response = await axiosInstance.get(`/api/v1/webinars/filter?${queryParams.toString()}`)
    return response.data
  } catch (error: any) {
    console.error("Error filtering webinars:", error)
    throw new Error(error.response?.data?.message || error.message || "Failed to filter webinars")
  }
}

export const registerWebinar = async (webinarId: string, userData: any): Promise<void> => {
  try {
    await axiosInstance.post(`/api/v1/webinars/${webinarId}/register`, userData)
  } catch (error: any) {
    console.error("Error registering for webinar:", error)
    throw new Error(error.response?.data?.message || error.message || "Failed to register for webinar")
  }
}
