export type WebinarCategory = "development" | "marketing" | "design" | "business" | "productivity" | "data"

export type WebinarStatus = "upcoming" | "live" | "replay"

export interface Webinar {
  id: string
  title: string
  description: string
  speaker: {
    name: string
    title: string
    company: string
    avatar: string
  }
  date: string
  duration: number 
  category: WebinarCategory
  status: WebinarStatus
  thumbnail: string
  attendees: number
  language: "en" | "fr" | "both"
}
