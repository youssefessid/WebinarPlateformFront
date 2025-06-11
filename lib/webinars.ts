import {
  getAllWebinars as fetchAllWebinarsFromApi,
  getWebinarById as fetchWebinarById,
  getUpcomingWebinars,
  getRecentReplays,
  getRelatedWebinars as fetchRelatedWebinars,
} from "@/services/webinar-service"
import type { Webinar, WebinarCategory, DisplayStatus } from "@/types/webinar"


export async function getAllWebinars() {
  try {
    const response = await fetchAllWebinarsFromApi()
    return response.content
  } catch (error) {
    console.error("Error fetching webinars:", error)
    return []
  }
}


export async function getWebinars() {
  try {
    const response = await fetchAllWebinarsFromApi()
    return response.content
  } catch (error) {
    console.error("Error fetching webinars:", error)
    return []
  }
}


export async function getWebinarById(id: string) {
  try {
    return await fetchWebinarById(id)
  } catch (error) {
    console.error(`Error fetching webinar with ID ${id}:`, error)
    return null
  }
}


export async function getWebinarsByStatus(status: DisplayStatus, limit = 6) {
  try {
    if (status === "upcoming") {
      return await getUpcomingWebinars(limit)
    } else if (status === "replay") {
      return await getRecentReplays(limit)
    } else {
      const allWebinars = await fetchAllWebinarsFromApi(0, 50)
      return allWebinars.content.filter((webinar) => webinar.displayStatus === "live").slice(0, limit)
    }
  } catch (error) {
    console.error(`Error fetching webinars with status ${status}:`, error)
    return []
  }
}

export async function getRelatedWebinars(webinarId: string, limit = 3) {
  try {
    return await fetchRelatedWebinars(webinarId, limit)
  } catch (error) {
    console.error(`Error fetching related webinars for webinar ${webinarId}:`, error)
    return []
  }
}


export async function getWebinarsByCategory(category: WebinarCategory): Promise<Webinar[]> {
  try {
    const allWebinars = await fetchAllWebinarsFromApi()
    return allWebinars.content.filter((webinar) => webinar.category === category)
  } catch (error) {
    console.error(`Error fetching webinars for category ${category}:`, error)
    return []
  }
}

export async function getRelatedWebinarsByCategory(category: WebinarCategory, currentId: string): Promise<Webinar[]> {
  try {
    const categoryWebinars = await getWebinarsByCategory(category)
    return categoryWebinars.filter((webinar) => webinar.id !== currentId).slice(0, 3)
  } catch (error) {
    console.error(`Error fetching related webinars for category ${category}:`, error)
    return []
  }
}

export async function fetchWebinarsFromApi() {
  try {
    const response = await fetchAllWebinarsFromApi()
    return response.content
  } catch (error) {
    console.error("Error fetching webinars from API:", error)
    return []
  }
}

export async function fetchUpcomingWebinarsFromApi(limit = 3) {
  try {
    return await getUpcomingWebinars(limit)
  } catch (error) {
    console.error("Error fetching upcoming webinars from API:", error)
    return []
  }
}


export async function fetchReplaysFromApi(limit = 3) {
  try {
    return await getRecentReplays(limit)
  } catch (error) {
    console.error("Error fetching replays from API:", error)
    return []
  }
}
