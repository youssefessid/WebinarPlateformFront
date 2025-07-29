import axiosInstance from "@/lib/axios"
import type { NewsletterResponse,  SendNewsletterRequest } from "@/types/newsletter"


class NewsletterService {
  async subscribe(email: string): Promise<NewsletterResponse> {
    try {
      console.log("📧 Subscribing to newsletter:", email)

      const response = await axiosInstance.post("/api/newsletter/subscribe", {
        email: email.trim(),
      })

      console.log("✅ Newsletter subscription successful:", response.data)

      return {
        message: response.data || "Inscription réussie",
        success: true,
      }
    } catch (error: any) {
      console.error("❌ Newsletter subscription error:", error)

      if (error.response?.status === 409) {
        return {
          message: "Cet email est déjà inscrit à la newsletter",
          success: false,
        }
      }

      if (error.response?.status === 400) {
        return {
          message: error.response.data || "Email invalide",
          success: false,
        }
      }

      return {
        message: "Erreur lors de l'inscription. Veuillez réessayer.",
        success: false,
      }
    }
  }

  async unsubscribe(email: string): Promise<NewsletterResponse> {
    try {
      console.log("📧 Unsubscribing from newsletter:", email)

      const response = await axiosInstance.post("/api/newsletter/unsubscribe", {
        email: email.trim(),
      })

      console.log("✅ Newsletter unsubscription successful:", response.data)

      return {
        message: response.data || "Désinscription réussie",
        success: true,
      }
    } catch (error: any) {
      console.error("❌ Newsletter unsubscription error:", error)

      if (error.response?.status === 404) {
        return {
          message: "Email non trouvé dans nos abonnés",
          success: false,
        }
      }

      return {
        message: "Erreur lors de la désinscription. Veuillez réessayer.",
        success: false,
      }
    }
  }

}

export const newsletterService = new NewsletterService()
