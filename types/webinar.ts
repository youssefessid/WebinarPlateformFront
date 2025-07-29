export type WebinarStatus = "PROCESSING" | "VALIDATED"

export interface Webinar {
  imageUrl: string | undefined
  startDate: string | undefined
  id: string | number
  title: string
  description: string


  scheduledDateTime?: string
  durationMinutes?: number
  registrationLink?: string
  categoryId?: number
  categoryName?: string
  subcategoryNames?: string[]
  thumbnailImageUrl?: string
  replayAvailable?: boolean
  tagNames?: string[]
  clientId?: number
  clientName?: string
  formIds?: number[]
  speakerId?: number
  speakerName?: string
  moderatorId?: number
  moderatorName?: string
  webinarStatus?: WebinarStatus


  date?: string
  time?: string
  duration?: number
  category?: string
  subcategory?: string
  thumbnail?: string
  status?: "upcoming" | "live" | "replay"
  tags?: string[]
  attendees?: number
  language?: string

  registrations?: any[]
}

export interface WebinarFilters {
  category?: string
  status?: string
  language?: string
}
// Pagination interface
export interface PaginatedResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number
  first: boolean
  last: boolean
  numberOfElements: number
  empty: boolean
}