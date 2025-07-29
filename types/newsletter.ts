export interface NewsletterSubscriber {
  id: number
  email: string
  status: SubscriptionStatus
  preferences?: string
  createdAt: string
}

export enum SubscriptionStatus {
  SUBSCRIBED = "SUBSCRIBED",
  UNSUBSCRIBED = "UNSUBSCRIBED",
}

export interface SubscribeRequest {
  email: string
}

export interface UnsubscribeRequest {
  email: string
}

export interface SendNewsletterRequest {
  subject: string
  title: string
  content: string
}

export interface NewsletterResponse {
  message: string
  success: boolean
}
