// services/speaker-service.ts
import axiosInstance from "@/lib/axios"
import type { Webinar } from "@/types/webinar"

export interface StreamConfigDTO {
  streamKey: string
  ingestServer: string
  webinarId: number
  webinarTitle: string
}

export interface SpeakerWebinar extends Webinar {
  streamStatus?: 'live' | 'offline'
}

/**
 * Get webinars where the current user is assigned as speaker
 */
export const getSpeakerWebinars = async (): Promise<SpeakerWebinar[]> => {
  try {
    const response = await axiosInstance.get('/api/speaker/webinars')
    return response.data || []
  } catch (error) {
    console.error('Error fetching speaker webinars:', error)
    throw error
  }
}

/**
 * Get stream configuration for a specific webinar
 * Only works if the current user is the assigned speaker
 */
export const getStreamConfig = async (webinarId: number): Promise<StreamConfigDTO> => {
  try {
    const response = await axiosInstance.get(`/api/speaker/webinar/${webinarId}/stream-config`)
    return response.data
  } catch (error) {
    console.error('Error fetching stream config:', error)
    throw error
  }
}

/**
 * Check if a webinar stream is currently live
 * Only works if the current user is the assigned speaker
 */
export const getStreamStatus = async (webinarId: number): Promise<boolean> => {
  try {
    const response = await axiosInstance.get(`/api/speaker/webinar/${webinarId}/stream-status`)
    return response.data
  } catch (error) {
    console.error('Error checking stream status:', error)
    return false
  }
}

/**
 * Check if the current user has any speaker assignments
 * Used to determine if Speaker Dashboard should be shown in navigation
 */
export const checkSpeakerRole = async (): Promise<boolean> => {
  try {
    const webinars = await getSpeakerWebinars()
    return webinars.length > 0
  } catch (error) {
    console.error('Error checking speaker role:', error)
    return false
  }
}